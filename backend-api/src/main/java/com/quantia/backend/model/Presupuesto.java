package com.quantia.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

/**
 * Entidad JPA que representa un tope mensual de presupuesto por categoría y usuario.
 *
 * @author Equipo 32 - Quantia
 */
@Entity
@Table(name = "presupuestos")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Presupuesto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false, length = 100)
    private String userId;

    @Column(nullable = false, length = 50)
    private String categoria;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal montoLimite;

    @Column(name = "monto_gastado", precision = 15, scale = 2)
    private BigDecimal montoGastado = BigDecimal.ZERO;

    @Column(name = "saldo_disponible", precision = 15, scale = 2)
    private BigDecimal saldoDisponible;

    @Column(nullable = false, length = 10)
    private String moneda = "USD";

    @Column(name = "mes", nullable = false, length = 7)
    private String mes; // formato YYYY-MM
}