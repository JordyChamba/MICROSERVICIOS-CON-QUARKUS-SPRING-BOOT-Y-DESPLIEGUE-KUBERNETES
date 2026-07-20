# Books App - Arquitectura de Microservicios

## 1. Integrantes

| Nombre                         | Cedula     |
|--------------------------------|------------|
| Jordy Pedro Chamba Carrión     | 1725322281 |
| Rensso Nicolay Parra Vasquez   | 1726583246 |
| Kevin Anthony Andrade Cárdenas | 0402068555 |


## 2. Arquitectura

### Arquitectura Logica

```
                     ┌──────────────┐
                     │   app-web    │
                     │  React 19    │
                     │  Vite 8      │
                     │  :5173       │
                     └──────┬───────┘
                            │
                     ┌──────▼───────┐
                     │   Traefik    │
                     │   API GW     │
                     │   :80        │
                     └──────┬───────┘
                            │
               ┌────────────┼────────────┐
               │            │            │
      ┌────────▼──────┐ ┌──▼────────┐ ┌▼──────────────┐
      │ app-authors   │ │ app-books │ │ app-customers │
      │ Quarkus 3.37  │ │ Quarkus   │ │ Spring Boot   │
      │ :8070         │ │ 3.37:8080 │ │ 4.1.0:8090    │
      └───────┬───────┘ └─────┬─────┘ └───────┬───────┘
              │               │               │
              │    ┌──────────▼──────┐        │
              └───►│  PostgreSQL 17  │◄───────┘
                   │    :5432        │
                   └─────────────────┘
                          ▲
               ┌──────────┴──────────┐
               │      Consul 1.15    │
               │  Service Discovery  │
               │       :8500         │
               └─────────────────────┘
```

### Arquitectura Kubernetes

```
┌─────────────────────────────────────────────────────────────────────┐
│  Namespace: books-app                                               │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │  Pod: app-web (1 replica)                                   │   │
│  │  ┌──────────┐    ┌──────────┐                               │   │
│  │  │  Nginx   │───►│  React   │                               │   │
│  │  │  :80     │    │  Build   │                               │   │
│  │  └──────────┘    └──────────┘                               │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                          │ Service: app-web (:80)                   │
│                          ▼                                          │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │  Pod: traefik (1 replica)                                   │   │
│  │  ┌──────────────────────────────────────────────────────┐   │   │
│  │  │  Traefik 3.x ── Consul Catalog Provider              │   │   │
│  │  │  :80 (HTTP) / :8080 (Dashboard)                      │   │   │
│  │  └──────────────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────────┘   │
│          │ Service: traefik (LoadBalancer)                          │
│          ▼                                                          │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                                                             │   │
│  │  ┌─────────────────┐  ┌─────────────────┐  ┌────────────┐  │   │
│  │  │ Pod:             │  │ Pod:             │  │ Pod:        │  │   │
│  │  │ app-authors      │  │ app-books        │  │ app-        │  │   │
│  │  │ (2 replicas)     │  │ (2 replicas)     │  │ customers   │  │   │
│  │  │                  │  │                  │  │ (2 replicas)│  │   │
│  │  │ ┌──────────────┐│  │ ┌──────────────┐│  │             │  │   │
│  │  │ │ Quarkus      ││  │ │ Quarkus      ││  │ ┌─────────┐ │  │   │
│  │  │ │ :8080 (K8s)  ││  │ │ :8080 (K8s)  ││  │ │ Spring  │ │  │   │
│  │  │ │              ││  │ │              ││  │ │ Boot    │ │  │   │
│  │  │ │ /q/health/*  ││  │ │ /q/health/*  ││  │ │ :8080   │ │  │   │
│  │  │ └──────────────┘│  │ └──────────────┘│  │ │ /act/*  │ │  │   │
│  │  └─────────────────┘  └─────────────────┘  │ └─────────┘ │  │   │
│  │          │                     │            └──────────────┘  │   │
│  │          │ Service              │ Service           │ Service  │   │
│  │          │ :8080                │ :8080             │ :8080   │   │
│  │          ▼                     ▼                   ▼         │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │  Pod: postgres (1 replica)                              │ │   │
│  │  │  ┌─────────────────────────────────────────────────┐    │ │   │
│  │  │  │  PostgreSQL 17 ── PVC (1Gi)                      │    │ │   │
│  │  │  │  :5432                                           │    │ │   │
│  │  │  │  DBs: books_db_authors, books_db_books,          │    │ │   │
│  │  │  │        books_db_customers                        │    │ │   │
│  │  │  └─────────────────────────────────────────────────┘    │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  │          │ Service: postgres (:5432)                          │   │
│  │                                                             │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │  Pod: consul (1 replica)                               │ │   │
│  │  │  ┌─────────────────────────────────────────────────┐    │ │   │
│  │  │  │  Consul 1.15 (dev mode)                         │    │ │   │
│  │  │  │  :8500                                           │    │ │   │
│  │  │  └─────────────────────────────────────────────────┘    │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  │          │ Service: consul (:8500)                            │   │
│  │                                                             │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │  Pod: prometheus (1 replica)                           │ │   │
│  │  │  ┌─────────────────────────────────────────────────┐    │ │   │
│  │  │  │  Prometheus ── NodePort :30090                   │    │ │   │
│  │  │  │  Scrape: app-authors:8080, app-books:8080,       │    │ │   │
│  │  │  │          app-customers:8080                       │    │ │   │
│  │  │  └─────────────────────────────────────────────────┘    │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  OpenShift Routes:                                                  │
│  - app-web-route ──► Service: app-web (:80)                        │
│  - traefik-route ──► Service: traefik (:80)                        │
└─────────────────────────────────────────────────────────────────────┘
```

### Comunicacion

- **app-books -> app-authors**: REST sincrono via MicroProfile REST Client + Stork (Consul service discovery)
- **Circuit Breaker**: SmallRye Fault Tolerance en app-books para llamadas a app-authors
- **Service Discovery**: Quarkus services se registran programaticamente en Consul; Spring Boot via spring-cloud-consul
- **API Gateway**: Traefik con provider Consul Catalog, routing por PathPrefix con strip-prefix
- **Kubernetes**: Deployments con 2 replicas (apps) / 1 replica (infra), Services ClusterIP, Probes Liveness/Readiness

## 3. Endpoints

### app-authors (Quarkus - :8070)

| Metodo | Ruta | Descripcion | Codigo |
|--------|------|-------------|--------|
| GET | /authors | Listar todos | 200 |
| GET | /authors/{id} | Buscar por id | 200 / 404 |
| GET | /authors/find/{isbn} | Autores por ISBN | 200 |
| POST | /authors | Crear | 201 |
| PUT | /authors/{id} | Actualizar | 200 / 404 |
| DELETE | /authors/{id} | Eliminar | 204 / 404 |

### app-books (Quarkus - :8080)

| Metodo | Ruta | Descripcion | Codigo |
|--------|------|-------------|--------|
| GET | /books | Listar todos con autores + inventario | 200 |
| GET | /books/{isbn} | Buscar por ISBN | 200 / 404 |
| POST | /books | Crear | 201 |
| PUT | /books/{isbn} | Actualizar | 200 / 404 |
| DELETE | /books/{isbn} | Eliminar | 204 / 404 |

### app-customers (Spring Boot - :8090)

| Metodo | Ruta | Descripcion | Codigo |
|--------|------|-------------|--------|
| GET | /customers | Listar todos | 200 |
| GET | /customers?email= | Filtrar por email | 200 |
| GET | /customers/{id} | Buscar por id | 200 / 404 |
| POST | /customers | Crear | 201 / 400 |
| PUT | /customers/{id} | Actualizar | 200 / 404 |
| DELETE | /customers/{id} | Eliminar | 204 / 404 |

## 4. Health Checks

| Servicio | Framework | Liveness | Readiness | Verifica |
|----------|-----------|----------|-----------|----------|
| app-authors | MicroProfile Health | /q/health/live | /q/health/ready | Conexión PostgreSQL |
| app-books | MicroProfile Health | /q/health/live | /q/health/ready | Conexión PostgreSQL + Consul + disponibilidad app-authors |
| app-customers | Spring Boot Actuator | /actuator/health/liveness | /actuator/health/readiness | Conexión PostgreSQL |

## 5. Instrucciones de Ejecucion

### Local (Docker Compose)

```bash
cd deployment/docker-compose
docker-compose up --build
```

Los servicios estaran disponibles en:
- Frontend: http://localhost:5173
- Traefik Dashboard: http://localhost:8888
- Consul: http://localhost:8500
- app-authors: http://localhost/app-authors/authors
- app-books: http://localhost/app-books/books
- app-customers: http://localhost/app-customers/customers
- Prometheus: http://localhost:9090

### Minikube

```bash
# Iniciar minikube
minikube start

# Aplicar manifiestos
kubectl apply -f deployment/k8s/namespace.yml
kubectl apply -f deployment/k8s/books-config.yml
kubectl apply -f deployment/k8s/books-secret.yml
kubectl apply -f deployment/k8s/postgresql-deployment.yml
kubectl apply -f deployment/k8s/consul-deployment.yml
kubectl apply -f deployment/k8s/traefik-deployment.yml
kubectl apply -f deployment/k8s/app-authors-deployment.yml
kubectl apply -f deployment/k8s/app-books-deployment.yml
kubectl apply -f deployment/k8s/app-customers-deployment.yml
kubectl apply -f deployment/k8s/app-web-deployment.yml
kubectl apply -f deployment/telemetria/prometheus-config.yml
kubectl apply -f deployment/telemetria/prometheus-deployment.yml

# Verificar pods
kubectl get pods -n books-app

# Verificar servicios
kubectl get svc -n books-app

# Acceder a Traefik
minikube service traefik -n books-app
```

### OpenShift Developer Sandbox

```bash
# Aplicar manifiestos
oc apply -f deployment/k8s/namespace.yml
oc apply -f deployment/k8s/books-config.yml
oc apply -f deployment/k8s/books-secret.yml
oc apply -f deployment/k8s/postgresql-deployment.yml
oc apply -f deployment/k8s/consul-deployment.yml
oc apply -f deployment/k8s/traefik-deployment.yml
oc apply -f deployment/k8s/app-authors-deployment.yml
oc apply -f deployment/k8s/app-books-deployment.yml
oc apply -f deployment/k8s/app-customers-deployment.yml
oc apply -f deployment/k8s/app-web-deployment.yml
oc apply -f deployment/telemetria/prometheus-config.yml
oc apply -f deployment/telemetria/prometheus-deployment.yml

# Crear rutas
oc apply -f deployment/k8s/route.yml
```

## 6. Verificacion (curl)

### app-authors
```bash
curl http://localhost:8070/authors
curl http://localhost:8070/authors/1
curl http://localhost:8070/authors/find/978-0134685991
curl -X POST http://localhost:8070/authors -H 'Content-Type: application/json' -d '{"name":"Nuevo Autor"}'
curl -X PUT http://localhost:8070/authors/1 -H 'Content-Type: application/json' -d '{"name":"Autor Actualizado"}'
curl -X DELETE http://localhost:8070/authors/4
```

### app-books
```bash
curl http://localhost:8080/books
curl http://localhost:8080/books/978-0134685991
curl -X POST http://localhost:8080/books -H 'Content-Type: application/json' -d '{"isbn":"978-1234567890","title":"Nuevo Libro","price":29.99}'
curl -X PUT http://localhost:8080/books/978-0134685991 -H 'Content-Type: application/json' -d '{"title":"Effective Java Updated","price":49.99}'
curl -X DELETE http://localhost:8080/books/978-0596009205
```

### app-customers
```bash
curl http://localhost:8090/customers
curl http://localhost:8090/customers/1
curl http://localhost:8090/customers?email=ana.gomez@example.com
curl -X POST http://localhost:8090/customers -H 'Content-Type: application/json' -d '{"firstName":"Nuevo","lastName":"Cliente","email":"nuevo@test.com","phone":"0999999999","address":"Direccion 123"}'
curl -X PUT http://localhost:8090/customers/1 -H 'Content-Type: application/json' -d '{"firstName":"Ana","lastName":"Gomez Updated","email":"ana@test.com","phone":"0999999999","address":"Nueva Direccion"}'
curl -X DELETE http://localhost:8090/customers/4
```

### Health Checks
```bash
# app-authors
curl http://localhost:8070/q/health/live
curl http://localhost:8070/q/health/ready

# app-books
curl http://localhost:8080/q/health/live
curl http://localhost:8080/q/health/ready

# app-customers
curl http://localhost:8090/actuator/health
curl http://localhost:8090/actuator/health/liveness
curl http://localhost:8090/actuator/health/readiness
```

## 7. Circuit Breaker

El circuit breaker esta implementado en `app-books` para las llamadas a `app-authors`:

- **Ubicacion**: `app-books/src/main/java/com/distribuida/books/clients/AuthorRestClient.java`
- **Anotaciones**: `@CircuitBreaker(requestVolumeThreshold = 3, failureRatio = 0.5, delay = 5000)`, `@Retry(maxRetries = 2, delay = 1000)`, `@Fallback(fallbackMethod = "findByBookFallback")`
- **Comportamiento**: Si 3 o mas de las ultimas 5 llamadas fallan, el circuito se abre por 5 segundos. Durante ese tiempo, las llamadas van directamente al fallback method que retorna "no-disponible".

### Como probar:
1. Levantar todos los servicios
2. Verificar que `GET /books` retorna autores correctamente
3. Detener app-authors
4. Verificar que `GET /books` retorna "no-disponible" para los autores (fallback)
5. Verificar health check: `curl http://localhost:8080/q/health/ready` (debe mostrar authors-api DOWN)
6. Reiniciar app-authors y verificar recuperacion automatica despues de 5 segundos

## 8. Metricas

### Acceso a Prometheus

- **Local (Docker Compose)**: http://localhost:9090
- **Kubernetes**: http://<minikube-ip>:30090

### Scrape Targets

| Job | Target | Metrics Path |
|-----|--------|-------------|
| authors-app | app-authors:8080 | /q/metrics |
| books-app | app-books:8080 | /q/metrics |
| customers-app | app-customers:8080 | /actuator/prometheus |

### Consultas de ejemplo en Prometheus

```
# Requests totales por servicio
http_server_requests_seconds_count

# Tiempo de respuesta promedio
http_server_requests_seconds_sum / http_server_requests_seconds_count

# JVM memory usage
jvm_memory_used_bytes{area="heap"}

# Circuit breaker status
mp_fault_tolerance_opened_total
```

## 9. Decisiones de Diseno

- **Estado global**: Zustand por su simplicidad y ligereza vs Redux Toolkit
- **Estilos**: Tailwind CSS por utilidad y rapidez de desarrollo
- **Routing**: React Router DOM v7+ con rutas declarativas
- **HTTP Client**: Axios con interceptores para manejo centralizado de errores
- **Separacion**: services/ para API calls, store/ para estado, components/ para UI reusable, pages/ para vistas, types/ para interfaces
- **CORS**: Configurado en todos los backends para permitir origen del frontend (localhost:5173) y dominio OpenShift
- **Service Discovery**: Quarkus usa Vert.x ConsulClient programatico; Spring Boot usa spring-cloud-consul-discovery
- **Base de datos**: Cada microservicio tiene su propia base de datos en Docker Compose; en K8s comparten una instancia PostgreSQL con databases separadas

## 10. Capturas de Pantalla

> **NOTA**: Agregar las siguientes capturas antes de la entrega final.

### 10.1 Dashboard de Consul
- Abrir http://localhost:8500 (o http://<minikube-ip>:8500 en K8s)
- Capturar la vista de Services mostrando los 3 microservicios registrados (app-authors, app-books, app-customers)
- Guardar como `screenshots/consul-dashboard.png`

### 10.2 Pagina Principal de la App Web
- Abrir http://localhost:5173
- Capturar el dashboard/Home mostrando las cards de Authors, Books y Customers con datos
- Guardar como `screenshots/app-web-home.png`

### 10.3 CRUD de Autores
- Navegar a http://localhost:5173/authors
- Capturar la tabla de autores con datos visibles
- Guardar como `screenshots/app-web-authors.png`

### 10.4 CRUD de Libros
- Navegar a http://localhost:5173/books
- Capturar la tabla de libros con autores e inventario visibles
- Guardar como `screenshots/app-web-books.png`

### 10.5 CRUD de Clientes
- Navegar a http://localhost:5173/customers
- Capturar la tabla de clientes con datos
- Guardar como `screenshots/app-web-customers.png`

### 10.6 Traefik Dashboard
- Abrir http://localhost:8888
- Capturar el dashboard de Traefik mostrando los routers y servicios
- Guardar como `screenshots/traefik-dashboard.png`

### 10.7 Prometheus Targets
- Abrir http://localhost:9090/targets
- Capturar los 3 targets (authors-app, books-app, customers-app) como UP
- Guardar como `screenshots/prometheus-targets.png`

### 10.8 Health Checks (curl)
```bash
# Ejecutar y capturar salida:
curl http://localhost:8070/q/health/live
curl http://localhost:8070/q/health/ready
curl http://localhost:8080/q/health/live
curl http://localhost:8080/q/health/ready
curl http://localhost:8090/actuator/health
```
- Guardar como `screenshots/health-checks.png`

### 10.9 Circuito Breaker (Fallback)
1. Detener app-authors
2. Ejecutar `curl http://localhost:8080/books`
3. Capturar la respuesta mostrando "no-disponible" en los autores
4. Ejecutar `curl http://localhost:8080/q/health/ready`
5. Capturar la respuesta mostrando authors-api DOWN
6. Guardar como `screenshots/circuit-breaker-fallback.png`
