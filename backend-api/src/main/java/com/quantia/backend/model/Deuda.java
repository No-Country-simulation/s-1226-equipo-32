package com.quantia.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

/**
 * Entidad JPA que representa una deuda o compromiso financiero de un usuario.
 * <p>
 * Al registrar abonos, el sistema actualiza automáticamente el ratio de endeudamiento
 * del usuario asociado.
 *
 * @author Equipo 32 - Quantia
 */
@Entity
@Table(name = "deudas")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Deuda {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false, length = 100)
    private String userId;

    @Column(nullable = false, length = 50)
    private String tipo; // prestamo, tarjeta, otro

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal montoTotal;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal montoAbonado = BigDecimal.ZERO;

    @Column(name = "saldo_pendiente", precision = 15, scale = 2)
    private BigDecimal saldoPendiente;

    @Column(name = "moneda_origen", length = 10)
    private String monedaOrigen = "USD";

    @Column(name = "tasa_cambio", precision = 10, scale = 6)
    private BigDecimal tasaCambio = BigDecimal.ONE;
}