package com.shodh.contestplatform.dto;

import com.shodh.contestplatform.entity.Contest;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

public class ContestDTO {
    private Long id;
    private String title;
    private String description;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private List<ProblemDTO> problems;
    
    public ContestDTO() {}
    
    public ContestDTO(Contest contest) {
        this.id = contest.getId();
        this.title = contest.getTitle();
        this.description = contest.getDescription();
        this.startTime = contest.getStartTime();
        this.endTime = contest.getEndTime();
        if (contest.getProblems() != null) {
            this.problems = contest.getProblems().stream()
                    .map(ProblemDTO::new)
                    .collect(Collectors.toList());
        }
    }
    
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getTitle() {
        return title;
    }
    
    public void setTitle(String title) {
        this.title = title;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
    
    public LocalDateTime getStartTime() {
        return startTime;
    }
    
    public void setStartTime(LocalDateTime startTime) {
        this.startTime = startTime;
    }
    
    public LocalDateTime getEndTime() {
        return endTime;
    }
    
    public void setEndTime(LocalDateTime endTime) {
        this.endTime = endTime;
    }
    
    public List<ProblemDTO> getProblems() {
        return problems;
    }
    
    public void setProblems(List<ProblemDTO> problems) {
        this.problems = problems;
    }
}