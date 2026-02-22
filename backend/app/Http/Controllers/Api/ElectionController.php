<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Election;
use App\Models\Candidate;
use App\Models\Log;
use Illuminate\Http\Request;

class ElectionController extends Controller
{
    public function index()
    {
        $elections = Election::with('creator:id,name')
            ->withCount(['candidates', 'votes'])
            ->latest()
            ->get();

        return response()->json(['elections' => $elections]);
    }

    public function show($id)
    {
        $election = Election::with('candidates')->findOrFail($id);

        return response()->json([
            'election' => $election,
            'candidates' => $election->candidates
        ]);
    }

    public function store(Request $request)
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['error' => 'Unauthorized. Admin only.'], 403);
        }

        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after:start_date'
        ]);

        $election = Election::create([
            'title' => $request->title,
            'description' => $request->description,
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'created_by' => $request->user()->id
        ]);

        $this->logAction($request->user()->id, 'ELECTION_CREATED', [
            'election_id' => $election->id,
            'title' => $election->title
        ], $request->ip());

        return response()->json([
            'message' => 'Election created successfully',
            'election' => $election
        ], 201);
    }

    public function addCandidate(Request $request, $id)
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['error' => 'Unauthorized. Admin only.'], 403);
        }

        $request->validate([
            'name' => 'required|string|max:255',
            'party' => 'nullable|string|max:255',
            'description' => 'nullable|string'
        ]);

        $election = Election::findOrFail($id);

        $candidate = Candidate::create([
            'election_id' => $election->id,
            'name' => $request->name,
            'party' => $request->party,
            'description' => $request->description
        ]);

        $this->logAction($request->user()->id, 'CANDIDATE_ADDED', [
            'election_id' => $election->id,
            'candidate_id' => $candidate->id,
            'name' => $candidate->name
        ], $request->ip());

        return response()->json([
            'message' => 'Candidate added successfully',
            'candidate' => $candidate
        ], 201);
    }

    public function assignVoters(Request $request, $id)
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['error' => 'Unauthorized. Admin only.'], 403);
        }

        $request->validate([
            'voter_ids' => 'required|array',
            'voter_ids.*' => 'exists:users,id'
        ]);

        $election = Election::findOrFail($id);
        $election->eligibleVoters()->syncWithoutDetaching($request->voter_ids);

        $this->logAction($request->user()->id, 'VOTERS_ASSIGNED', [
            'election_id' => $election->id,
            'count' => count($request->voter_ids)
        ], $request->ip());

        return response()->json(['message' => 'Voters assigned successfully']);
    }

    private function logAction($userId, $action, $details, $ipAddress)
    {
        Log::create([
            'user_id' => $userId,
            'action' => $action,
            'details' => $details,
            'ip_address' => $ipAddress
        ]);
    }
}
