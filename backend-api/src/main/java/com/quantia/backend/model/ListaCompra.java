package com.quantia.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

/**
 * Entidad JPA que representa una lista de compras (supermercado) de un usuario.
 * <p>
 * Permite consolidar ítems planificados y verificar el saldo disponible del presupuesto
 * antes de confirmar la compra.
 *
 * @author Equipo 32 - Quantia
 */
@Entity
@Table(name = "listas_compras")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class ListaCompra {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false, length = 100)
    private String userId;

    @Column(nullable = false, length = 150)
    private String nombreLista;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal presupuestoAsignado;

    @Column(name = "total_estimado", precision = 15, scale = 2)
    private BigDecimal totalEstimado = BigDecimal.ZERO;

    @Column(name = "puede_confirmar")
    private Boolean puedeConfirmar = false;
}