package com.quantia.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

/**
 * DTO estandarizado de errores devuelto por {@link com.quantia.backend.exception.GlobalExceptionHandler}.
 * <p>
 * Estructura JSON consistente para todos los códigos de error HTTP (400, 404, 503, etc.).
 *
 * @author Equipo 32 - Quantia
 */
@Data
@AllArgsConstructor
@NoArgsConstructor
public class ErrorResponse {

    private LocalDateTime timestamp;
    private int status;
    private String error;
    private String message;
    private String path;
    private List<ErrorDetail> details;
}

/**
 * Detalle individual de un campo con error de validación.
 *
 * @author Equipo 32 - Quantia
 */
@Data
@AllArgsConstructor
@NoArgsConstructor
class ErrorDetail {

    private String campo;
    private String mensaje;
}