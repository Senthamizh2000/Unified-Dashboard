package com.dashboard.repository;

import com.dashboard.model.Poll;
import com.dashboard.model.PollVote;
import com.dashboard.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PollVoteRepository extends JpaRepository<PollVote, Long> {
    
    List<PollVote> findByPoll(Poll poll);
    
    List<PollVote> findByUser(User user);
    
    Optional<PollVote> findByPollAndUser(Poll poll, User user);
    
    boolean existsByPollAndUser(Poll poll, User user);
    
    long countByPoll(Poll poll);
} 