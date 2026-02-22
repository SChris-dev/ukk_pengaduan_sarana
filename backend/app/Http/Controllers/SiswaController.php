<?php

namespace App\Http\Controllers;

use App\Models\ActivityLog;
use App\Models\Aspiration;
use App\Models\Category;
use Illuminate\Http\Request;

class SiswaController extends Controller
{
    /**
     * Submit a new aspiration
     */
    public function store(Request $request)
    {
        $request->validate([
            'category_id' => 'required|exists:categories,id',
            'location' => 'required|string|max:255',
            'description' => 'required|string',
        ]);

        $aspiration = Aspiration::create([
            'user_id' => $request->user()->id,
            'category_id' => $request->category_id,
            'location' => $request->location,
            'description' => $request->description,
            'status' => 'menunggu',
        ]);

        // Log activity
        ActivityLog::create([
            'user_id' => $request->user()->id,
            'activity' => "Siswa {$request->user()->name} mengirimkan aspirasi baru",
        ]);

        return response()->json([
            'message' => 'Aspirasi berhasil dikirim',
            'aspiration' => $aspiration->load(['user', 'category']),
        ], 201);
    }

    /**
     * Get the logged-in student's aspirations
     */
    public function myAspirations(Request $request)
    {
        $query = Aspiration::with(['category'])
            ->where('user_id', $request->user()->id);

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $aspirations = $query->orderBy('created_at', 'desc')->get();

        return response()->json($aspirations);
    }

    /**
     * Get a specific aspiration detail (only if owned by the student)
     */
    public function show(Request $request, Aspiration $aspiration)
    {
        if ($aspiration->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        return response()->json($aspiration->load(['category']));
    }

    /**
     * Get categories for form dropdown
     */
    public function categories()
    {
        return response()->json(Category::all());
    }
}
