package com.shodh.contestplatform.config;

import com.shodh.contestplatform.entity.*;
import com.shodh.contestplatform.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.Arrays;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private ContestRepository contestRepository;
    
    @Autowired
    private ProblemRepository problemRepository;
    
    @Autowired
    private TestCaseRepository testCaseRepository;
    
    @Override
    public void run(String... args) throws Exception {
        if (contestRepository.count() == 0) {
            initializeData();
        }
    }
    
    private void initializeData() {
        // Create a sample contest
        Contest contest = new Contest(
                "Programming Contest",
                "Solve algorithmic problems and test your coding skills.",
                LocalDateTime.now().minusHours(1),
                LocalDateTime.now().plusHours(23)
        );
        contest = contestRepository.save(contest);
        
        // Problem 1: Two Sum
        Problem problem1 = new Problem(
                "Two Sum",
                "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\n" +
                "You may assume that each input would have exactly one solution, and you may not use the same element twice.\n\n" +
                "You can return the answer in any order.",
                "First line contains n (number of elements)\n" +
                "Second line contains n space-separated integers\n" +
                "Third line contains the target integer",
                "Two space-separated integers representing the indices (0-based)",
                "4\n2 7 11 15\n9",
                "0 1",
                contest
        );
        problem1 = problemRepository.save(problem1);
        
        // Test cases for Problem 1
        TestCase tc1_1 = new TestCase("4\n2 7 11 15\n9", "0 1", true, problem1);
        TestCase tc1_2 = new TestCase("3\n3 2 4\n6", "1 2", false, problem1);
        TestCase tc1_3 = new TestCase("2\n3 3\n6", "0 1", false, problem1);
        testCaseRepository.saveAll(Arrays.asList(tc1_1, tc1_2, tc1_3));
        
        // Problem 2: Palindrome Number
        Problem problem2 = new Problem(
                "Palindrome Number",
                "Given an integer x, return true if x is palindrome integer.\n\n" +
                "An integer is a palindrome when it reads the same backward as forward.\n\n" +
                "For example, 121 is a palindrome while 123 is not.",
                "A single integer x",
                "true if x is palindrome, false otherwise",
                "121",
                "true",
                contest
        );
        problem2 = problemRepository.save(problem2);
        
        // Test cases for Problem 2
        TestCase tc2_1 = new TestCase("121", "true", true, problem2);
        TestCase tc2_2 = new TestCase("-121", "false", false, problem2);
        TestCase tc2_3 = new TestCase("10", "false", false, problem2);
        TestCase tc2_4 = new TestCase("12321", "true", false, problem2);
        testCaseRepository.saveAll(Arrays.asList(tc2_1, tc2_2, tc2_3, tc2_4));
        
        // Problem 3: Fibonacci Number
        Problem problem3 = new Problem(
                "Fibonacci Number",
                "The Fibonacci numbers, commonly denoted F(n) form a sequence, called the Fibonacci sequence, " +
                "such that each number is the sum of the two preceding ones, starting from 0 and 1.\n\n" +
                "F(0) = 0, F(1) = 1\n" +
                "F(n) = F(n - 1) + F(n - 2), for n > 1.\n\n" +
                "Given n, calculate F(n).",
                "A single integer n (0 ≤ n ≤ 30)",
                "The nth Fibonacci number",
                "2",
                "1",
                contest
        );
        problem3 = problemRepository.save(problem3);
        
        // Test cases for Problem 3
        TestCase tc3_1 = new TestCase("2", "1", true, problem3);
        TestCase tc3_2 = new TestCase("3", "2", false, problem3);
        TestCase tc3_3 = new TestCase("4", "3", false, problem3);
        TestCase tc3_4 = new TestCase("0", "0", false, problem3);
        TestCase tc3_5 = new TestCase("1", "1", false, problem3);
        testCaseRepository.saveAll(Arrays.asList(tc3_1, tc3_2, tc3_3, tc3_4, tc3_5));
        
        System.out.println("Sample data initialized successfully!");
        System.out.println("Contest ID: " + contest.getId());
        System.out.println("Problems: " + problem1.getTitle() + ", " + problem2.getTitle() + ", " + problem3.getTitle());
    }
}