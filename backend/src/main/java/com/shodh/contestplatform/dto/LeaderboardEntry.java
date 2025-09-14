package com.shodh.contestplatform.dto;

import java.time.LocalDateTime;

public class LeaderboardEntry {
    private String username;
    private Long solvedProblems;
    private LocalDateTime lastSubmission;
    private Integer rank;
    
    public LeaderboardEntry() {}
    
    public LeaderboardEntry(String username, Long solvedProblems, LocalDateTime lastSubmission) {
        this.username = username;
        this.solvedProblems = solvedProblems;
        this.lastSubmission = lastSubmission;
    }
    
    public String getUsername() {
        return username;
    }
    
    public void setUsername(String username) {
        this.username = username;
    }
    
    public Long getSolvedProblems() {
        return solvedProblems;
    }
    
    public void setSolvedProblems(Long solvedProblems) {
        this.solvedProblems = solvedProblems;
    }
    
    public LocalDateTime getLastSubmission() {
        return lastSubmission;
    }
    
    public void setLastSubmission(LocalDateTime lastSubmission) {
        this.lastSubmission = lastSubmission;
    }
    
    public Integer getRank() {
        return rank;
    }
    
    public void setRank(Integer rank) {
        this.rank = rank;
    }
}