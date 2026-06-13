<?php

namespace Database\Seeders;

use App\Models\Equipment;
use Illuminate\Database\Seeder;

class EquipmentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $fleet = [
            [
                'id' => 'kato-20',
                'name' => 'Kato NK-200H (20-Ton Class)',
                'slug' => 'kato-20',
                'capacity' => '20-Ton capacity',
                'capacityNum' => 20,
                'type' => 'truck-crane',
                'typeName' => 'Truck Mounted Crane',
                'maxBoomLength' => '24.0m main boom',
                'maxHookHeight' => '26.2m max height',
                'description' => 'A versatile, compact truck-mounted crane designed for swift travel and fast setup. Perfect for municipal, telecommunications, and medium light industrial tasks.',
                'bestFor' => ['Cell tower installation', 'AC unit hoisting', 'Structural timber structures', 'Urban utility repairs'],
                'specs' => [
                    'Max. Lifting Capacity' => '20 Tons at 3.0m radius',
                    'Main Boom Length' => '9.0m - 24.0m',
                    'Fly Jib Length' => '5.5m - 9.0m',
                    'Max. Speed' => '65 km/h',
                    'Carrier Dimension' => '11.8m length x 2.5m width',
                ],
            ],
            [
                'id' => 'tadano-30',
                'name' => 'Tadano GR-300EX (30-Ton Class)',
                'slug' => 'tadano-30',
                'capacity' => '30-Ton capacity',
                'capacityNum' => 30,
                'type' => 'rough-terrain',
                'typeName' => 'Rough Terrain Crane',
                'maxBoomLength' => '31.0m main boom',
                'maxHookHeight' => '38.0m with jib extension',
                'description' => 'Equipped with heavy-duty off-road tyres, four-wheel drive, and multiple steering modes. Ideal for mining, new industrial sites, and uneven ground conditions.',
                'bestFor' => ['Mine site development', 'Rough construction terrain', 'Steel structural frames', 'Pipeline pipe laying'],
                'specs' => [
                    'Max. Lifting Capacity' => '30 Tons at 3.0m radius',
                    'Main Boom Length' => '9.7m - 31.0m',
                    'Auxiliary Jib' => '7.2m - 12.8m',
                    'Steering Modes' => '2-wheel, 4-wheel, Crab steer',
                    'Ground Clearance' => '450 mm',
                ],
            ],
            [
                'id' => 'tadano-55',
                'name' => 'Tadano GT-550E (55-Ton Class)',
                'slug' => 'tadano-55',
                'capacity' => '55-Ton capacity',
                'capacityNum' => 55,
                'type' => 'truck-crane',
                'typeName' => 'Truck Mounted Crane',
                'maxBoomLength' => '42.0m main boom',
                'maxHookHeight' => '56.0m with flying jib',
                'description' => 'One of the most trusted workhorses in South African crane hire. Provides great highway speeds for fast deployment between Cape Town, Bellville, and regional jobs.',
                'bestFor' => ['Concrete tilt-up panels', 'Factory machinery positioning', 'Large scale roof sheets', 'Bridge construction assistance'],
                'specs' => [
                    'Max. Lifting Capacity' => '55 Tons at 3.0m radius',
                    'Main Boom Length' => '11.1m - 42.0m',
                    'Jib Length' => '9.0m - 14.6m',
                    'Chassis Engine' => 'Nissan Diesel 257kW',
                    'Total Weight' => '39,800 kg',
                ],
            ],
            [
                'id' => 'liebherr-100',
                'name' => 'Liebherr LTM 1100 (100-Ton Class)',
                'slug' => 'liebherr-100',
                'capacity' => '100-Ton capacity',
                'capacityNum' => 100,
                'type' => 'all-terrain',
                'typeName' => 'All-Terrain Crane',
                'maxBoomLength' => '52.0m main telescopic boom',
                'maxHookHeight' => '84.0m max lifting height',
                'description' => 'Combining high mobility with massive lifting capability. All-wheel drive, hydro-pneumatic suspension, and state-of-the-art crane safety computers make this ideal for tight high-rise work.',
                'bestFor' => ['Wind turbine tower steps', 'Heavy industrial plant rigging', 'Harbour maritime loading', 'Civil concrete transport'],
                'specs' => [
                    'Max. Lifting Capacity' => '100 Tons at 2.5m radius',
                    'Main Boom Length' => '11.5m - 52.0m',
                    'Lattice Jib' => '10.8m - 19.0m',
                    'Drive/Steer' => '10 x 8 x 10 high-traction',
                    'Safety System' => 'LICCON2 integrated overload guard',
                ],
            ],
            [
                'id' => 'demag-220',
                'name' => 'Demag AC 220 (220-Ton Class)',
                'slug' => 'demag-220',
                'capacity' => '220-Ton capacity',
                'capacityNum' => 220,
                'type' => 'heavy-lift',
                'typeName' => 'Heavy-Lift Telescopic Crane',
                'maxBoomLength' => '68.0m main boom',
                'maxHookHeight' => '102.0m max lifting system',
                'description' => 'Our flagship heavy lift crane. Excels in high-reach, heavy-load operations. Perfect for the heavy petrochemical sector, mining plant shutdowns, and major infrastructure projects.',
                'bestFor' => ['Petrochemical plant shutdown lifters', 'Mine gear box replacements', 'Heavy transport loading/offloading', 'High rise skyscraper erecting'],
                'specs' => [
                    'Max. Lifting Capacity' => '220 Tons at 3.0m radius',
                    'Main Boom Length' => '14.7m - 68.0m',
                    'Fixed Extension' => '9.0m - 33.0m',
                    'Counterweight' => '71 Tons max variable',
                    'Overall Width' => '3.00m compact road profile',
                ],
            ],
        ];

        foreach ($fleet as $crane) {
            Equipment::updateOrCreate(['id' => $crane['id']], $crane);
        }
    }
}
