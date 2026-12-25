package com.quantia.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * DTO de respuesta del endpoint de salud (/health).
 *
 * @author Equipo 32 - Quantia
 */
@Data
@AllArgsConstructor
@NoArgsConstructor
public class HealthResponse {

    private String status;
    private LocalDateTime timestamp;
    private String service;
}