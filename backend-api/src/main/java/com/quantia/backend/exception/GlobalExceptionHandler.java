package com.quantia.backend.exception;

import com.quantia.backend.dto.response.ErrorResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Manejador global de excepciones para la API REST.
 * <p>
 * Intercepta errores de validación ({@link MethodArgumentNotValidException}) y excepciones
 * generales, devolviendo siempre una respuesta JSON estandarizada mediante
 * {@link ErrorResponse}.
 * <p>
 * Códigos HTTP manejados:
 * <ul>
 *     <li>{@code 400 Bad Request} – datos de entrada inválidos o faltantes.</li>
 *     <li>{@code 404 Not Found} – recurso no encontrado.</li>
 *     <li>{@code 503 Service Unavailable} – servicio externo (ML/OCI) no disponible.</li>
 * </ul>
 *
 * @author Equipo 32 - Quantia
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    /**
     * Maneja errores de validación de DTOs (@Valid).
     * Devuelve 400 con el listado de campos inválidos.
     */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidationExceptions(MethodArgumentNotValidException ex) {
        List<ErrorResponse.ErrorDetail> details = ex.getBindingResult()
                .getFieldErrors()
                .stream()
                .map(fieldError -> new ErrorResponse.ErrorDetail(
                        fieldError.getField(),
                        fieldError.getDefaultMessage()))
                .collect(Collectors.toList());

        ErrorResponse error = new ErrorResponse(
                LocalDateTime.now(),
                HttpStatus.BAD_REQUEST.value(),
                "Bad Request",
                "Errores de validación en los datos de entrada",
                null,
                details
        );
        return ResponseEntity.badRequest().body(error);
    }

    /**
     * Maneja excepciones generales no controladas.
     * Devuelve 500 con un mensaje genérico.
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGeneralException(Exception ex) {
        ErrorResponse error = new ErrorResponse(
                LocalDateTime.now(),
                HttpStatus.INTERNAL_SERVER_ERROR.value(),
                "Internal Server Error",
                ex.getMessage(),
                null,
                null
        );
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
    }
}