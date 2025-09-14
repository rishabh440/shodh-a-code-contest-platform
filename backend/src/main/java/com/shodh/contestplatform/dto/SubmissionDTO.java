package com.shodh.contestplatform.dto;

import com.shodh.contestplatform.entity.Submission;
import java.time.LocalDateTime;

public class SubmissionDTO {
    private Long id;
    private String code;
    private String language;
    private String status;
    private String result;
    private Integer executionTime;
    private Integer memoryUsed;
    private LocalDateTime submittedAt;
    private String username;
    private Long problemId;
    private String problemTitle;
    
    public SubmissionDTO() {}
    
    public SubmissionDTO(Submission submission) {
        this.id = submission.getId();
        this.code = submission.getCode();
        this.language = submission.getLanguage().toString();
        this.status = submission.getStatus().toString();
        this.result = submission.getResult();
        this.executionTime = submission.getExecutionTime();
        this.memoryUsed = submission.getMemoryUsed();
        this.submittedAt = submission.getSubmittedAt();
        this.username = submission.getUser().getUsername();
        this.problemId = submission.getProblem().getId();
        this.problemTitle = submission.getProblem().getTitle();
    }
    
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getCode() {
        return code;
    }
    
    public void setCode(String code) {
        this.code = code;
    }
    
    public String getLanguage() {
        return language;
    }
    
    public void setLanguage(String language) {
        this.language = language;
    }
    
    public String getStatus() {
        return status;
    }
    
    public void setStatus(String status) {
        this.status = status;
    }
    
    public String getResult() {
        return result;
    }
    
    public void setResult(String result) {
        this.result = result;
    }
    
    public Integer getExecutionTime() {
        return executionTime;
    }
    
    public void setExecutionTime(Integer executionTime) {
        this.executionTime = executionTime;
    }
    
    public Integer getMemoryUsed() {
        return memoryUsed;
    }
    
    public void setMemoryUsed(Integer memoryUsed) {
        this.memoryUsed = memoryUsed;
    }
    
    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }
    
    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }
    
    public String getUsername() {
        return username;
    }
    
    public void setUsername(String username) {
        this.username = username;
    }
    
    public Long getProblemId() {
        return problemId;
    }
    
    public void setProblemId(Long problemId) {
        this.problemId = problemId;
    }
    
    public String getProblemTitle() {
        return problemTitle;
    }
    
    public void setProblemTitle(String problemTitle) {
        this.problemTitle = problemTitle;
    }
}