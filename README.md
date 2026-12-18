# DIRI · Desarrollo de Interfaces Ricos para Internet

José Luis Mas García

## Última actualización · [Sesión 5](sesion-05/)

La sesión 5 reúne cinco prácticas de React. El [README de la sesión](sesion-05/README.md) explica cómo ejecutarlas y recoge los resultados del Profiler y de las pruebas.

| Actividad | Trabajo realizado |
| --- | --- |
| [5.1 · Comida rápida](sesion-05/comida/) | Formulario de pedido y carga diferida de la carta con `lazy` y `Suspense`. |
| [5.2 · Contexto](sesion-05/contexto/) | Datos del menú y acciones del pedido compartidos con React Context. |
| [5.3 · Optimización](sesion-05/optimizacion/) | Comparación de los renderizados de una lista de 1.000 elementos antes y después de aplicar `memo`. |
| [5.4 · Pruebas](sesion-05/pruebas/) | Tres pruebas con Vitest y Testing Library sobre existencias, precios y total del pedido. |
| [5.5 · Despliegue](sesion-05/despliegue/) | Configuración de Vite para publicar [La Parada en GitHub Pages](https://titodevelop.github.io/DIRI-ComidaRapida/). |

## Sesiones anteriores

- [Sesión 1 · Registro de tareas compartido](sesion-01/)
- [Sesión 2 · Componentes con props](sesion-02/)

## Sesión 2 · AC 2.2 · Componentes con props

Continuación de la práctica de la sesión 1. En esta actividad he reorganizado los componentes para poder reutilizarlos con distintas propiedades.

### Cambios realizados

- `Header` recibe un `title` y se usa en cuatro secciones: Registro de tareas, Perfil, Preferencias y Chat.
- El título de cada cabecera pasa de `h1` a `h2`. El `h1` queda reservado para el encabezado principal de la página.
- `Content` se muestra en la sección Registro de tareas.
- Cada actividad se representa mediante `ActivityItem`, con sus datos recibidos como props desestructuradas.
- La ruta de las imágenes solo cambia en el nombre: `/images/${nombreImagen}.jpg`.

### Ejecución desde `sesion-02`

```bash
npm install
npm run dev
```

Abrir la URL local que indique Vite. Para verificar la compilación:

```bash
npm run build
```

### Archivos principales

- `src/TaskLogging.tsx`: distribución de las cuatro secciones.
- `src/components/Header.tsx`: cabecera reutilizable.
- `src/components/Content.tsx`: lista de las cuatro actividades.
- `src/components/ActivityItem.tsx`: representación de cada actividad.

**Nota:** el buscador se mantiene como elemento visual de la práctica original; esta actividad trata sobre reutilización de componentes y props, no sobre implementar búsquedas. Las secciones Perfil, Preferencias y Chat son cabeceras de ejemplo conforme al enunciado.
