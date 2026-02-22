<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Election;
use App\Models\Candidate;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ResultController extends Controller
{
    public function show($electionId)
    {
        $election = Election::findOrFail($electionId);

        $results = Candidate::where('election_id', $electionId)
            ->withCount('votes')
            ->get()
            ->map(function ($candidate) use ($electionId) {
                $totalVotes = DB::table('votes')
                    ->where('election_id', $electionId)
                    ->count();

                $percentage = $totalVotes > 0 
                    ? round(($candidate->votes_count / $totalVotes) * 100, 2) 
                    : 0;

                return [
                    'id' => $candidate->id,
                    'name' => $candidate->name,
                    'party' => $candidate->party,
                    'vote_count' => $candidate->votes_count,
                    'percentage' => $percentage
                ];
            })
            ->sortByDesc('vote_count')
            ->values();

        $totalVotes = DB::table('votes')
            ->where('election_id', $electionId)
            ->count();

        return response()->json([
            'election' => [
                'id' => $election->id,
                'title' => $election->title,
                'description' => $election->description,
                'start_date' => $election->start_date,
                'end_date' => $election->end_date,
                'status' => $election->status
            ],
            'results' => $results,
            'totalVotes' => $totalVotes
        ]);
    }

    public function export($electionId)
    {
        $election = Election::findOrFail($electionId);

        $results = Candidate::where('election_id', $electionId)
            ->withCount('votes')
            ->get()
            ->map(function ($candidate) {
                return [
                    'candidate_name' => $candidate->name,
                    'party' => $candidate->party,
                    'vote_count' => $candidate->votes_count
                ];
            })
            ->sortByDesc('vote_count')
            ->values();

        return response()->json([
            'election' => $election,
            'results' => $results
        ])
        ->header('Content-Type', 'application/json')
        ->header('Content-Disposition', "attachment; filename=election_{$electionId}_results.json");
    }
}
