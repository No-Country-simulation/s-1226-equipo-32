package com.quantia.backend.controller;

import com.quantia.backend.dto.response.HealthResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;

/**
 * Controlador de salud del servicio.
 * <p>
 * Expone el endpoint {@code GET /api/v1/health} utilizado para verificar que el backend
 * está levantado y respondiendo. Es el primer endpoint que consumen el frontend y otros
 * servicios para validar conectividad antes de enviar peticiones de negocio.
 *
 * @author Equipo 32 - Quantia
 */
@RestController
@RequestMapping("/api/v1")
public class HealthController {

    /**
     * Verifica disponibilidad del backend.
     *
     * @return respuesta JSON con estado "UP", timestamp y nombre del servicio.
     */
    @GetMapping("/health")
    public ResponseEntity<HealthResponse> health() {
        HealthResponse response = new HealthResponse(
                "UP",
                LocalDateTime.now(),
                "quantia-backend-api"
        );
        return ResponseEntity.ok(response);
    }
}