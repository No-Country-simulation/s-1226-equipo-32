package com.quantia.backend.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

/**
 * DTO de entrada del endpoint principal de diagnóstico financiero
 * {@code POST /api/v1/analisis-financiero}.
 * <p>
 * Agrupa el contexto del usuario (ingresos, endeudamiento, ahorro) y el listado de
 * transacciones a clasificar y analizar.
 *
 * @author Equipo 32 - Quantia
 */
@Data
@AllArgsConstructor
@NoArgsConstructor
public class AnalisisFinancieroRequest {

    private String userId;

    @NotNull(message = "El ingreso mensual es obligatorio")
    @DecimalMin(value = "0.0", inclusive = false, message = "El ingreso mensual debe ser mayor a cero")
    private BigDecimal ingresoMensual;

    @NotNull(message = "El nivel de endeudamiento es obligatorio")
    @PositiveOrZero(message = "El nivel de endeudamiento no puede ser negativo")
    @DecimalMin(value = "0", message = "El nivel de endeudamiento debe ser entre 0 y 100")
    private BigDecimal nivelEndeudamiento;

    @NotBlank(message = "La frecuencia de ahorro es obligatoria")
    private String frecuenciaAhorro;

    private String moneda = "USD";

    @PositiveOrZero(message = "La tasa de cambio no puede ser negativa")
    private BigDecimal tasaCambio = BigDecimal.ONE;

    @NotNull(message = "La lista de transacciones no puede estar vacía")
    @Size(min = 1, message = "Debe enviarse al menos una transacción")
    private List<TransaccionEntrada> transacciones;
}