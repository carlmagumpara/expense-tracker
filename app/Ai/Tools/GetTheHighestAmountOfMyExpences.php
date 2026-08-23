<?php

namespace App\Ai\Tools;

use Illuminate\Contracts\JsonSchema\JsonSchema;
use Laravel\Ai\Contracts\Tool;
use App\Models\Expense;
use Laravel\Ai\Tools\Request;
use Stringable;

class GetTheHighestAmountOfMyExpences implements Tool
{
    /**
     * Get the description of the tool's purpose.
     */
    public function description(): Stringable|string
    {
        return 'Gets the expense with the highest amount.';
    }

    /**
     * Execute the tool.
     */
    public function handle(Request $request): Stringable|string
    {
        $expense = Expense::query()
            ->orderByDesc('amount')
            ->first();

        if (!$expense) {
            return 'No expenses found.';
        }

        return json_encode([
            'id' => $expense->id,
            'description' => $expense->description,
            'amount' => $expense->amount,
            'category' => $expense->category->name,
            'created_at' => $expense->created_at,
        ]);
    }

    /**
     * Get the tool's schema definition.
     */
    public function schema(JsonSchema $schema): array
    {
        return [];
    }
}