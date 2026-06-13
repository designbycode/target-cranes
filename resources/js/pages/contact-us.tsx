import { Clock, Mail, MapPin, Phone, Send, ShieldCheck } from 'lucide-react';
import React, { useEffect, useState } from 'react';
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
import { Textarea } from '@/components/ui/textarea';

export default function ContactUs() {
    // Form state
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        craneType: '',
        estimatedWeight: '',
        requiredRadius: '',
        location: '',
        message: '',
    });

    const [formSubmitted, setFormSubmitted] = useState(false);
    const [importedCalculation, setImportedCalculation] = useState(false);

    // Read query parameters on mount
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const crane = params.get('crane') || '';
        const weight = params.get('weight') || '';
        const radius = params.get('radius') || '';

        if (crane || weight || radius) {
            setFormData((prev) => ({
                ...prev,
                craneType: crane,
                estimatedWeight: weight ? `${weight} Tons` : '',
                requiredRadius: radius ? `${radius} Meters` : '',
                message: `Imported Calculation Profile:\n- Suggested Setup: ${crane}\n- Target Load: ${weight} Tons\n- Center Point Radius: ${radius}m\n\nSite Specifics: `,
            }));
            setImportedCalculation(true);
        }
    }, []);

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormSubmitted(true);
        // Reset after a delay
        setTimeout(() => {
            setFormSubmitted(false);
            setFormData({
                name: '',
                email: '',
                phone: '',
                craneType: '',
                estimatedWeight: '',
                requiredRadius: '',
                location: '',
                message: '',
            });
            setImportedCalculation(false);

            // Clear URL query parameters
            if (window.history.pushState) {
                window.history.pushState({}, '', window.location.pathname);
            }
        }, 6000);
    };

    return (
        <div className="min-h-screen bg-linear-to-b from-background via-background/95 to-secondary/20 py-24">
            <Wrapper>
                {/* Header */}
                <div className="mb-16 space-y-6 text-left">
                    <span className="w-fit rounded-full bg-primary/10 px-3 py-1 font-mono text-xs font-bold tracking-widest text-primary uppercase">
                        GET IN TOUCH
                    </span>
                    <h1 className="font-display text-4xl font-black tracking-tight text-foreground uppercase sm:text-6xl">
                        Contact Our Dispatch
                    </h1>
                    <p className="max-w-2xl font-sans text-base leading-relaxed text-muted-foreground sm:text-lg">
                        Get instant lifting estimators, rates, and 24/7
                        emergency rigging consultation.
                    </p>
                </div>

                <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
                    {/* Left Column: Contact Info Cards */}
                    <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
                        <div className="flex flex-1 flex-col justify-between space-y-6">
                            {/* Urgent Line Card */}
                            <Card className="relative overflow-hidden border-primary/20 bg-primary/5 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                                <div className="absolute top-0 right-0 -mt-4 -mr-4 size-24 rounded-full bg-primary/10 blur-xl" />
                                <CardHeader className="pb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="rounded-full bg-primary/15 p-2 text-primary">
                                            <Phone className="size-5" />
                                        </div>
                                        <div>
                                            <CardTitle className="font-display text-sm font-bold tracking-wider uppercase">
                                                24/7 Rigging Hotline
                                            </CardTitle>
                                            <CardDescription className="text-xs">
                                                For urgent mobilizations and
                                                site emergencies
                                            </CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <a
                                        href="tel:0636737500"
                                        className="inline-flex items-center gap-2 font-mono text-xl font-black text-foreground transition-colors hover:text-primary"
                                    >
                                        063 673 7500
                                    </a>
                                </CardContent>
                            </Card>

                            {/* Contact Details Card */}
                            <Card className="flex-1 border-border/60 bg-card/40 backdrop-blur-xs">
                                <CardHeader className="border-b border-border/40 pb-3">
                                    <CardTitle className="font-mono text-xs font-bold tracking-wider uppercase">
                                        Headquarters & Dispatch
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 pt-4 font-mono text-xs">
                                    <div className="flex items-start gap-3">
                                        <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                                        <div>
                                            <span className="block font-bold text-foreground">
                                                SITE LOCATION:
                                            </span>
                                            <span className="text-muted-foreground">
                                                Cape Town, South Africa
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
                                        <div>
                                            <span className="block font-bold text-foreground">
                                                EMAIL DISPATCH:
                                            </span>
                                            <a
                                                href="mailto:ops@targetcranes.co.za"
                                                className="text-muted-foreground transition-colors hover:text-primary"
                                            >
                                                ops@targetcranes.co.za
                                            </a>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Clock className="mt-0.5 size-4 shrink-0 text-primary" />
                                        <div>
                                            <span className="block font-bold text-foreground">
                                                HOURS OF OPERATION:
                                            </span>
                                            <span className="text-muted-foreground">
                                                24 Hours / 365 Days a Year
                                            </span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Safety badge info */}
                            <Card className="mt-6 border-border/40 bg-secondary/10">
                                <CardContent className="flex gap-3 p-4">
                                    <ShieldCheck className="mt-0.5 size-5 shrink-0 text-green-500" />
                                    <p className="font-sans text-xs leading-relaxed text-muted-foreground">
                                        All crane deployments and rigging
                                        studies comply strictly with **SANS
                                        10124** guidelines and local
                                        occupational health safety acts.
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Right Column: Dynamic Form Card */}
                    <div className="lg:col-span-7">
                        <Card className="relative overflow-hidden border-border/60 bg-card/50 shadow-2xl backdrop-blur-xs">
                            {importedCalculation && (
                                <div className="relative flex -translate-y-6 animate-in items-center gap-2.5 rounded-t-[inherit] border-b border-primary/20 bg-primary/10 px-6 py-3 duration-300 fade-in-0 slide-in-from-top-2">
                                    <span className="relative flex h-2 w-2">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                                        <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
                                    </span>
                                    <span className="font-mono text-[10px] font-bold tracking-wider text-primary uppercase">
                                        ⚡ Rigging Calculation Profile Imported
                                    </span>
                                </div>
                            )}
                            <CardHeader>
                                <CardTitle className="text-2xl font-bold tracking-tight">
                                    Request a Rigging Quotation
                                </CardTitle>
                                <CardDescription>
                                    Submit your technical specifications or
                                    estimator metrics to our engineering
                                    dispatch team.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                {formSubmitted ? (
                                    <div className="animate-fade-in space-y-4 rounded-xl border border-green-500/20 bg-green-500/10 p-8 text-center">
                                        <div className="mb-2 inline-flex rounded-full bg-green-500/20 p-3 text-green-500">
                                            <ShieldCheck className="size-8" />
                                        </div>
                                        <h3 className="text-xl font-bold text-foreground">
                                            Enquiry Dispatched Successfully
                                        </h3>
                                        <p className="mx-auto max-w-md font-sans text-sm text-muted-foreground">
                                            Your estimated rigging configuration
                                            has been sent to our SANS-certified
                                            engineers. An expert lift manager
                                            will contact you at your phone
                                            number or email within 15 minutes.
                                        </p>
                                    </div>
                                ) : (
                                    <form
                                        onSubmit={handleFormSubmit}
                                        className="space-y-6"
                                    >
                                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                                            <div className="space-y-2">
                                                <Label htmlFor="name">
                                                    Full Name
                                                </Label>
                                                <Input
                                                    id="name"
                                                    type="text"
                                                    required
                                                    value={formData.name}
                                                    onChange={(e) =>
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            name: e.target
                                                                .value,
                                                        }))
                                                    }
                                                    placeholder="e.g. John Doe"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="email">
                                                    Email Address
                                                </Label>
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    required
                                                    value={formData.email}
                                                    onChange={(e) =>
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            email: e.target
                                                                .value,
                                                        }))
                                                    }
                                                    placeholder="e.g. john@company.co.za"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="phone">
                                                    Phone Number
                                                </Label>
                                                <Input
                                                    id="phone"
                                                    type="tel"
                                                    required
                                                    value={formData.phone}
                                                    onChange={(e) =>
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            phone: e.target
                                                                .value,
                                                        }))
                                                    }
                                                    placeholder="e.g. 063 673 7500"
                                                />
                                            </div>
                                        </div>

                                        {importedCalculation && (
                                            <div className="my-2 grid animate-in grid-cols-1 gap-6 rounded-lg border-y border-border/40 bg-secondary/15 px-4 py-4 pt-2 duration-200 zoom-in-95 fade-in sm:grid-cols-3">
                                                <div className="space-y-2">
                                                    <Label htmlFor="form-crane">
                                                        Selected Crane Unit
                                                    </Label>
                                                    <Input
                                                        id="form-crane"
                                                        type="text"
                                                        disabled
                                                        className="border-primary/20 bg-muted font-mono text-xs font-bold text-muted-foreground"
                                                        value={
                                                            formData.craneType ||
                                                            'No crane selected'
                                                        }
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="form-weight">
                                                        Load Weight
                                                    </Label>
                                                    <Input
                                                        id="form-weight"
                                                        type="text"
                                                        disabled
                                                        className="border-primary/20 bg-muted font-mono text-xs font-bold text-muted-foreground"
                                                        value={
                                                            formData.estimatedWeight ||
                                                            '0 Tons'
                                                        }
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="form-radius">
                                                        Working Radius
                                                    </Label>
                                                    <Input
                                                        id="form-radius"
                                                        type="text"
                                                        disabled
                                                        className="border-primary/20 bg-muted font-mono text-xs font-bold text-muted-foreground"
                                                        value={
                                                            formData.requiredRadius ||
                                                            '0 meters'
                                                        }
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        <div className="space-y-2">
                                            <Label htmlFor="location">
                                                Site Location / Address
                                            </Label>
                                            <div className="relative">
                                                <Input
                                                    id="location"
                                                    type="text"
                                                    required
                                                    value={formData.location}
                                                    onChange={(e) =>
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            location:
                                                                e.target.value,
                                                        }))
                                                    }
                                                    className="pl-9"
                                                    placeholder="e.g. Port of Durban, Berth 102"
                                                />
                                                <MapPin className="absolute top-2.5 left-3 size-4 text-muted-foreground" />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="message">
                                                Message / Rigging Obstacles
                                            </Label>
                                            <Textarea
                                                id="message"
                                                rows={
                                                    importedCalculation ? 3 : 5
                                                }
                                                value={formData.message}
                                                onChange={(e) =>
                                                    setFormData((prev) => ({
                                                        ...prev,
                                                        message: e.target.value,
                                                    }))
                                                }
                                                className="flex min-h-50 w-full rounded-md border border-input bg-transparent px-3 py-2 font-sans text-sm shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                                placeholder="Specify ground conditions, powerlines, height obstacles, or special load dimensions..."
                                            />
                                        </div>

                                        <div className="flex justify-end border-t border-border/40 pt-4">
                                            <Button
                                                type="submit"
                                                className="flex cursor-pointer items-center gap-2 text-xs font-bold tracking-wider uppercase"
                                            >
                                                <Send className="size-3.5" />
                                                <span>
                                                    Dispatch Quote Request
                                                </span>
                                            </Button>
                                        </div>
                                    </form>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </Wrapper>
        </div>
    );
}

ContactUs.displayName = 'ContactUs';
ContactUs.layout = (page: React.ReactNode) => <MainLayout>{page}</MainLayout>;
