package com.gamemate.matchmaking.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.gamemate.matchmaking.model.GamePreference;
import com.gamemate.matchmaking.model.Match;
import com.gamemate.matchmaking.model.Swipe;
import com.gamemate.matchmaking.model.User;
import com.gamemate.matchmaking.repository.GamePreferenceRepository;
import com.gamemate.matchmaking.repository.MatchRepository;
import com.gamemate.matchmaking.repository.SwipeRepository;
import com.gamemate.matchmaking.repository.UserRepository;

@Service
public class MatchmakingService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private GamePreferenceRepository gamePreferenceRepository;

    @Autowired
    private SwipeRepository swipeRepository;

    @Autowired
    private MatchRepository matchRepository;

    public List<User> findMatches(Long userId, Optional<String> language, Optional<String> region, Optional<String> playstyle) {
        Optional<User> currentUserOptional = userRepository.findById(userId);
        if (currentUserOptional.isEmpty()) {
            return List.of();
        }
        User currentUser = currentUserOptional.get();

        List<User> allUsers = userRepository.findAll();

        return allUsers.stream()
                .filter(user -> !user.getId().equals(userId))
                .filter(user -> !language.isPresent() || user.getLanguage().equalsIgnoreCase(language.get()))
                .filter(user -> !region.isPresent() || user.getRegion().equalsIgnoreCase(region.get()))
                .filter(user -> !playstyle.isPresent() || user.getPlaystyle().equalsIgnoreCase(playstyle.get()))
                .map(user -> {
                    int score = calculateMatchScore(currentUser, user);
                    return new MatchResult(user, score);
                })
                .filter(match -> match.getScore() >= 40)
                .sorted((a, b) -> b.getScore() - a.getScore())
                .map(MatchResult::getUser)
                .collect(Collectors.toList());
    }

    private int calculateMatchScore(User user1, User user2) {
        int score = 0;

        List<String> user1Games = gamePreferenceRepository.findByUserId(user1.getId())
                .stream()
                .map(GamePreference::getGameName)
                .collect(Collectors.toList());

        List<String> user2Games = gamePreferenceRepository.findByUserId(user2.getId())
                .stream()
                .map(GamePreference::getGameName)
                .collect(Collectors.toList());

        long sharedGames = user1Games.stream()
                .filter(user2Games::contains)
                .count();

        score += sharedGames * 20;

        if (user1.getAvailability().equals(user2.getAvailability())) {
            score += 25;
        }

        if (user1.getLanguage().equals(user2.getLanguage())) {
            score += 30;
        }

        if (user1.getPlaystyle().equals(user2.getPlaystyle())) {
            score += 20;
        }

        return score;
    }

    public Optional<Match> processSwipe(Long swiperId, Long targetId, String decision) {
        Optional<User> swiperOptional = userRepository.findById(swiperId);
        Optional<User> targetOptional = userRepository.findById(targetId);

        if (swiperOptional.isEmpty() || targetOptional.isEmpty()) {
            return Optional.empty();
        }

        User swiper = swiperOptional.get();
        User target = targetOptional.get();

        Swipe swipe = new Swipe();
        swipe.setSwiper(swiper);
        swipe.setTarget(target);
        swipe.setDecision(decision);
        swipeRepository.save(swipe);

        if ("like".equals(decision)) {
            Optional<Swipe> reverseSwipe = swipeRepository.findBySwiperIdAndTargetIdAndDecision(
                    targetId,
                    swiperId,
                    "like"
            );

            if (reverseSwipe.isPresent()) {
                Match match = new Match();
                match.setUser1(swiper);
                match.setUser2(target);
                match.setCreatedAt(LocalDateTime.now());
                matchRepository.save(match);
                return Optional.of(match);
            }
        }

        return Optional.empty();
    }

    private static class MatchResult {

        private final User user;
        private final int score;

        public MatchResult(User user, int score) {
            this.user = user;
            this.score = score;
        }

        public User getUser() {
            return user;
        }

        public int getScore() {
            return score;
        }
    }
}
