package com.gamemate.matchmaking.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.gamemate.matchmaking.model.Swipe;

@Repository
public interface SwipeRepository extends JpaRepository<Swipe, Long> {

    Optional<Swipe> findBySwiperIdAndTargetIdAndDecision(Long swiperId, Long targetId, String decision);
}
