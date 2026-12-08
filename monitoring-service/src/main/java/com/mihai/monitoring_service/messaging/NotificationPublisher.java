package com.mihai.monitoring_service.messaging;

import com.mihai.monitoring_service.config.RabbitConfig;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class NotificationPublisher {
    private final RabbitTemplate rabbitTemplate;

    public void overconsumption(OverconsumptionAlert alert){
        rabbitTemplate.convertAndSend(RabbitConfig.NOTIFICATIONS_EXCHANGE, "notification.overconsumtion", alert);
        log.warn("OVERCONSUMPTION published: {}", alert);
    }
}
