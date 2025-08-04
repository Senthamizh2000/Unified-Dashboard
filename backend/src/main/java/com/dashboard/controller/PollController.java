package com.dashboard.controller;

import com.dashboard.dto.PollRequest;
import com.dashboard.model.Poll;
import com.dashboard.model.PollVote;
import com.dashboard.service.PollService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/polls")
@CrossOrigin(origins = "*")
public class PollController {
    
    @Autowired
    private PollService pollService;
    
    @PostMapping
    @PreAuthorize("hasRole('MANAGER')")
    public ResponseEntity<Poll> createPoll(@Valid @RequestBody PollRequest pollRequest) {
        Poll poll = pollService.createPoll(pollRequest);
        return ResponseEntity.ok(poll);
    }
    
    @GetMapping
    public ResponseEntity<List<Poll>> getActivePolls() {
        List<Poll> polls = pollService.getActivePolls();
        return ResponseEntity.ok(polls);
    }
    
    @GetMapping("/created")
    @PreAuthorize("hasRole('MANAGER')")
    public ResponseEntity<List<Poll>> getPollsByCreator() {
        List<Poll> polls = pollService.getPollsByCreator();
        return ResponseEntity.ok(polls);
    }
    
    @GetMapping("/{pollId}")
    public ResponseEntity<Poll> getPollById(@PathVariable Long pollId) {
        Poll poll = pollService.getPollById(pollId);
        return ResponseEntity.ok(poll);
    }
    
    @PostMapping("/{pollId}/vote")
    public ResponseEntity<PollVote> vote(
            @PathVariable Long pollId,
            @RequestParam Long optionId) {
        PollVote vote = pollService.vote(pollId, optionId);
        return ResponseEntity.ok(vote);
    }
    
    @GetMapping("/{pollId}/results")
    public ResponseEntity<Map<String, Object>> getPollResults(@PathVariable Long pollId) {
        Map<String, Object> results = pollService.getPollResults(pollId);
        return ResponseEntity.ok(results);
    }
    
    @PutMapping("/{pollId}/close")
    @PreAuthorize("hasRole('MANAGER')")
    public ResponseEntity<Void> closePoll(@PathVariable Long pollId) {
        pollService.closePoll(pollId);
        return ResponseEntity.noContent().build();
    }
} 