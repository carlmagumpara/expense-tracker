<?php

namespace Database\Seeders;

use App\Models\Expense;
use App\Models\ExpenseCategory;
use Illuminate\Database\Seeder;
use Carbon\Carbon;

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

        $expenses = [
            [
                'category_id' => $categories['Office Supplies'],
                'description' => 'Printer paper and ink',
                'amount' => 1850.00,
                'payment_method' => 'Cash',
                'reference_no' => null,
                'notes' => 'Monthly office supplies',
            ],
            [
                'category_id' => $categories['Transportation'],
                'description' => 'Vehicle fuel',
                'amount' => 2500.00,
                'payment_method' => 'GCash',
                'reference_no' => 'GC-20260805-001',
                'notes' => 'Fuel for company vehicle',
            ],
            [
                'category_id' => $categories['Utilities'],
                'description' => 'Monthly internet bill',
                'amount' => 1699.00,
                'payment_method' => 'Bank Transfer',
                'reference_no' => 'BT-20260810-001',
                'notes' => 'Monthly internet subscription',
            ],
            [
                'category_id' => $categories['Food'],
                'description' => 'Team lunch',
                'amount' => 3250.00,
                'payment_method' => 'Credit Card',
                'reference_no' => 'CC-20260815-001',
                'notes' => 'Team lunch meeting',
            ],
            [
                'category_id' => $categories['Maintenance'],
                'description' => 'Air conditioner servicing',
                'amount' => 2800.00,
                'payment_method' => 'Cash',
                'reference_no' => 'CSH-20260820-001',
                'notes' => 'Routine office air conditioner maintenance',
            ],
        ];

        $expenses = array_map(function ($expense) {
            $expense['expense_date'] = Carbon::create(
                2026,
                8,
                random_int(1, 24)
            )->format('Y-m-d');

            $expense['created_at'] = $expense['expense_date'];
            $expense['updated_at'] = $expense['expense_date'];

            return $expense;
        }, $expenses);

        Expense::insert($expenses);
    }
}