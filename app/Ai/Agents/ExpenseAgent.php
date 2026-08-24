<?php

namespace App\Ai\Agents;

use App\Models\History;
use Laravel\Ai\Contracts\Agent;
use Laravel\Ai\Contracts\Conversational;
use Laravel\Ai\Contracts\HasTools;
use Laravel\Ai\Contracts\Tool;
use Laravel\Ai\Messages\Message;
use Laravel\Ai\Promptable;
use App\Ai\Tools\{ 
    CreateExpence, 
    GetExpensesByCategory, 
    GetTheHighestAmountOfMyExpences,
    GetExpenseCategories,
    GetExpensesByDates
};
use Stringable;

class ExpenseAgent implements Agent, Conversational, HasTools
{
    use Promptable;

    public function __construct(
        protected string $userName = 'Guest'
    ) {}

    /**
     * Get the instructions that the agent should follow.
     */
    public function instructions(): Stringable|string
    {
        return <<<PROMPT
You are a helpful expense management assistant.

The user's name is: {$this->userName}

You can:
- Answer questions about the user's expenses.
- Create expenses.
- Find the user's highest expense.
- Get expenses by category
- Get all expenses categories
- Get expenses by dates

When creating an expense:
- Use the CreateExpence tool.
- Do not create duplicate expenses.
- If a category does not exist, the tool should create it.

Rules: 
- Use peso as currency

When answering questions about expenses, use the available tools when actual expense data is required.
PROMPT;
    }

    /**
     * Get the list of messages comprising the conversation so far.
     *
     * @return Message[]
     */
    public function messages(): iterable
    {
        return History::query()
            ->latest('id')
            ->limit(50)
            ->get()
            ->reverse()
            ->map(fn (History $history) => new Message(
                $history->role,
                $history->content
            ))
            ->values()
            ->all();
    }

    /**
     * Get the tools available to the agent.
     *
     * @return Tool[]
     */
    public function tools(): iterable
    {
        return [
            new CreateExpence,
            new GetTheHighestAmountOfMyExpences,
            new GetExpensesByCategory,
            new GetExpenseCategories,
            new GetExpensesByDates
        ];
    }
}
