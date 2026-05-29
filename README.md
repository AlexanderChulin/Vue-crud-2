# CRUD-2

Aplicacion CRUD desarrollada con Vue 3, Vite y TypeScript. El proyecto usa `json-server` como API REST local y `db.json` como base de datos de prueba.

La aplicacion permite trabajar con registros desde una interfaz web: listar, crear, ver detalle, editar y eliminar posts. Tambien incluye un componente CRUD simple para crear elementos con nombre aleatorio y cambiar su color.

## Tecnologias

- Vue 3
- TypeScript
- Vite
- Vue Router
- Axios
- JSON Server
- Docker y Docker Compose

## Requisitos

- Node.js 20 o superior
- npm
- Docker y Docker Compose, opcional

## Instalacion

Instala las dependencias del proyecto:

```bash
npm install
```

## Ejecucion Local

Para iniciar la API mock:

```bash
npm run dev:api
```

En otra terminal, inicia la aplicacion Vue:

```bash
npm run dev
```

Luego abre la aplicacion en:

```text
http://localhost:5173
```

La API queda disponible en:

```text
http://localhost:3001
```

## Ejecucion con Docker

Tambien puedes levantar el proyecto completo con Docker Compose:

```bash
docker compose up --build
```

Esto inicia la aplicacion web en el puerto `5173` y la API local en el puerto `3001`.

Para detener los servicios:

```bash
docker compose down
```

## Scripts Disponibles

```bash
npm run dev
```

Inicia el servidor de desarrollo de Vite.

```bash
npm run dev:api
```

Inicia `json-server` usando el archivo `db.json`.

```bash
npm run dev:docker
```

Inicia Vite y JSON Server al mismo tiempo.

```bash
npm run build
```

Valida TypeScript y genera la version de produccion.

```bash
npm run preview
```

Sirve localmente la version generada por el build.

## Funcionalidades

- Listado de posts
- Creacion de nuevos posts
- Vista de detalle de un post
- Edicion de posts existentes
- Eliminacion de posts con confirmacion
- CRUD adicional de elementos con color `red` o `green`
- Consumo de API REST local
- Manejo de estados de carga y mensajes de error

## Rutas de la Aplicacion

| Ruta | Descripcion |
| --- | --- |
| `/` | Pantalla principal |
| `/posts` | Listado de posts |
| `/posts/add` | Formulario para crear un post |
| `/posts/:id` | Detalle de un post |
| `/posts/edit/:id` | Formulario para editar un post |

## Endpoints Principales

JSON Server genera endpoints REST a partir de las colecciones definidas en `db.json`.

### Posts

| Metodo | Endpoint | Descripcion |
| --- | --- | --- |
| `GET` | `/posts` | Obtiene todos los posts |
| `GET` | `/posts/:id` | Obtiene un post por ID |
| `POST` | `/posts` | Crea un nuevo post |
| `PUT` | `/posts/:id` | Actualiza un post |
| `DELETE` | `/posts/:id` | Elimina un post |

### Cruds

| Metodo | Endpoint | Descripcion |
| --- | --- | --- |
| `GET` | `/cruds` | Obtiene todos los registros |
| `POST` | `/cruds` | Crea un registro |
| `PUT` | `/cruds/:id` | Actualiza un registro |
| `DELETE` | `/cruds/:id` | Elimina un registro |

## Modelo de Datos

Ejemplo de estructura para `db.json`:

```json
{
  "posts": [
    {
      "id": 1,
      "title": "Primer post",
      "description": "Descripcion del primer post"
    }
  ],
  "cruds": [
    {
      "id": 1,
      "name": "Mirox",
      "color": "green"
    }
  ]
}
```

## Estructura del Proyecto

```text
src/
  components/
    CrudComponent.vue
    PostRow.vue
  router/
    index.ts
  views/
    HomeView.vue
    PostsView.vue
    PostsAddView.vue
    PostsDetailView.vue
    PostsEditView.vue
  App.vue
  main.ts
db.json
Dockerfile
docker-compose.yml
vite.config.ts
```

## Notas

- `db.json` funciona como base de datos local para JSON Server.
- La aplicacion espera que la API este disponible en `http://localhost:3001`.
- Antes de generar una version final, se recomienda ejecutar `npm run build`.
