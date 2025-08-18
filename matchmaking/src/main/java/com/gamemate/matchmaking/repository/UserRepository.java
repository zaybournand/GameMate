package com.gamemate.matchmaking.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.gamemate.matchmaking.model.User;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
}
