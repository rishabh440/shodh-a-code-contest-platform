package com.shodh.contestplatform.service;

import com.shodh.contestplatform.dto.ContestDTO;
import com.shodh.contestplatform.dto.LeaderboardEntry;
import com.shodh.contestplatform.entity.Contest;
import com.shodh.contestplatform.repository.ContestRepository;
import com.shodh.contestplatform.repository.SubmissionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigInteger;
import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.IntStream;

@Service
public class ContestService {
    
    @Autowired
    private ContestRepository contestRepository;
    
    @Autowired
    private SubmissionRepository submissionRepository;
    
    @Transactional(readOnly = true)
    public Optional<ContestDTO> getContestById(Long contestId) {
        Optional<Contest> contest = contestRepository.findByIdWithProblems(contestId);
        return contest.map(ContestDTO::new);
    }
    
    public List<LeaderboardEntry> getLeaderboard(Long contestId) {
        List<Object[]> results = submissionRepository.getLeaderboardByContestId(contestId);
        
        List<LeaderboardEntry> leaderboard = results.stream()
                .map(result -> new LeaderboardEntry(
                        (String) result[0], // username
                        ((BigInteger) result[1]).longValue(), // solvedProblems
                        ((Timestamp) result[2]).toLocalDateTime() // lastSubmission
                ))
                .toList();
        
        // Assign ranks
        IntStream.range(0, leaderboard.size())
                .forEach(i -> leaderboard.get(i).setRank(i + 1));
        
        return leaderboard;
    }
}