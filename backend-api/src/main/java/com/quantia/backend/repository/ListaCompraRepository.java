package com.quantia.backend.repository;

import com.quantia.backend.model.ListaCompra;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repositorio de datos para la entidad {@link ListaCompra}.
 *
 * @author Equipo 32 - Quantia
 */
@Repository
public interface ListaCompraRepository extends JpaRepository<ListaCompra, Long> {
}