package com.gamemate.matchmaking.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.gamemate.matchmaking.model.Match;

@Repository
public interface MatchRepository extends JpaRepository<Match, Long> {

    List<Match> findByUser1IdOrUser2Id(Long user1Id, Long user2Id);
}
