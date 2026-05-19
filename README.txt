Este proyecto sirve para practicar el consumo de APIs públicas con TypeScript.

Aquí puedes experimentar con peticiones HTTP, manejo de respuestas, tipado de datos y patrones habituales al integrar servicios externos en una aplicación.

# Cómo funciona `fetchUsers` en `index.ts`

Este documento describe cómo está armada la función `fetchUsers` para consumir la API pública de [JSONPlaceholder](https://jsonplaceholder.typicode.com/) y mostrar usuarios en consola.

## Vista general del flujo

```
fetchUsers()  →  fetch(url)  →  validar response.ok  →  response.json()  →  recorrer y mostrar usuarios
```

La función es **asíncrona**: no bloquea el hilo mientras espera la respuesta de la red. Usa `async`/`await` para leer el código en orden, como si fuera síncrono.

## 1. El tipo `User` (contrato de datos)

Antes de la función se define una interfaz que describe la forma de cada usuario que esperamos recibir:

```typescript
interface User {
    id: number;
    name: string;
    usarname: string;  // en la API real el campo se llama "username"
    email: string;
}
```

TypeScript usa esta interfaz para tipar el array después de parsear el JSON (`User[]`). Así el editor y el compilador saben qué propiedades existen en cada objeto.

> La API devuelve `username`, no `usarname`. El tipado sigue siendo útil para practicar, pero conviene alinear el nombre del campo con la respuesta real cuando quieras usar `user.username` en el código.

## 2. Firma de la función

```typescript
async function fetchUsers(): Promise<void>
```

| Parte | Significado |
|--------|-------------|
| `async` | La función puede usar `await` y siempre devuelve una promesa por dentro. |
| `Promise<void>` | Cuando termina, no devuelve un valor útil al llamador; solo hace efectos secundarios (logs en consola). |

## 3. URL del recurso

```typescript
const url = 'https://jsonplaceholder.typicode.com/users'
```

Es el endpoint **GET** que devuelve un array JSON con 10 usuarios de ejemplo. No requiere API key ni cabeceras especiales para practicar.

## 4. Petición HTTP con `fetch`

```typescript
const response = await fetch(url)
```

- `fetch` es la API nativa del entorno (Node.js moderno o navegador) para hacer peticiones HTTP.
- `await` **pausa** la ejecución dentro de `fetchUsers` hasta que llega la respuesta (cabeceras + cuerpo en stream), sin bloquear todo el programa.
- `response` es un objeto `Response` con `status`, `ok`, `headers`, y métodos como `.json()`.

## 5. Comprobar si la petición fue correcta

```typescript
if (!response.ok) {
    throw new Error(`Error en la red: ${response.status}`)
}
```

`response.ok` es `true` cuando el código HTTP está entre 200 y 299. Si el servidor responde 404, 500, etc., se lanza un error y el flujo salta al `catch`.

## 6. Convertir el cuerpo a objetos JavaScript

```typescript
const users: User[] = await response.json()
```

- El cuerpo de la respuesta llega como texto JSON.
- `response.json()` lo parsea y devuelve una promesa; otro `await` espera a que termine el parseo.
- El resultado se anota como `User[]`: un array de usuarios según nuestra interfaz.

## 7. Mostrar los datos

```typescript
users.forEach(user => {
    console.log(`ID: ${user.id} | Nombre: ${user.name} | Email: ${user.email}`)
})
```

`forEach` recorre cada elemento del array. En cada iteración, `user` tiene tipo `User` y se imprimen las propiedades usadas en la plantilla de texto.

## 8. Manejo de errores (`try` / `catch`)

Todo el bloque anterior va dentro de `try`. Si falla `fetch`, el parseo JSON o el `throw` por `!response.ok`, se ejecuta:

```typescript
catch (error) {
    console.log('Hubo un problema al obtener los datos', error)
}
```

Así un fallo de red o un status de error no tumba el proceso sin mensaje; se registra el problema en consola.

## 9. Arranque del programa

Al final del archivo:

```typescript
fetchUsers()
```

Se invoca la función una vez al ejecutar el script (por ejemplo con `npx tsx index.ts`). Como no se usa `await` aquí, la promesa queda en segundo plano hasta que termina o falla; para scripts de una sola tarea suele ser suficiente.

## Orden de ejecución (resumen)

1. Se llama `fetchUsers()`.
2. Se imprime *"obteniendo datos de la API..."*.
3. Se hace la petición GET y se espera `response`.
4. Si `response.ok` es falso → error → `catch`.
5. Se parsea el JSON a `users`.
6. Se listan id, nombre y email de cada usuario.
7. Se imprime *"<---Fin--->"*.

## Cómo ejecutarlo

Desde la raíz del proyecto (con dependencias instaladas):

```bash
npx tsx index.ts
```

## Posibles mejoras para seguir practicando

- Devolver `User[]` desde `fetchUsers` en lugar de `void`, y separar “obtener datos” de “mostrar en consola”.
- Usar `username` en la interfaz para coincidir con la API.
- Tipar el `catch` comprobando si `error` es instancia de `Error`.
- Añadir un script en `package.json`, por ejemplo `"start": "tsx index.ts"`.
