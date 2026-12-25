package com.quantia.backend.repository;

import com.quantia.backend.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repositorio de datos para la entidad {@link Usuario}.
 * <p>
 * Proporciona operaciones CRUD básicas sobre la tabla de usuarios.
 *
 * @author Equipo 32 - Quantia
 */
@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
}