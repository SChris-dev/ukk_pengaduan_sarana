<?php

namespace App\Http\Controllers;

use App\Models\ActivityLog;
use App\Models\Aspiration;
use App\Models\Category;
use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    /**
     * Get all aspirations with filtering
     */
    public function aspirations(Request $request)
    {
        $query = Aspiration::with(['user', 'category']);

        // Filter by exact date
        if ($request->filled('date')) {
            $query->whereDate('created_at', $request->date);
        }

        // Filter by month/year
        if ($request->filled('month') && $request->filled('year')) {
            $query->whereMonth('created_at', $request->month)
                ->whereYear('created_at', $request->year);
        } elseif ($request->filled('month')) {
            $query->whereMonth('created_at', $request->month);
        } elseif ($request->filled('year')) {
            $query->whereYear('created_at', $request->year);
        }

        // Filter by student
        if ($request->filled('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        // Filter by category
        if ($request->filled('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        // Filter by status
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        // Search by description or location
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('description', 'like', "%{$search}%")
                    ->orWhere('location', 'like', "%{$search}%");
            });
        }

        $aspirations = $query->orderBy('created_at', 'desc')->paginate(15);

        return response()->json($aspirations);
    }

    /**
     * Update aspiration status
     */
    public function updateStatus(Request $request, Aspiration $aspiration)
    {
        $request->validate([
            'status' => 'required|in:menunggu,proses,selesai',
        ]);

        $oldStatus = $aspiration->status;
        $aspiration->update(['status' => $request->status]);

        // Log activity
        ActivityLog::create([
            'user_id' => $request->user()->id,
            'activity' => "Admin mengubah status aspirasi #{$aspiration->id} dari '{$oldStatus}' ke '{$request->status}'",
        ]);

        return response()->json([
            'message' => 'Status berhasil diperbarui',
            'aspiration' => $aspiration->load(['user', 'category']),
        ]);
    }

    /**
     * Update aspiration feedback
     */
    public function updateFeedback(Request $request, Aspiration $aspiration)
    {
        $request->validate([
            'feedback' => 'required|string',
        ]);

        $aspiration->update(['feedback' => $request->feedback]);

        // Log activity
        ActivityLog::create([
            'user_id' => $request->user()->id,
            'activity' => "Admin memberikan umpan balik pada aspirasi #{$aspiration->id}",
        ]);

        return response()->json([
            'message' => 'Umpan balik berhasil disimpan',
            'aspiration' => $aspiration->load(['user', 'category']),
        ]);
    }

    /**
     * Get history of resolved aspirations
     */
    public function history(Request $request)
    {
        $query = Aspiration::with(['user', 'category'])
            ->where('status', 'selesai');

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('description', 'like', "%{$search}%")
                    ->orWhere('location', 'like', "%{$search}%");
            });
        }

        $aspirations = $query->orderBy('updated_at', 'desc')->paginate(15);

        return response()->json($aspirations);
    }

    /**
     * Get activity logs
     */
    public function activityLogs(Request $request)
    {
        $query = ActivityLog::with('user');

        if ($request->filled('date')) {
            $query->whereDate('created_at', $request->date);
        }

        $logs = $query->orderBy('created_at', 'desc')->paginate(20);

        return response()->json($logs);
    }

    /**
     * Get dashboard stats
     */
    public function dashboard()
    {
        $totalAspirations = Aspiration::count();
        $menunggu = Aspiration::where('status', 'menunggu')->count();
        $proses = Aspiration::where('status', 'proses')->count();
        $selesai = Aspiration::where('status', 'selesai')->count();
        $totalStudents = User::where('role', 'siswa')->count();
        $recentAspirations = Aspiration::with(['user', 'category'])
            ->orderBy('created_at', 'desc')
            ->take(5)
            ->get();

        return response()->json([
            'total_aspirations' => $totalAspirations,
            'menunggu' => $menunggu,
            'proses' => $proses,
            'selesai' => $selesai,
            'total_students' => $totalStudents,
            'recent_aspirations' => $recentAspirations,
        ]);
    }

    /**
     * Get all students for filter dropdown
     */
    public function students()
    {
        $students = User::where('role', 'siswa')
            ->select('id', 'username', 'name', 'kelas')
            ->orderBy('name')
            ->get();

        return response()->json($students);
    }

    /**
     * Get all categories
     */
    public function categories()
    {
        return response()->json(Category::all());
    }
}
