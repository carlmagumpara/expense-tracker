<?php

namespace App\Ai\Tools;

use App\Models\Expense;
use App\Models\ExpenseCategory;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Laravel\Ai\Contracts\Tool;
use Laravel\Ai\Tools\Request;
use Stringable;

class GetExpensesByCategory implements Tool
{
    /**
     * Get the description of the tool's purpose.
     */
    public function description(): Stringable|string
    {
        return 'Get expenses by category';
    }

    /**
     * Execute the tool.
     */
    public function handle(Request $request): Stringable|string
    {
        $expenseCategory = ExpenseCategory::where('name', 'LIKE', '%'.$request['category'].'%')->first();

        if(!$expenseCategory) {
            return 'Category didnt exists';
        }

        return json_encode($expenseCategory->expenses);
    }

    /**
     * Get the tool's schema definition.
     */
    public function schema(JsonSchema $schema): array
    {
        return [
            'category' => $schema->string()->required(),
        ];
    }
}
