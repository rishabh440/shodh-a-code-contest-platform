package com.shodh.contestplatform.repository;

import com.shodh.contestplatform.entity.Submission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SubmissionRepository extends JpaRepository<Submission, Long> {
    List<Submission> findByContestIdAndUserIdOrderBySubmittedAtDesc(Long contestId, Long userId);
    
    @Query("SELECT s FROM Submission s WHERE s.contest.id = :contestId AND s.status = 'ACCEPTED' " +
           "GROUP BY s.user.id, s.problem.id " +
           "ORDER BY s.submittedAt ASC")
    List<Submission> findAcceptedSubmissionsByContest(@Param("contestId") Long contestId);
    
    @Query("SELECT s.user.username as username, COUNT(DISTINCT s.problem.id) as solvedProblems, " +
           "MIN(s.submittedAt) as lastSubmission " +
           "FROM Submission s " +
           "WHERE s.contest.id = :contestId AND s.status = 'ACCEPTED' " +
           "GROUP BY s.user.id, s.user.username " +
           "ORDER BY solvedProblems DESC, lastSubmission ASC")
    List<Object[]> getLeaderboardByContestId(@Param("contestId") Long contestId);
}