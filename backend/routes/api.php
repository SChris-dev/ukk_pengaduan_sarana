<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\SiswaController;
use Illuminate\Support\Facades\Route;

// Public routes
Route::post('/login', [AuthController::class, 'login']);

// Authenticated routes
Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
    Route::get('/categories', [AdminController::class, 'categories']);

    // Admin routes
    Route::middleware('role:admin')->prefix('admin')->group(function () {
        Route::get('/dashboard', [AdminController::class, 'dashboard']);
        Route::get('/aspirations', [AdminController::class, 'aspirations']);
        Route::put('/aspirations/{aspiration}/status', [AdminController::class, 'updateStatus']);
        Route::put('/aspirations/{aspiration}/feedback', [AdminController::class, 'updateFeedback']);
        Route::get('/history', [AdminController::class, 'history']);
        Route::get('/activity-logs', [AdminController::class, 'activityLogs']);
        Route::get('/students', [AdminController::class, 'students']);
    });

    // Siswa routes
    Route::middleware('role:siswa')->prefix('siswa')->group(function () {
        Route::post('/aspirations', [SiswaController::class, 'store']);
        Route::get('/aspirations', [SiswaController::class, 'myAspirations']);
        Route::get('/aspirations/{aspiration}', [SiswaController::class, 'show']);
    });
});
