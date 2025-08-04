package com.dashboard.repository;

import com.dashboard.model.Poll;
import com.dashboard.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PollRepository extends JpaRepository<Poll, Long> {
    
    List<Poll> findByCreator(User creator);
    
    List<Poll> findByActive(boolean active);
    
    List<Poll> findByActiveOrderByCreatedAtDesc(boolean active);
    
    // Queries with eager loading to avoid lazy loading issues
    @Query("SELECT DISTINCT p FROM Poll p LEFT JOIN FETCH p.creator LEFT JOIN FETCH p.options WHERE p.active = ?1 ORDER BY p.createdAt DESC")
    List<Poll> findActivePollsWithEagerLoading(boolean active);
    
    @Query("SELECT DISTINCT p FROM Poll p LEFT JOIN FETCH p.creator LEFT JOIN FETCH p.options WHERE p.creator.id = ?1 ORDER BY p.createdAt DESC")
    List<Poll> findPollsByCreatorIdWithEagerLoading(Long creatorId);
} 