package com.quantia.backend.repository;

import com.quantia.backend.model.Presupuesto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repositorio de datos para la entidad {@link Presupuesto}.
 *
 * @author Equipo 32 - Quantia
 */
@Repository
public interface PresupuestoRepository extends JpaRepository<Presupuesto, Long> {
}