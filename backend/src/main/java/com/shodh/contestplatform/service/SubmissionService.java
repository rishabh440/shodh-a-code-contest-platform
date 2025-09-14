package com.shodh.contestplatform.service;

import com.shodh.contestplatform.dto.SubmissionDTO;
import com.shodh.contestplatform.dto.SubmissionRequest;
import com.shodh.contestplatform.entity.*;
import com.shodh.contestplatform.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class SubmissionService {
    
    @Autowired
    private SubmissionRepository submissionRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private ProblemRepository problemRepository;
    
    @Autowired
    private ContestRepository contestRepository;
    
    @Autowired
    private CodeJudgeService codeJudgeService;
    
    public Long submitCode(SubmissionRequest request) {
        // Find or create user
        User user = userRepository.findByUsername(request.getUsername())
                .orElseGet(() -> {
                    User newUser = new User(request.getUsername());
                    return userRepository.save(newUser);
                });
        
        // Find problem and contest
        Optional<Problem> problem = problemRepository.findById(request.getProblemId());
        Optional<Contest> contest = contestRepository.findById(request.getContestId());
        
        if (problem.isEmpty() || contest.isEmpty()) {
            throw new RuntimeException("Problem or Contest not found");
        }
        
        // Create submission
        Submission submission = new Submission(
                request.getCode(),
                Submission.Language.valueOf(request.getLanguage().toUpperCase()),
                user,
                problem.get(),
                contest.get()
        );
        
        submission = submissionRepository.save(submission);
        
        // Process asynchronously
        codeJudgeService.processSubmission(submission.getId());
        
        return submission.getId();
    }
    
    public Optional<SubmissionDTO> getSubmissionById(Long submissionId) {
        Optional<Submission> submission = submissionRepository.findById(submissionId);
        return submission.map(SubmissionDTO::new);
    }
    
    public Map<String, String> runCode(String code, String language, Long problemId, String customInput) {
        Map<String, String> result = new HashMap<>();
        
        try {
            // Get problem for sample input if no custom input provided
            String inputToUse = customInput;
            if (inputToUse == null || inputToUse.trim().isEmpty()) {
                Optional<Problem> problem = problemRepository.findById(problemId);
                if (problem.isPresent()) {
                    inputToUse = problem.get().getSampleInput();
                }
            }
            
            // Use the mock execution engine directly
            String output = codeJudgeService.runCodeDirectly(code, language, inputToUse != null ? inputToUse : "");
            
            result.put("status", "SUCCESS");
            result.put("output", output);
            result.put("input", inputToUse != null ? inputToUse : "");
            
        } catch (Exception e) {
            result.put("status", "ERROR");
            result.put("output", "Execution failed: " + e.getMessage());
        }
        
        return result;
    }
}