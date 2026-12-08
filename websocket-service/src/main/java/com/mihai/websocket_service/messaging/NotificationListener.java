package com.mihai.websocket_service.messaging;

import com.mihai.websocket_service.config.RabbitConfig;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class NotificationListener {

    private final SimpMessagingTemplate messagingTemplate;

    @RabbitListener(queues = RabbitConfig.NOTIFICATIONS_QUEUE)
    public void onAlert(OverconsumptionAlert alert) {
        log.info("Pushing overconsumption alert to user {}: {}", alert.userId(), alert);
        messagingTemplate.convertAndSendToUser(
                alert.userId().toString(), "/queue/notifications", alert);
    }
}