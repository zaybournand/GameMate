package com.gamemate.matchmaking.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.gamemate.matchmaking.model.GamePreference;
import com.gamemate.matchmaking.model.User;
import com.gamemate.matchmaking.repository.GamePreferenceRepository;
import com.gamemate.matchmaking.repository.UserRepository;

@Service
public class MatchmakingService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private GamePreferenceRepository gamePreferenceRepository;

    public List<User> findMatches(Long userId) {
        // Step 1: Find the current user's games
        List<String> currentUserGames = gamePreferenceRepository.findByUserId(userId)
                .stream()
                .map(GamePreference::getGameName)
                .collect(Collectors.toList());

        if (currentUserGames.isEmpty()) {
            return List.of();
        }

        // Step 2: Find all other users' games
        List<GamePreference> allOtherUsersGames = gamePreferenceRepository.findAll();

        // Step 3: Find users with at least one common game
        return allOtherUsersGames.stream()
                .filter(preference -> currentUserGames.contains(preference.getGameName()))
                .map(GamePreference::getUser)
                .distinct()
                .filter(user -> !user.getId().equals(userId))
                .collect(Collectors.toList());
    }
}
