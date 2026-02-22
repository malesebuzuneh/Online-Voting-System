<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ElectionController;
use App\Http\Controllers\Api\VoteController;
use App\Http\Controllers\Api\ResultController;
use App\Http\Controllers\Api\UserController;

// Public routes
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // Elections
    Route::get('/elections', [ElectionController::class, 'index']);
    Route::get('/elections/{id}', [ElectionController::class, 'show']);
    Route::post('/elections', [ElectionController::class, 'store']);
    Route::post('/elections/{id}/candidates', [ElectionController::class, 'addCandidate']);
    Route::post('/elections/{id}/voters', [ElectionController::class, 'assignVoters']);

    // Voting
    Route::post('/votes', [VoteController::class, 'castVote']);
    Route::get('/votes/status/{election_id}', [VoteController::class, 'voteStatus']);

    // Results
    Route::get('/results/{election_id}', [ResultController::class, 'show']);
    Route::get('/results/{election_id}/export', [ResultController::class, 'export']);

    // Users (Admin only)
    Route::get('/users/voters', [UserController::class, 'getVoters']);
    Route::get('/users', [UserController::class, 'getAllUsers']);
});
