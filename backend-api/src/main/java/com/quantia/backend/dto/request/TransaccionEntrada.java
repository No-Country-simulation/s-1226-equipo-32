package com.quantia.backend.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * DTO de entrada que representa una transacción financiera enviada por el cliente.
 * <p>
 * Se utiliza en los endpoints de análisis financiero y clasificación rápida.
 * Incluye validaciones Jakarta para garantizar datos correctos antes de llegar al servicio.
 *
 * @author Equipo 32 - Quantia
 */
@Data
@AllArgsConstructor
@NoArgsConstructor
public class TransaccionEntrada {

    @NotBlank(message = "La descripción es obligatoria")
    private String descripcion;

    @NotNull(message = "El valor es obligatorio")
    @DecimalMin(value = "0.0", inclusive = false, message = "El valor debe ser mayor a cero")
    private BigDecimal valor;

    private LocalDate fecha;

    private String metodoPago;

    private String categoriaUsuario;

    private String monedaOrigen = "USD";

    @PositiveOrZero(message = "El monto origen no puede ser negativo")
    private BigDecimal montoOrigen;

    @PositiveOrZero(message = "La tasa de cambio no puede ser negativa")
    private BigDecimal tasaCambio = BigDecimal.ONE;
}