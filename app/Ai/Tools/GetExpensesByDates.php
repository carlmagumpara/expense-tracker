<?php

namespace App\Ai\Tools;

use Illuminate\Contracts\JsonSchema\JsonSchema;
use Laravel\Ai\Contracts\Tool;
use Laravel\Ai\Tools\Request;
use App\Models\Expense;
use Carbon\Carbon;
use Stringable;

class GetExpensesByDates implements Tool
{
    /**
     * Get the description of the tool's purpose.
     */
    public function description(): Stringable|string
    {
        return 'Get expenses between 2 dates.';
    }

    /**
     * Execute the tool.
     */
    public function handle(Request $request): Stringable|string
    {
        return json_encode(Expense::whereBetween('expense_date', [
            Carbon::parse($request['start_date']),
            Carbon::parse($request['end_date']),
        ])->get());
    }

    /**
     * Get the tool's schema definition.
     */
    public function schema(JsonSchema $schema): array
    {
        return [
            'start_date' => $schema->string()->required(),
            'end_date' => $schema->string()->required(),
        ];
    }
}
