<?php

namespace Database\Seeders;

use App\Models\Expense;
use App\Models\ExpenseCategory;
use Illuminate\Database\Seeder;

class ExpenseSeeder extends Seeder
{
    public function run(): void
    {
        $categories = ExpenseCategory::whereIn('name', [
            'Office Supplies',
            'Transportation',
            'Utilities',
            'Food',
            'Maintenance',
        ])->pluck('id', 'name');

        Expense::insert([
            [
                'expense_date' => '2026-08-01',
                'category_id' => $categories['Office Supplies'],
                'description' => 'Printer paper and ink',
                'amount' => 1850.00,
                'payment_method' => 'Cash',
                'reference_no' => null,
                'notes' => 'Monthly office supplies',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'expense_date' => '2026-08-05',
                'category_id' => $categories['Transportation'],
                'description' => 'Vehicle fuel',
                'amount' => 2500.00,
                'payment_method' => 'GCash',
                'reference_no' => 'GC-20260805-001',
                'notes' => 'Fuel for company vehicle',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'expense_date' => '2026-08-10',
                'category_id' => $categories['Utilities'],
                'description' => 'Monthly internet bill',
                'amount' => 1699.00,
                'payment_method' => 'Bank Transfer',
                'reference_no' => 'BT-20260810-001',
                'notes' => 'Monthly internet subscription',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'expense_date' => '2026-08-15',
                'category_id' => $categories['Food'],
                'description' => 'Team lunch',
                'amount' => 3250.00,
                'payment_method' => 'Credit Card',
                'reference_no' => 'CC-20260815-001',
                'notes' => 'Team lunch meeting',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'expense_date' => '2026-08-20',
                'category_id' => $categories['Maintenance'],
                'description' => 'Air conditioner servicing',
                'amount' => 2800.00,
                'payment_method' => 'Cash',
                'reference_no' => 'CSH-20260820-001',
                'notes' => 'Routine office air conditioner maintenance',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}