<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ExpenseController;
use App\Http\Controllers\AiController;

Route::apiResource('expenses', ExpenseController::class);
Route::apiResource('ai', AiController::class)->only([
    'index', 'store'
]);