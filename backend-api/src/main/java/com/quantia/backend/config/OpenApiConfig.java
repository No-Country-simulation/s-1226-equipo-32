package com.quantia.backend.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Configuración de OpenAPI (Swagger) para documentar los endpoints de la API.
 * <p>
 * Genera la documentación interactiva disponible en:
 * <ul>
 *     <li>{@code /swagger-ui.html} – interfaz visual</li>
 *     <li>{@code /v3/api-docs} – especificación JSON bruta</li>
 * </ul>
 *
 * @author Equipo 32 - Quantia
 */
@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI quantiaOpenAPI() {
        return new OpenAPI()
                .addServersItem(new Server().url("/api/v1").description("Servidor local de desarrollo"))
                .info(new Info()
                        .title("Quantia API")
                        .version("v1")
                        .description("""
                                API REST del backend de Quantia – Asistente Inteligente de Salud Financiera.
                                
                                Endpoints principales:
                                - GET /api/v1/health – salud del servicio
                                - POST /api/v1/analisis-financiero – diagnóstico financiero completo
                                - POST /api/v1/transacciones/clasificar – clasificación de transacciones
                                """));
    }
}