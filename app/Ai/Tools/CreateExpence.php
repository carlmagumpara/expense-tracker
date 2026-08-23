<?php

namespace App\Ai\Tools;

use App\Models\Expense;
use App\Models\ExpenseCategory;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Laravel\Ai\Contracts\Tool;
use Laravel\Ai\Tools\Request;
use Stringable;

class CreateExpence implements Tool
{
    /**
     * Get the description of the tool's purpose.
     */
    public function description(): Stringable|string
    {
        return 'Create expence';
    }

    /**
     * Execute the tool.
     */
    public function handle(Request $request): Stringable|string
    {
        $category = ExpenseCategory::firstOrCreate(
            [
                'name' => $request['category'],
            ],
            [
                'description' => "Category created for {$request['category']} expenses.",
            ]
        );

        $expense = Expense::create([
            'category_id' => $category->id,
            'description' => $request['description'],
            'amount' => $request['amount'],
            'expense_date' => now(),
            'payment_method' => 'Cash',
        ]);

        \Log::info($category);
        \Log::info($expense);

        return 'Expense created successfully.';
    }

    /**
     * Get the tool's schema definition.
     */
    public function schema(JsonSchema $schema): array
    {
        return [
            'category' => $schema
                ->string()
                ->description(
                    'Expense category name. If the category does not exist, a new category will be created.'
                )
                ->required(),
            'description' => $schema
                ->string()
                ->description('Description of the expense.')
                ->required(),
            'amount' => $schema
                ->number()
                ->description('Expense amount.')
                ->required(),
        ];
    }
}
