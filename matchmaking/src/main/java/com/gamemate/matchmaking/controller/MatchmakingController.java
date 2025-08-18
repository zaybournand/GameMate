package com.gamemate.matchmaking.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.gamemate.matchmaking.model.User;
import com.gamemate.matchmaking.service.MatchmakingService;

@RestController
@RequestMapping("/api/v1/matchmaking")
public class MatchmakingController {

    @Autowired
    private MatchmakingService matchmakingService;

    @GetMapping("/find-matches/{userId}")
    public List<User> findMatchesForUser(@PathVariable Long userId) {
        return matchmakingService.findMatches(userId);
    }
}
