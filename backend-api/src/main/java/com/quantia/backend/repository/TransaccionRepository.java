package com.quantia.backend.repository;

import com.quantia.backend.model.Transaccion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repositorio de datos para la entidad {@link Transaccion}.
 *
 * @author Equipo 32 - Quantia
 */
@Repository
public interface TransaccionRepository extends JpaRepository<Transaccion, Long> {
}