package com.quantia.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Entidad JPA que representa una transacción financiera (gasto o ingreso) de un usuario.
 * <p>
 * Incluye soporte multimoneda nativo: cada movimiento almacena su moneda original,
 * monto en moneda original y tasa de cambio vigente, permitiendo normalizar totales
 * sin conversiones manuales en el frontend.
 *
 * @author Equipo 32 - Quantia
 */
@Entity
@Table(name = "transacciones")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Transaccion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false, length = 100)
    private String userId;

    @Column(nullable = false)
    private String descripcion;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal valor;

    @Column(name = "fecha_transaccion")
    private LocalDate fecha;

    @Column(name = "metodo_pago", length = 50)
    private String metodoPago;

    @Column(name = "categoria", length = 50)
    private String categoria;

    @Column(name = "origen_categoria", length = 20)
    private String origenCategoria = "ml";

    @Column(name = "moneda_origen", length = 10)
    private String monedaOrigen = "USD";

    @Column(name = "monto_origen", precision = 15, scale = 2)
    private BigDecimal montoOrigen;

    @Column(name = "tasa_cambio", precision = 10, scale = 6)
    private BigDecimal tasaCambio = BigDecimal.ONE;

    @Column(name = "fecha_creacion", nullable = false, updatable = false)
    private LocalDateTime fechaCreacion = java.time.LocalDateTime.now();
}