<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Ai\Agents\ExpenseAgent;
use Laravel\Ai\Enums\Lab;
use App\Models\History;

class AiController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        return History::get();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $response = (new ExpenseAgent('Carl'))->prompt(
            $request->message,
            provider: Lab::OpenRouter,
            model: 'deepseek/deepseek-v4-flash-0731',
        );

        // $response = (new ExpenseAgent)->prompt(
        //     $request->message,
        //     provider: Lab::Gemini,
        //     model: 'gemini-3.5-flash',
        // );

        History::create([
            'role' => 'user',
            'content' => (string) $request->message,
        ]);

        History::create([
            'role' => 'assistant',
            'content' => (string) $response,
        ]);

        return response()->json([
            'result' => 'ok'
        ]);
    }
}
