# Reportes de Incidentes — Salas de Cómputo

Aplicación web creada con **Vite + React (JavaScript)** y **Firebase Cloud Firestore** para reportar daños en computadores o proyectores de las salas de sistemas.

## Estructura del proyecto

- `src/firebase/config.js`: Inicializa Firebase y exporta la instancia `db` (`getFirestore`).
- `src/components/SelectorSala.jsx`: Consulta los documentos de la colección `salas_computo` con `getDocs` dentro de un `useEffect` y permite seleccionar una sala.
- `src/components/FormularioIncidencia.jsx`: Recibe la sala seleccionada por `props` y guarda un nuevo ticket en la colección `reportes_fallas` usando `addDoc`.
- `src/App.jsx`: Coordina el estado de la sala seleccionada y comunica ambos componentes mediante `props`.

## Configuración de Firebase

1. Crea un proyecto en [Firebase Console](https://console.firebase.google.com/) y habilita **Cloud Firestore**.
2. Registra una **App Web** y copia el objeto `firebaseConfig`.
3. Pega tus credenciales en `src/firebase/config.js` (o crea un archivo `.env` tomando como base `.env.example`).

### Colección 1 (Consulta): `salas_computo`

Crea manualmente la colección `salas_computo` en Firestore con 3 o 4 documentos usando estos campos:

| Documento | `nombreSala` (string) | `bloque` (string) | `equiposActivos` (number) |
| :--- | :--- | :--- | :--- |
| Sala 1 | `Sala Linux 2` | `Bloque Administrativo` | `28` |
| Sala 2 | `Sala Redes 1` | `Bloque Ingeniería` | `24` |
| Sala 3 | `Sala Multimedia 3` | `Bloque Académico B` | `30` |
| Sala 4 | `Sala Desarrollo 4` | `Bloque Ingeniería` | `25` |

### Colección 2 (Escritura): `reportes_fallas`

Se crea automáticamente cuando envías el primer reporte desde React con los campos:

- `sala` (string)
- `numeroEquipo` (string, ej. `"PC-12"`)
- `descripcionFalla` (string)
- `reportadoPor` (string)
- `prioridad` (string: `"Baja"`, `"Media"`, `"Alta"`)
- `fechaReporte` (timestamp)

## Ejecutar el proyecto

```bash
npm install
npm run dev
```
