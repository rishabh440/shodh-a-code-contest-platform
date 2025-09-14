package com.shodh.contestplatform.controller;

import com.shodh.contestplatform.dto.ContestDTO;
import com.shodh.contestplatform.dto.LeaderboardEntry;
import com.shodh.contestplatform.service.ContestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/contests")
@CrossOrigin(origins = "http://localhost:3000")
public class ContestController {
    
    @Autowired
    private ContestService contestService;
    
    @GetMapping("/{contestId}")
    public ResponseEntity<ContestDTO> getContest(@PathVariable Long contestId) {
        Optional<ContestDTO> contest = contestService.getContestById(contestId);
        return contest.map(ResponseEntity::ok)
                     .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/{contestId}/leaderboard")
    public ResponseEntity<List<LeaderboardEntry>> getLeaderboard(@PathVariable Long contestId) {
        List<LeaderboardEntry> leaderboard = contestService.getLeaderboard(contestId);
        return ResponseEntity.ok(leaderboard);
    }
}