# Sesión 5 · React

Cada proyecto se ejecuta desde su carpeta con `npm ci` y `npm run dev`. Para compilarlo se usa `npm run build`.

## 5.1 · [Comida rápida](comida)

[App](comida/src/App.tsx) muestra primero las existencias. Al pulsar «Pedir comida» o «Ver la carta», React intenta renderizar `Foods` por primera vez y solicita su módulo mediante `lazy`. Mientras se descarga, `Suspense` muestra «Cargando carta...». En la compilación local, Chrome solicitó `Foods-BA_y7W-K.js` al abrir la carta. Al elegir un producto, [FoodOrder](comida/src/components/FoodOrder.tsx) permite indicar la cantidad y confirmar el pedido.

## 5.2 · [Contexto](contexto)

[FoodProvider](contexto/src/context/FoodContext.tsx) envuelve a `Shop` en [App](contexto/src/App.tsx). El hook `useFood` lee el contexto con `useContext`. [Foods](contexto/src/components/Foods.tsx) obtiene así la carta y la función de selección, por lo que se eliminan las props `foodItems` y `onChooseFood`. [FoodOrder](contexto/src/components/FoodOrder.tsx) deja de recibir `food`, `onQuantityUpdated` y `onReturnToMenu`.

## 5.3 · [Optimización](optimizacion/src/App.tsx)

El contador de `App` cambia con cada pulsación de «Incrementar». El componente `Resumen` cuenta números primos y solo depende de `limite`. Sin memoización repite todo el cálculo aunque solo cambie el contador. `const ResumenMemo = memo(Resumen);` permite a React omitir ese trabajo cuando la prop conserva su valor.

Para reproducir la medición, fijar el límite en 100 000, desmarcar «Usar React.memo» y grabar cinco pulsaciones de «Incrementar» en el Profiler de React Developer Tools. Detener la grabación, activar la casilla y repetir. El cambio de modo queda fuera de ambas grabaciones porque monta de nuevo el componente.

Medición en Chrome en desarrollo con el motor de React Developer Tools 6.1.5. Los tiempos pueden variar según el equipo.

| Modo | Renderizados de App | Renderizados de Resumen | Tiempo de renderizado por pulsación |
| --- | ---: | ---: | --- |
| Sin memo | 5 | 5 | 3,6 a 4,0 ms |
| Con memo | 5 | 0 | 0,1 a 0,2 ms |

Al cambiar el límite a 200 000, ambos modos volvieron a renderizar el resumen y mostraron 17 984 primos.

## 5.4 · [Pruebas](pruebas/src/App.test.tsx)

Ejecutar `npx vitest run` en `pruebas`. Las tres pruebas comprueban las existencias iniciales, la carta con precios y la compra. La última introduce 5 unidades de un producto de 8,50 € y comprueba que aparece un total de 42,50 €. Tras confirmar, verifica que quedan 35 de las 40 unidades iniciales.

## 5.5 · [Despliegue](despliegue/vite.config.ts)

[La Parada en GitHub Pages](https://titodevelop.github.io/DIRI-ComidaRapida/) se sirve en la ruta `/DIRI-ComidaRapida/`. Al compilar, `base` añade ese prefijo a las rutas de los recursos. En desarrollo se usa `/`. Esta carpeta conserva la versión de la sesión 5. La dirección pública muestra la evolución posterior del proyecto.