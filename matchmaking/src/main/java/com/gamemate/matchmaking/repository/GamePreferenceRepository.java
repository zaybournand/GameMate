package com.gamemate.matchmaking.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.gamemate.matchmaking.model.GamePreference;

@Repository
public interface GamePreferenceRepository extends JpaRepository<GamePreference, Long> {

    List<GamePreference> findByUserId(Long userId);
}
