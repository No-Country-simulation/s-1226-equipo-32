package com.quantia.backend.repository;

import com.quantia.backend.model.Deuda;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repositorio de datos para la entidad {@link Deuda}.
 *
 * @author Equipo 32 - Quantia
 */
@Repository
public interface DeudaRepository extends JpaRepository<Deuda, Long> {
}