package com.quantia.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Clase principal de la aplicación backend de Quantia.
 * <p>
 * Es el punto de entrada del microservicio Spring Boot 3.
 * Al ejecutarse, inicia el contexto de Spring, expone la API REST en el puerto 8080
 * y habilita la documentación automática mediante Swagger/OpenAPI en /swagger-ui.html.
 *
 * @author Equipo 32 - Quantia
 * @version 1.0.0
 */
@SpringBootApplication
public class BackendApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(BackendApiApplication.class, args);
    }
}