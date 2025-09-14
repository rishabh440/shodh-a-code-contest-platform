package com.shodh.contestplatform.controller;

import com.shodh.contestplatform.dto.SubmissionDTO;
import com.shodh.contestplatform.dto.SubmissionRequest;
import com.shodh.contestplatform.service.SubmissionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/submissions")
@CrossOrigin(origins = "http://localhost:3000")
@Validated
public class SubmissionController {
    
    @Autowired
    private SubmissionService submissionService;
    
    @PostMapping
    public ResponseEntity<Map<String, Long>> submitCode(@Valid @RequestBody SubmissionRequest request) {
        try {
            Long submissionId = submissionService.submitCode(request);
            Map<String, Long> response = new HashMap<>();
            response.put("submissionId", submissionId);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/{submissionId}")
    public ResponseEntity<SubmissionDTO> getSubmission(@PathVariable Long submissionId) {
        Optional<SubmissionDTO> submission = submissionService.getSubmissionById(submissionId);
        return submission.map(ResponseEntity::ok)
                        .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping("/run")
    public ResponseEntity<Map<String, String>> runCode(@Valid @RequestBody Map<String, Object> request) {
        try {
            String code = (String) request.get("code");
            String language = (String) request.get("language");
            Long problemId = Long.valueOf(request.get("problemId").toString());
            String customInput = (String) request.get("input");
            
            Map<String, String> result = submissionService.runCode(code, language, problemId, customInput);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("status", "ERROR");
            error.put("output", "Failed to run code: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }
}