<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\ExpenseCategory;

class ExpenseCategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Office Supplies',
                'description' => 'Paper, ink, stationery, and other office materials.',
            ],
            [
                'name' => 'Transportation',
                'description' => 'Fuel, fares, parking, tolls, and delivery expenses.',
            ],
            [
                'name' => 'Utilities',
                'description' => 'Electricity, water, internet, and other utility bills.',
            ],
            [
                'name' => 'Food',
                'description' => 'Meals, snacks, refreshments, and food-related expenses.',
            ],
            [
                'name' => 'Maintenance',
                'description' => 'Equipment repairs, building maintenance, and servicing.',
            ],
            [
                'name' => 'Software',
                'description' => 'Software subscriptions, licenses, and online services.',
            ],
            [
                'name' => 'Marketing',
                'description' => 'Advertising, promotions, printing, and marketing expenses.',
            ],
            [
                'name' => 'Rent',
                'description' => 'Office, equipment, or property rental expenses.',
            ],
            [
                'name' => 'Salaries',
                'description' => 'Employee salaries, wages, and related payments.',
            ],
            [
                'name' => 'Professional Services',
                'description' => 'Legal, accounting, consulting, and other professional services.',
            ],
            [
                'name' => 'Equipment',
                'description' => 'Computers, printers, furniture, and other equipment.',
            ],
            [
                'name' => 'Insurance',
                'description' => 'Business, property, vehicle, and other insurance expenses.',
            ],
            [
                'name' => 'Taxes and Licenses',
                'description' => 'Business taxes, permits, registrations, and licenses.',
            ],
            [
                'name' => 'Miscellaneous',
                'description' => 'Expenses that do not belong to another category.',
            ],
        ];

        foreach ($categories as $category) {
            ExpenseCategory::updateOrCreate(
                ['name' => $category['name']],
                $category
            );
        }
    }
}
