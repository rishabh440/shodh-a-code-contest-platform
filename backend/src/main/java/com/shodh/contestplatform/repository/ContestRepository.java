package com.shodh.contestplatform.repository;

import com.shodh.contestplatform.entity.Contest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ContestRepository extends JpaRepository<Contest, Long> {
    
    @Query("SELECT c FROM Contest c LEFT JOIN FETCH c.problems WHERE c.id = :id")
    Optional<Contest> findByIdWithProblems(@Param("id") Long id);
}