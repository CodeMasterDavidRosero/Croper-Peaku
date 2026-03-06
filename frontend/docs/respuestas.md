# Respuestas teóricas y uso de IA

## Ejercicio 3 – Arquitectura de microservicios (e‑commerce agro)
- **Servicios**: catálogo (productos/variedades), inventario y trazabilidad por lote, carritos/pedidos, pagos, usuarios/autenticación/autorización, notificaciones (correo/SMS/WhatsApp), pricing/ofertas, logística (despachos y rutas), analítica/reportes y un BFF para web/móvil.
- **Comunicación**: API Gateway (rate‑limit, auth, request shaping). Sincrónico REST/GraphQL para queries de front. Asíncrono con cola/bus (RabbitMQ/Kafka) para eventos de pedido creado, pago confirmado, ajuste de stock, etc., evitando acoplamiento.
- **Datos**: base por servicio (Mongo/Postgres/Redis según caso). Publicar eventos de dominio para mantener proyecciones y caches denormalizados. Evitar joins cross‑service; usar IDs y consultas orquestadas en BFF.
- **Seguridad**: AuthN/AuthZ central con OAuth2/OIDC (Keycloak/Auth0), JWT firmados para llamadas externas, mTLS o mTLS + SPIFFE para llamadas internas, WAF y IDS frente al gateway, secret management (Vault/SM), rotación de llaves, políticas de CORS y CSP.
- **Resiliencia/ops**: Kubernetes con HPA, PodDisruptionBudgets, health checks y circuit breakers, observabilidad con OpenTelemetry (tracing), Prometheus/Grafana (métricas), Loki/ELK (logs), chaos testing para fallos de red/cola.

## Ejercicio 4 – Optimización de rendimiento web (móvil)
1. **División de código y lazy loading**: rutas y componentes pesados (p. ej. tablas) se cargan bajo demanda; precarga selectiva de la siguiente vista.  
2. **Optimización de assets**: imágenes responsivas (`srcset`/`<picture>`), webp/avif, fuentes con `display=swap`, `preconnect` a CDNs y HTTP caching agresivo (ETag/Cache‑Control).  
3. **Trabajo del main thread**: usar ChangeDetectionStrategy.OnPush y signals/observables para minimizar renders; evitar pipes pesados en plantillas; mover lógica costosa a Web Workers donde aplique.  
4. **Percepción de velocidad**: skeletons/shimmers y `mat-progress-bar` mientras carga; priorizar LCP con CSS crítico inline; diferir scripts no esenciales (`defer`/`async`).  
5. **Reducción de idas al backend**: cache y dedupe de requests, revalidación condicional, combinación de peticiones y paginación en tablas.

## Ejercicio 5 – Seguridad en APIs y cloud
- **OAuth2 vs JWT**: OAuth2 es el framework de delegación/autorización; JWT es un formato de token (auto‑contenidos, firmados). Se pueden usar juntos (access token OAuth en formato JWT).  
- **Protección fuerza bruta**: rate limiting y backoff exponencial en login, recaptcha tras varios fallos, bloqueo temporal por IP/usuario, alertas y auditoría.  
- **MongoDB segura**: TLS en tránsito, usuarios con roles mínimos, deshabilitar `allowDiskUse` para consultas no controladas, validar esquemas (p. ej. con Mongoose schemas), índices para evitar DoS por full scan, backups cifrados y rotación de credenciales.  
- **Despliegue microservicios**: redes segmentadas (namespaces/K8s NetworkPolicies), mTLS entre pods/sidecars (service mesh), imágenes firmadas y escaneadas (Trivy/Grype), secretos en Vault/Secrets Manager, CI/CD con firmas (Sigstore), observabilidad y alertas por comportamiento anómalo.

## Uso de IA en la prueba
- **Herramienta**: ChatGPT (Codex CLI).  
- **Prompts clave**: generación de comandos de scaffolding Angular/Tailwind y ajustes de estructura; ayuda para recordar API de Angular Material/HttpClient; redacción de la arquitectura y recomendaciones de seguridad/rendimiento.  
- **Validación**: revisión manual del código generado, adaptación a la estructura del proyecto, ejecución de `ng s` para comprobar compilación y corrección de errores (p. ej. orden de `@use` en Sass), y ajustes de endpoints/estado tras pruebas.
