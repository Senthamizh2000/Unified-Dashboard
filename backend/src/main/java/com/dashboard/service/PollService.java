package com.dashboard.service;

import com.dashboard.dto.PollRequest;
import com.dashboard.model.*;
import com.dashboard.repository.PollRepository;
import com.dashboard.repository.PollVoteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class PollService {
    
    @Autowired
    private PollRepository pollRepository;
    
    @Autowired
    private PollVoteRepository pollVoteRepository;
    
    @Autowired
    private AuthService authService;
    
    @Autowired
    private EmailService emailService;
    
    public Poll createPoll(PollRequest pollRequest) {
        User currentUser = authService.getCurrentUser();
        
        Poll poll = new Poll();
        poll.setTitle(pollRequest.getTitle());
        poll.setQuestion(pollRequest.getQuestion());
        poll.setCreator(currentUser);
        poll.setExpiresAt(pollRequest.getExpiresAt());
        
        // Add options
        for (String optionText : pollRequest.getOptions()) {
            PollOption option = new PollOption(optionText);
            poll.addOption(option);
        }
        
        Poll savedPoll = pollRepository.save(poll);
        
        // Send email notification to all employees (with error handling)
        try {
            emailService.sendPollCreatedEmail(savedPoll);
        } catch (Exception e) {
            // Log the error but don't fail the poll creation
            System.err.println("Failed to send email notification: " + e.getMessage());
        }
        
        return savedPoll;
    }
    
    public PollVote vote(Long pollId, Long optionId) {
        User currentUser = authService.getCurrentUser();
        Poll poll = pollRepository.findById(pollId)
                .orElseThrow(() -> new RuntimeException("Poll not found"));
        
        // Check if poll is active
        if (!poll.isActive()) {
            throw new RuntimeException("Poll is not active");
        }
        
        // Check if user already voted
        if (pollVoteRepository.existsByPollAndUser(poll, currentUser)) {
            throw new RuntimeException("User already voted in this poll");
        }
        
        PollOption option = poll.getOptions().stream()
                .filter(opt -> opt.getId().equals(optionId))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Poll option not found"));
        
        PollVote vote = new PollVote(poll, option, currentUser);
        return pollVoteRepository.save(vote);
    }
    
    public List<Poll> getActivePolls() {
        return pollRepository.findActivePollsWithEagerLoading(true);
    }
    
    public List<Poll> getPollsByCreator() {
        User currentUser = authService.getCurrentUser();
        return pollRepository.findPollsByCreatorIdWithEagerLoading(currentUser.getId());
    }
    
    public Poll getPollById(Long pollId) {
        return pollRepository.findById(pollId)
                .orElseThrow(() -> new RuntimeException("Poll not found"));
    }
    
    public Map<String, Object> getPollResults(Long pollId) {
        Poll poll = getPollById(pollId);
        
        Map<String, Object> results = Map.of(
                "pollId", poll.getId(),
                "title", poll.getTitle(),
                "question", poll.getQuestion(),
                "totalVotes", pollVoteRepository.countByPoll(poll),
                "options", poll.getOptions().stream()
                        .map(option -> Map.of(
                                "id", option.getId(),
                                "text", option.getOptionText(),
                                "votes", option.getVoteCount()
                        ))
                        .collect(Collectors.toList())
        );
        
        return results;
    }
    
    public void closePoll(Long pollId) {
        Poll poll = getPollById(pollId);
        User currentUser = authService.getCurrentUser();
        
        if (!poll.getCreator().getId().equals(currentUser.getId())) {
            throw new RuntimeException("Not authorized to close this poll");
        }
        
        poll.setActive(false);
        pollRepository.save(poll);
    }
} 