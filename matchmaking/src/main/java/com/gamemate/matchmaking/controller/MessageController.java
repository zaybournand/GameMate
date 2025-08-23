package com.gamemate.matchmaking.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.gamemate.matchmaking.model.Message;
import com.gamemate.matchmaking.service.MessageService;

@RestController
@RequestMapping("/api/v1/messages")
public class MessageController {

    @Autowired
    private MessageService messageService;

    @PostMapping
    public ResponseEntity<Message> sendMessage(@RequestBody Message message) {
        Message newMessage = messageService.sendMessage(message);
        return ResponseEntity.ok(newMessage);
    }

    @GetMapping("/{matchId}")
    public ResponseEntity<List<Message>> getConversation(@PathVariable Long matchId) {
        List<Message> conversation = messageService.getConversation(matchId);
        return ResponseEntity.ok(conversation);
    }
}
