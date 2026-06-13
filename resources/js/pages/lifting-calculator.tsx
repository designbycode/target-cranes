import {
    HelpCircle,
    ShieldAlert,
    ShieldCheck,
    ChevronsUpDown,
    Check,
    Search,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import PageHeading from '@/components/main/page-heading';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Wrapper from '@/components/ui/wrapper';
import MainLayout from '@/layouts/main-layout';
import { router } from '@inertiajs/react';
import { contactUs } from '@/routes';

interface EquipmentItem {
    id: string;
    name: string;
    slug: string;
    capacity: string;
    capacityNum: number;
    type: string;
    typeName: string;
    maxBoomLength: string;
    maxHookHeight: string;
    description: string;
    bestFor: string[];
    specs: Record<string, string>;
    imageUrl: string;
}

interface LiftingCalculatorProps {
    equipment: EquipmentItem[];
    selectedCraneId: string | null;
}

export default function LiftingCalculator({
    equipment = [],
    selectedCraneId,
}: LiftingCalculatorProps) {
    const [weight, setWeight] = useState<number>(12); // Def: 12 tons
    const [radius, setRadius] = useState<number>(15); // Def: 15 meters
    const [craneChoice, setCraneChoice] = useState<string>('recommend'); // 'recommend' or craneId
    const [accessibilityAnnouncement, setAccessibilityAnnouncement] =
        useState('');

    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Click outside handler
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Get current display label
    const selectedCrane = equipment.find(c => c.id === craneChoice);
    const displayValue = craneChoice === 'recommend' 
        ? '⭐ Let Algorithm Auto-Recommend Best Fits' 
        : selectedCrane 
            ? `${selectedCrane.name} (Max ${selectedCrane.capacityNum}T)` 
            : 'Select Crane...';

    const filteredCranes = equipment.filter(crane => 
        crane.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        crane.typeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        crane.capacity.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Sync selected crane from parent query parameter
    useEffect(() => {
        if (selectedCraneId && equipment.length > 0) {
            const exists = equipment.some((c) => c.id === selectedCraneId);

            if (exists) {
                setCraneChoice(selectedCraneId);
                const targetCrane = equipment.find(
                    (c) => c.id === selectedCraneId,
                );

                if (targetCrane && targetCrane.capacityNum < weight) {
                    setWeight(
                        Math.max(1, Math.round(targetCrane.capacityNum * 0.5)),
                    );
                }
            }
        }
    }, [selectedCraneId, equipment, weight]);

    // Load chart estimate helper
    const evaluateCraneSafety = (
        crane: EquipmentItem,
        loadWeight: number,
        loadRadius: number,
    ) => {
        // Parse boom length limit (e.g. '30.0m' -> 30)
        let boomLengthLimit = 30;

        if (crane.maxBoomLength) {
            const parsed = parseFloat(crane.maxBoomLength);

            if (!isNaN(parsed)) {
                boomLengthLimit = parsed;
            }
        }

        if (loadRadius > boomLengthLimit) {
            return {
                safe: false,
                reason: `Required distance (${loadRadius}m) exceeds the maximum length line (${boomLengthLimit}m) of this crane's telescopic boom system.`,
                safeMax: 0,
                margin: 0,
            };
        }

        // Drop-off capacity calculation
        const minRadius = 3;
        const interpolationPct = Math.max(
            0,
            Math.min(
                1,
                (loadRadius - minRadius) / (boomLengthLimit - minRadius),
            ),
        );

        let efficiencyRate = 1.0;

        if (crane.type === 'rough-terrain') {
            efficiencyRate = 1 - interpolationPct * 0.82;
        } else if (crane.type === 'truck-crane') {
            efficiencyRate = 1 - interpolationPct * 0.85;
        } else {
            efficiencyRate = 1 - interpolationPct * 0.88;
        }

        const calculatedMaxAtRadius =
            crane.capacityNum * Math.max(0.04, efficiencyRate);
        const roundedMaxAtRadius = parseFloat(calculatedMaxAtRadius.toFixed(1));

        if (loadWeight <= roundedMaxAtRadius) {
            const margin = Math.round(
                ((roundedMaxAtRadius - loadWeight) / roundedMaxAtRadius) * 100,
            );

            return {
                safe: true,
                reason: `Safe configuration. Projected available capacity at ${loadRadius}m is ${roundedMaxAtRadius} Tons (Safety Margin: ${margin}%).`,
                safeMax: roundedMaxAtRadius,
                margin,
            };
        } else {
            return {
                safe: false,
                reason: `LMI OVERLOAD. Simulated lift capacity at ${loadRadius}m radius is capped at ${roundedMaxAtRadius} Tons, but target load is ${loadWeight} Tons.`,
                safeMax: roundedMaxAtRadius,
                margin: 0,
            };
        }
    };

    // Live selection logic
    const getCalculationResult = () => {
        if (craneChoice === 'recommend') {
            const sortedCranes = [...equipment].sort(
                (a, b) => a.capacityNum - b.capacityNum,
            );
            const safePartner = sortedCranes.find((c) => {
                const evalResult = evaluateCraneSafety(c, weight, radius);

                return evalResult.safe;
            });

            if (safePartner) {
                const liftEval = evaluateCraneSafety(
                    safePartner,
                    weight,
                    radius,
                );

                return {
                    crane: safePartner,
                    safe: true,
                    isTandem: false,
                    safeMax: liftEval.safeMax,
                    margin: liftEval.margin,
                    reason: `Auto-recommended the ${safePartner.name}. Lift is within load chart parameters with a ${liftEval.margin}% safe capacity buffer.`,
                };
            } else {
                // Try to find a safe tandem lift combination of two cranes
                const sortedForTandem = [...equipment].sort(
                    (a, b) => a.capacityNum - b.capacityNum, // smallest capacity first
                );
                
                let tandemCombination = null;
                
                for (let i = 0; i < sortedForTandem.length; i++) {
                    for (let j = i; j < sortedForTandem.length; j++) {
                        const craneA = sortedForTandem[i];
                        const craneB = sortedForTandem[j];
                        
                        const evalA = evaluateCraneSafety(craneA, weight / 2, radius);
                        const evalB = evaluateCraneSafety(craneB, weight / 2, radius);
                        
                        if (evalA.safe && evalB.safe) {
                            // SANS 10124 compliance: tandem lifts must be derated by 20-25%
                            const combinedSafeMax = Math.round((evalA.safeMax + evalB.safeMax) * 0.75 * 10) / 10;
                            if (weight <= combinedSafeMax) {
                                tandemCombination = {
                                    craneA,
                                    craneB,
                                    combinedSafeMax
                                };
                                break;
                            }
                        }
                    }
                    if (tandemCombination) {
                        break;
                    }
                }

                if (tandemCombination) {
                    const { craneA, craneB, combinedSafeMax } = tandemCombination;
                    const margin = Math.round(((combinedSafeMax - weight) / combinedSafeMax) * 100);
                    const isSame = craneA.id === craneB.id;
                    const combinationText = isSame 
                        ? `2x ${craneA.name}` 
                        : `${craneA.name} + ${craneB.name}`;

                    return {
                        crane: {
                            id: 'tandem-lift',
                            name: `Tandem Lift (${combinationText})`,
                            slug: 'tandem',
                            capacity: `${combinedSafeMax}T (Tandem)`,
                            capacityNum: combinedSafeMax,
                            type: 'tandem',
                            typeName: 'Engineered Tandem Configuration',
                            maxBoomLength: craneA.maxBoomLength,
                            maxHookHeight: craneA.maxHookHeight,
                            description: 'A coordinated dual-crane lift operation.',
                            bestFor: [],
                            specs: {},
                            imageUrl: ''
                        } as any,
                        safe: true,
                        isTandem: true,
                        safeMax: combinedSafeMax,
                        margin,
                        reason: `💡 TANDEM LIFT RECOMMENDED: Load weight exceeds single-crane limits at ${radius}m radius. Coordinated tandem lift is safe using ${combinationText} (Combined capacity derated by 25% for SANS compliance: ${combinedSafeMax} Tons with a ${margin}% safety buffer).`
                    };
                }

                return {
                    crane: null,
                    safe: false,
                    isTandem: false,
                    safeMax: 0,
                    margin: 0,
                    reason: `⚠️ LOAD CLEARANCE MISSED: Estimated weight exceeds all individual and tandem configurations at a ${radius}m radius. Custom heavy-lift crawler or engineered rigging consult required.`,
                };
            }
        } else {
            const selectedCrane = equipment.find((c) => c.id === craneChoice);

            if (!selectedCrane) {
                return {
                    crane: null,
                    safe: false,
                    isTandem: false,
                    safeMax: 0,
                    margin: 0,
                    reason: 'Please select a valid crane.',
                };
            }

            const evalResult = evaluateCraneSafety(
                selectedCrane,
                weight,
                radius,
            );

            if (evalResult.safe) {
                return {
                    crane: selectedCrane,
                    safe: evalResult.safe,
                    isTandem: false,
                    safeMax: evalResult.safeMax,
                    margin: evalResult.margin,
                    reason: evalResult.reason,
                };
            } else {
                // Check if a tandem configuration of two of this selected crane is safe
                const evalTandem = evaluateCraneSafety(selectedCrane, weight / 2, radius);
                if (evalTandem.safe) {
                    const combinedSafeMax = Math.round((evalTandem.safeMax * 2) * 0.75 * 10) / 10;
                    if (weight <= combinedSafeMax) {
                        const margin = Math.round(((combinedSafeMax - weight) / combinedSafeMax) * 100);
                        return {
                            crane: selectedCrane,
                            safe: true,
                            isTandem: true,
                            safeMax: combinedSafeMax,
                            margin,
                            reason: `💡 TANDEM LIFT POSSIBLE: Single unit exceeds capacity at ${radius}m, but a coordinated SANS-compliant tandem lift using 2x ${selectedCrane.name} is safe (Combined capacity derated by 25%: ${combinedSafeMax} Tons, Safety Margin: ${margin}%).`
                        };
                    }
                }

                // If not safe even with tandem of this crane, check if any other tandem is possible
                const sortedForTandem = [...equipment].sort(
                    (a, b) => a.capacityNum - b.capacityNum, // smallest capacity first
                );
                
                let tandemCombination = null;
                for (let i = 0; i < sortedForTandem.length; i++) {
                    for (let j = i; j < sortedForTandem.length; j++) {
                        const craneA = sortedForTandem[i];
                        const craneB = sortedForTandem[j];
                        
                        const evalA = evaluateCraneSafety(craneA, weight / 2, radius);
                        const evalB = evaluateCraneSafety(craneB, weight / 2, radius);
                        
                        if (evalA.safe && evalB.safe) {
                            const combinedSafeMax = Math.round((evalA.safeMax + evalB.safeMax) * 0.75 * 10) / 10;
                            if (weight <= combinedSafeMax) {
                                tandemCombination = {
                                    craneA,
                                    craneB,
                                    combinedSafeMax
                                };
                                break;
                            }
                        }
                    }
                    if (tandemCombination) {
                        break;
                    }
                }

                let reasonSuffix = '';
                if (tandemCombination) {
                    const { craneA, craneB } = tandemCombination;
                    const isSame = craneA.id === craneB.id;
                    const combinationText = isSame 
                        ? `2x ${craneA.name}` 
                        : `${craneA.name} + ${craneB.name}`;
                    reasonSuffix = ` Tandem lift is needed using larger units (e.g. ${combinationText} is safe). Switch to 'Auto-Recommend' to configure.`;
                }

                return {
                    crane: selectedCrane,
                    safe: false,
                    isTandem: false,
                    safeMax: evalResult.safeMax,
                    margin: 0,
                    reason: evalResult.reason + reasonSuffix,
                };
            }
        }
    };

    const result = getCalculationResult();

    // Update screen-readers
    useEffect(() => {
        const statusText = `Lifting Calculator updated. Weight: ${weight} Tons, Radius: ${radius} Meters. Status: ${
            result.safe ? 'SAFE LIFT APPROVED.' : 'SAFETY ERROR WARNING.'
        } ${result.reason}`;
        setAccessibilityAnnouncement(statusText);
    }, [weight, radius, craneChoice, result.safe, result.reason]);

    const handleApplySpecs = () => {
        const craneName = result.crane
            ? result.crane.name
            : 'Heavy Lifting Consultation Needed';
        
        router.visit(contactUs.url(), {
            data: {
                crane: craneName,
                weight: weight.toString(),
                radius: radius.toString(),
            }
        });
    };

    return (
        <div className="bg-linear-to-b from-background via-background/95 to-secondary/20 py-24">
            <Wrapper>
                {/* Title and Intro */}
                <PageHeading
                    heading="Lifting Weight & Distance Estimator"
                    subHeading="Check safety compliance and load configurations instantly. Input your approximate load metrics and placement distance to evaluate SANS 10124 safety parameters."
                    badge="INTELLIGENT ESTIMATOR"
                />

                {/* Screen Reader Announcement Block */}
                <div role="status" aria-live="polite" className="sr-only">
                    {accessibilityAnnouncement}
                </div>

                <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
                    {/* Left Column: Form Controls */}
                    <div className="flex flex-col justify-between rounded-xl border border-border/80 bg-card/65 p-6 shadow-xl backdrop-blur-xs lg:col-span-5">
                        <div className="space-y-6">
                            {/* Crane selector combobox */}
                            <div className="relative" ref={dropdownRef}>
                                <Label
                                    htmlFor="crane-combobox-trigger"
                                    className="font-display mb-2 block text-xs font-bold tracking-wider text-foreground uppercase"
                                >
                                    Step 1: Choose Crane Class
                                </Label>
                                <button
                                    id="crane-combobox-trigger"
                                    type="button"
                                    onClick={() => {
                                        setIsOpen(!isOpen);
                                        setSearchTerm('');
                                    }}
                                    className="flex h-10 w-full items-center justify-between rounded-md border border-border bg-background px-3 py-2 text-xs font-mono font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 uppercase cursor-pointer"
                                >
                                    <span className="truncate">{displayValue}</span>
                                    <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
                                </button>

                                {isOpen && (
                                    <div className="absolute z-50 mt-1 max-h-60 w-full overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 duration-100 flex flex-col">
                                        {/* Search Input */}
                                        <div className="flex items-center border-b border-border/60 px-3 py-2 bg-background">
                                            <Search className="mr-2 h-4 w-4 shrink-0 opacity-50 text-foreground" />
                                            <input
                                                type="text"
                                                placeholder="Search crane..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                className="flex h-7 w-full rounded-md bg-transparent text-xs outline-none placeholder:text-muted-foreground text-foreground"
                                                autoFocus
                                            />
                                        </div>

                                        {/* Options list */}
                                        <div className="overflow-y-auto py-1 max-h-48 divide-y divide-border/20 bg-background text-foreground">
                                            {/* Auto-Recommend Option */}
                                            {('recommend'.includes(searchTerm.toLowerCase()) || 'algorithm'.includes(searchTerm.toLowerCase()) || 'auto'.includes(searchTerm.toLowerCase())) && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setCraneChoice('recommend');
                                                        setIsOpen(false);
                                                    }}
                                                    className={`relative flex w-full cursor-pointer select-none items-center rounded-sm py-2.5 px-3 text-xs font-mono font-bold uppercase outline-none hover:bg-accent hover:text-accent-foreground text-left ${
                                                        craneChoice === 'recommend' ? 'bg-accent text-accent-foreground' : 'text-foreground'
                                                    }`}
                                                >
                                                    <span className="flex-1 truncate">⭐ Let Algorithm Auto-Recommend Best Fits</span>
                                                    {craneChoice === 'recommend' && <Check className="ml-2 h-3.5 w-3.5 text-primary shrink-0" />}
                                                </button>
                                            )}

                                            {/* Crane Options */}
                                            {filteredCranes.length === 0 && !'recommend'.includes(searchTerm.toLowerCase()) ? (
                                                <div className="py-4 text-center text-xs text-muted-foreground font-mono animate-fade-in">No crane matched.</div>
                                            ) : (
                                                filteredCranes.map((crane) => (
                                                    <button
                                                        key={crane.id}
                                                        type="button"
                                                        onClick={() => {
                                                            setCraneChoice(crane.id);
                                                            setIsOpen(false);
                                                        }}
                                                        className={`relative flex w-full cursor-pointer select-none items-center rounded-sm py-2.5 px-3 text-xs font-mono font-bold uppercase outline-none hover:bg-accent hover:text-accent-foreground text-left ${
                                                            craneChoice === crane.id ? 'bg-accent text-accent-foreground' : 'text-foreground'
                                                        }`}
                                                    >
                                                        <span className="flex-1 truncate">{crane.name} (Max {crane.capacityNum}T)</span>
                                                        {craneChoice === crane.id && <Check className="ml-2 h-3.5 w-3.5 text-primary shrink-0" />}
                                                    </button>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Weight Slider & Input */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <Label
                                        htmlFor="weight-slider"
                                        className="font-display block text-xs font-bold tracking-wider text-foreground uppercase"
                                    >
                                        Step 2: Approximate Load Weight
                                    </Label>
                                    <span className="font-mono text-xs font-bold text-primary">
                                        Tons
                                    </span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <input
                                        type="range"
                                        id="weight-slider"
                                        min="1"
                                        max="180"
                                        aria-label="Load weight selector slider"
                                        value={weight}
                                        onChange={(e) =>
                                            setWeight(
                                                parseInt(e.target.value) || 1,
                                            )
                                        }
                                        className="mr-2 h-1 flex-1 cursor-ew-resize rounded-md bg-border accent-primary"
                                    />
                                    <div className="relative w-28">
                                        <Input
                                            type="number"
                                            id="weight-input"
                                            min="1"
                                            max="220"
                                            value={weight}
                                            onChange={(e) => {
                                                const val = parseInt(
                                                    e.target.value,
                                                );
                                                setWeight(isNaN(val) ? 0 : val);
                                            }}
                                            className="w-full p-2 pr-8 text-right font-mono text-xs font-bold focus-visible:ring-primary"
                                        />
                                        <span className="pointer-events-none absolute top-2 right-2.5 font-mono text-xs font-bold text-foreground/50">
                                            T
                                        </span>
                                    </div>
                                </div>
                                <span className="mt-2 block font-mono text-[10px] font-semibold text-muted-foreground">
                                    Includes weight of tackle blocks, hook, and
                                    auxiliary shackles (estimated 0.5T).
                                </span>
                            </div>

                            {/* Radius Slider & Input */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <Label
                                        htmlFor="radius-slider"
                                        className="font-display block text-xs font-bold tracking-wider text-foreground uppercase"
                                    >
                                        Step 3: Distance from Center Point
                                    </Label>
                                    <span className="font-mono text-xs font-bold text-primary">
                                        Meters
                                    </span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <input
                                        type="range"
                                        id="radius-slider"
                                        min="3"
                                        max="65"
                                        aria-label="Boom Radius range selector"
                                        value={radius}
                                        onChange={(e) =>
                                            setRadius(
                                                parseInt(e.target.value) || 3,
                                            )
                                        }
                                        className="mr-2 h-1 flex-1 cursor-ew-resize rounded-md bg-border accent-primary"
                                    />
                                    <div className="relative w-28">
                                        <Input
                                            type="number"
                                            id="radius-input"
                                            min="3"
                                            max="65"
                                            value={radius}
                                            onChange={(e) => {
                                                const val = parseInt(
                                                    e.target.value,
                                                );
                                                setRadius(isNaN(val) ? 0 : val);
                                            }}
                                            className="w-full p-2 pr-8 text-right font-mono text-xs font-bold focus-visible:ring-primary"
                                        />
                                        <span className="pointer-events-none absolute top-2 right-2.5 font-mono text-xs font-bold text-foreground/50">
                                            m
                                        </span>
                                    </div>
                                </div>
                                <span className="mt-2 block font-mono text-[10px] font-semibold text-muted-foreground">
                                    The distance from the crane base swivel pin
                                    to where the load is landed.
                                </span>
                            </div>
                        </div>

                        <div className="mt-6 flex items-center space-x-2.5 border-t border-border/60 pt-5 font-mono text-xs text-muted-foreground">
                            <HelpCircle
                                className="h-4 w-4 shrink-0 text-primary"
                                aria-hidden="true"
                            />
                            <span>
                                Need custom rigging calculations? Fill details
                                and transfer to quotation.
                            </span>
                        </div>
                    </div>

                    {/* Right Column: Dynamic Realtime Calculation Results Card */}
                    <div className="lg:col-span-7">
                        <div
                            className={`relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-l-4 border-border bg-card/60 p-6 shadow-2xl backdrop-blur-xs transition-all sm:p-8 ${
                                (result as any).isTandem
                                    ? 'border-l-blue-500/80 shadow-blue-950/5'
                                    : result.safe
                                    ? 'border-l-green-500/80 shadow-green-950/5'
                                    : 'border-l-red-500/80 shadow-red-950/5'
                            }`}
                        >
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="font-mono text-[10px] font-bold tracking-wider text-primary uppercase">
                                        SAFETY COMPLIANCE ASSESSMENT
                                    </span>

                                    <div
                                        className={`flex items-center space-x-1.5 rounded-md border px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider uppercase ${
                                            (result as any).isTandem
                                                ? 'border-blue-500/20 bg-blue-500/10 text-blue-500'
                                                : result.safe
                                                ? 'border-green-500/20 bg-green-500/10 text-green-500'
                                                : 'border-red-500/20 bg-red-500/10 text-red-500'
                                        }`}
                                    >
                                        {(result as any).isTandem ? (
                                            <>
                                                <ShieldCheck className="h-3.5 w-3.5" />
                                                <span>TANDEM RECOMMENDED</span>
                                            </>
                                        ) : result.safe ? (
                                            <>
                                                <ShieldCheck className="h-3.5 w-3.5" />
                                                <span>LIFT APPROVED</span>
                                            </>
                                        ) : (
                                            <>
                                                <ShieldAlert className="h-3.5 w-3.5" />
                                                <span>SAFETY WARNING</span>
                                            </>
                                        )}
                                    </div>
                                </div>

                                <div className="border-b border-border/40 pb-4">
                                    <h3 className="font-display text-3xl leading-none font-black tracking-tight text-foreground uppercase">
                                        {result.crane
                                            ? result.crane.name
                                            : 'Engineering Consult Needed'}
                                    </h3>
                                    {result.crane && (
                                        <p className="mt-2 font-mono text-[9px] tracking-wide text-primary uppercase">
                                            CLASSIFICATION:{' '}
                                            {result.crane.typeName}
                                        </p>
                                    )}
                                </div>

                                {/* Main Assessment Status Box */}
                                <div className="space-y-2.5 rounded-lg border border-border bg-secondary/30 p-4 font-mono text-xs">
                                    <div className="flex items-center space-x-2 text-foreground">
                                        <span className="font-bold text-muted-foreground">
                                            STATUS DIAGNOSTICS:
                                        </span>
                                    </div>
                                    <p
                                        className={`leading-relaxed font-semibold ${(result as any).isTandem ? 'text-blue-600 dark:text-blue-400' : result.safe ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}
                                    >
                                        {result.reason}
                                    </p>
                                </div>

                                {/* Tandem Lift Safety Guidelines Box */}
                                {(result as any).isTandem && (
                                    <div className="rounded-lg border border-blue-500/20 bg-blue-500/5 p-4 space-y-3">
                                        <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400">
                                            <ShieldAlert className="size-4 shrink-0" />
                                            <span className="font-mono text-xs font-bold uppercase tracking-wider">
                                                SANS 10124 Tandem Safety Notice
                                            </span>
                                        </div>
                                        <div className="text-xs text-muted-foreground leading-relaxed space-y-1.5 font-sans">
                                            <p className="font-semibold text-foreground">
                                                A tandem lift involves significant risk and requires strict engineering controls:
                                            </p>
                                            <ul className="list-disc pl-4 space-y-1">
                                                <li>
                                                    <strong>25% Safety Derating:</strong> Combined crane capacity is derated by 25% (0.75 multiplier applied) to account for sharing inequalities.
                                                </li>
                                                <li>
                                                    <strong>Qualified Lift Supervisor:</strong> A single competent supervisor must direct the lift and coordinate both operators.
                                                </li>
                                                <li>
                                                    <strong>Detailed Lift Plan:</strong> A formal rigging study, load distribution calculation, and site plan are legally required.
                                                </li>
                                                <li>
                                                    <strong>Synchronized Communications:</strong> Operators must maintain dedicated, continuous radio contact.
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                )}

                                {/* Specs comparison */}
                                <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
                                    <div className="rounded-lg border border-border/60 bg-secondary/20 p-3 text-center">
                                        <span className="block font-mono text-[9px] tracking-wider text-muted-foreground uppercase">
                                            Inputted Load
                                        </span>
                                        <span className="font-display mt-1 block text-base font-bold text-foreground">
                                            {weight} Tons
                                        </span>
                                    </div>
                                    <div className="rounded-lg border border-border/60 bg-secondary/20 p-3 text-center">
                                        <span className="block font-mono text-[9px] tracking-wider text-muted-foreground uppercase">
                                            Est. Max at Radius
                                        </span>
                                        <span className="font-display mt-1 block text-base font-bold text-primary">
                                            {result.safeMax > 0
                                                ? `${result.safeMax} Tons`
                                                : 'N/A'}
                                        </span>
                                    </div>
                                    <div className="col-span-2 rounded-lg border border-border/60 bg-secondary/20 p-3 text-center sm:col-span-1">
                                        <span className="block font-mono text-[9px] tracking-wider text-muted-foreground uppercase">
                                            Available Margin
                                        </span>
                                        <span
                                            className={`font-display mt-1 block text-base font-bold ${(result as any).isTandem ? 'text-blue-600 dark:text-blue-400' : result.safe ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}
                                        >
                                            {result.safe
                                                ? (result as any).isTandem ? 'TANDEM SAFE' : `${result.margin}%`
                                                : 'OVERLOAD'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Action trigger to prefill enquiry info */}
                            <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border/40 pt-6 sm:flex-row">
                                <div className="w-full text-left sm:w-auto">
                                    <span className="block font-mono text-[9px] tracking-wider text-muted-foreground uppercase">
                                        SECURED LIFT ESTIMATOR
                                    </span>
                                    <span className="mt-1 block font-sans text-xs font-semibold text-muted-foreground">
                                        Instantly seed this calculation profile
                                        into the booking form.
                                    </span>
                                </div>

                                <Button
                                    onClick={handleApplySpecs}
                                    className="w-full cursor-pointer text-xs font-bold tracking-wider uppercase shadow-md shadow-primary/10 transition-all hover:brightness-110 active:scale-95 sm:w-auto"
                                    aria-label="Confirm these calculation limits and populate into the booking quotation below"
                                >
                                    Apply & Pre-Fill Form
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </Wrapper>
        </div>
    );
}

LiftingCalculator.displayName = 'LiftingCalculator';
LiftingCalculator.layout = (page: React.ReactNode) => (
    <MainLayout>{page}</MainLayout>
);
