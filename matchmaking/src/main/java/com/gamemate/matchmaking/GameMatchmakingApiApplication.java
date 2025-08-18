package com.gamemate.matchmaking;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan; // <-- Add this import

@SpringBootApplication
@EntityScan("com.gamemate.matchmaking.model") // <-- Add this annotation
public class GameMatchmakingApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(GameMatchmakingApiApplication.class, args);
    }
}
