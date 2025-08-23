package com.gamemate.matchmaking;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
@ComponentScan(basePackages = {"com.gamemate.matchmaking"})
public class GameMatchmakingApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(GameMatchmakingApiApplication.class, args);
    }
}
