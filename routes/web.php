<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AppController;

Route::get('/{path?}', [AppController::class, 'index'])
    ->where('path', '^(?!(api|storage)).*');