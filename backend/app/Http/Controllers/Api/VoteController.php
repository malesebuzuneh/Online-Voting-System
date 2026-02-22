<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Election;
use App\Models\Vote;
use App\Models\Candidate;
use App\Models\Log;
use Illuminate\Http\Request;

class VoteController extends Controller
{
    public function castVote(Request $request)
    {
        $request->validate([
            'election_id' => 'required|exists:elections,id',
            'candidate_id' => 'required|exists:candidates,id'
        ]);

        $election = Election::findOrFail($request->election_id);
        $voterId = $request->user()->id;

        // Check if election is active
        if (!$election->isActive()) {
            return response()->json(['error' => 'Election is not currently active'], 400);
        }

        // Check if voter is eligible
        $isEligible = $election->eligibleVoters()->where('voter_id', $voterId)->exists();
        if (!$isEligible) {
            return response()->json(['error' => 'You are not eligible to vote in this election'], 403);
        }

        // Check if already voted
        $hasVoted = Vote::where('election_id', $request->election_id)
            ->where('voter_id', $voterId)
            ->exists();

        if ($hasVoted) {
            return response()->json(['error' => 'You have already voted in this election'], 400);
        }

        // Verify candidate belongs to this election
        $candidate = Candidate::where('id', $request->candidate_id)
            ->where('election_id', $request->election_id)
            ->first();

        if (!$candidate) {
            return response()->json(['error' => 'Invalid candidate for this election'], 400);
        }

        // Cast vote
        Vote::create([
            'election_id' => $request->election_id,
            'voter_id' => $voterId,
            'candidate_id' => $request->candidate_id
        ]);

        $this->logAction($voterId, 'VOTE_CAST', [
            'election_id' => $request->election_id,
            'candidate_id' => $request->candidate_id
        ], $request->ip());

        return response()->json(['message' => 'Vote cast successfully']);
    }

    public function voteStatus(Request $request, $electionId)
    {
        $hasVoted = Vote::where('election_id', $electionId)
            ->where('voter_id', $request->user()->id)
            ->exists();

        return response()->json(['hasVoted' => $hasVoted]);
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
