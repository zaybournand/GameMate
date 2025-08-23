package com.gamemate.matchmaking.controller;

import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.gamemate.matchmaking.model.Match;
import com.gamemate.matchmaking.service.MatchmakingService;

@RestController
@RequestMapping("/api/v1/swipe")
public class SwipeController {

    @Autowired
    private MatchmakingService matchmakingService;

    @PostMapping
    public ResponseEntity<?> swipe(@RequestBody Map<String, Object> swipeRequest) {
        Long swiperId = ((Number) swipeRequest.get("swiperId")).longValue();
        Long targetId = ((Number) swipeRequest.get("targetId")).longValue();
        String decision = (String) swipeRequest.get("decision");

        Optional<Match> match = matchmakingService.processSwipe(swiperId, targetId, decision);

        if (match.isPresent()) {
            return ResponseEntity.ok(match.get());
        } else {
            return ResponseEntity.ok("Swipe recorded. No match found.");
        }
    }
}
