package com.mihai.monitoring_service.messaging;

import java.util.UUID;

public record OverconsumptionAlert(
        String type,
        UUID userId,
        UUID deviceId,
        String deviceName,
        String hourStart,
        double totalKwh,
        double maxConsumption
) {
    public static final String TYPE = "OVERCONSUMPTION";
}