<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function getVoters(Request $request)
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['error' => 'Unauthorized. Admin only.'], 403);
        }

        $voters = User::where('role', 'voter')
            ->select('id', 'name', 'email', 'created_at')
            ->orderBy('name')
            ->get();

        return response()->json(['voters' => $voters]);
    }

    public function getAllUsers(Request $request)
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['error' => 'Unauthorized. Admin only.'], 403);
        }

        $users = User::select('id', 'name', 'email', 'role', 'created_at')
            ->orderBy('created_at', 'desc')
            ->get();

        $stats = [
            'total' => User::count(),
            'admins' => User::where('role', 'admin')->count(),
            'voters' => User::where('role', 'voter')->count(),
        ];

        return response()->json([
            'users' => $users,
            'stats' => $stats
        ]);
    }
}
