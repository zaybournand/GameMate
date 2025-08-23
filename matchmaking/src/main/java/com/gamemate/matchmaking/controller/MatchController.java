package com.gamemate.matchmaking.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.gamemate.matchmaking.model.Match;
import com.gamemate.matchmaking.repository.MatchRepository;

@RestController
@RequestMapping("/api/v1/matches")
public class MatchController {

    @Autowired
    private MatchRepository matchRepository;

    // Get all matches for a specific user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Match>> getMatchesForUser(@PathVariable Long userId) {
        List<Match> userMatches = matchRepository.findByUser1IdOrUser2Id(userId, userId);
        return ResponseEntity.ok(userMatches);
    }
}
