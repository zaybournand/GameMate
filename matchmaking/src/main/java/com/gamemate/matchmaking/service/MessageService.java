package com.gamemate.matchmaking.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.gamemate.matchmaking.model.Message;
import com.gamemate.matchmaking.repository.MessageRepository;

@Service
public class MessageService {

    @Autowired
    private MessageRepository messageRepository;

    public Message sendMessage(Message message) {
        // Here you could add logic to ensure the sender and match are valid
        return messageRepository.save(message);
    }

    public List<Message> getConversation(Long matchId) {
        return messageRepository.findByMatchIdOrderByTimestampAsc(matchId);
    }
}
