# Sesión 5 · React

Cada proyecto se ejecuta desde su carpeta con `npm ci` y `npm run dev`. Para compilarlo se usa `npm run build`.

## 5.1 · [Comida rápida](comida)

[App](comida/src/App.tsx) muestra primero las existencias. Al pulsar «Pedir comida» o «Ver la carta», React intenta renderizar `Foods` por primera vez y solicita su módulo mediante `lazy`. Mientras se descarga, `Suspense` muestra «Cargando carta...». En la compilación local, Chrome solicitó `Foods-BA_y7W-K.js` al abrir la carta. Al elegir un producto, [FoodOrder](comida/src/components/FoodOrder.tsx) permite indicar la cantidad y confirmar el pedido.

## 5.2 · [Contexto](contexto)

[FoodProvider](contexto/src/context/FoodContext.tsx) envuelve a `Shop` en [App](contexto/src/App.tsx). El hook `useFood` lee el contexto con `useContext`. [Foods](contexto/src/components/Foods.tsx) obtiene así la carta y la función de selección, por lo que se eliminan las props `foodItems` y `onChooseFood`. [FoodOrder](contexto/src/components/FoodOrder.tsx) deja de recibir `food`, `onQuantityUpdated` y `onReturnToMenu`.

## 5.3 · [Optimización](optimizacion/src/App.tsx)

El ejemplo de las diapositivas 312 y 313 muestra un contador y una lista de 1.000 elementos. Al pulsar «Incrementar» cambia `count`. En el ejemplo original, React vuelve a renderizar `App` e `ItemList` aunque la lista siga siendo la misma.

En [App.tsx](optimizacion/src/App.tsx), `const MemoizedItemList = memo(ItemList);` permite omitir el renderizado de la lista porque `items` conserva la misma referencia en el estado. Además, pasar `() => Array.from(...)` a `useState` evita construir un nuevo array que React descartaría en cada actualización del contador.

### Comprobación con el Profiler

En Chrome, con el motor de React Developer Tools 6.1.5, se grabaron cinco pulsaciones de «Incrementar» después de la carga inicial en cada versión. En ambas, el contador llegó a 5 y la lista mantuvo sus 1.000 elementos.

| Versión | Renderizados de App | Renderizados de la lista |
| --- | ---: | ---: |
| Original | 5 | 5 |
| Con memo e inicialización diferida | 5 | 0 |

Para repetir la comparación, ejecutar `npm run dev` en `optimizacion`. Para la versión original, usar `<ItemList items={items} />` y quitar `() =>` delante de `Array.from`. Grabar las cinco pulsaciones en el Profiler, restaurar la versión optimizada y repetir la grabación. Excluir el montaje inicial en ambos casos.

## 5.4 · [Pruebas](pruebas/src/App.test.tsx)

Ejecutar `npx vitest run` en `pruebas`. Las tres pruebas comprueban las existencias iniciales, la carta con precios y la compra. La última introduce 5 unidades de un producto de 8,50 € y comprueba que aparece un total de 42,50 €. Tras confirmar, verifica que quedan 35 de las 40 unidades iniciales.

## 5.5 · [Despliegue](despliegue/vite.config.ts)

[La Parada en GitHub Pages](https://titodevelop.github.io/DIRI-ComidaRapida/) se sirve en la ruta `/DIRI-ComidaRapida/`. Al compilar, `base` añade ese prefijo a las rutas de los recursos. En desarrollo se usa `/`. Esta carpeta conserva la versión de la sesión 5. La dirección pública muestra la evolución posterior del proyecto.