🧪 Senior Frontend Mini Challenge — Performance & Architecture
==============================================================

Contexto
--------

Este reto simula una pantalla real de una aplicación en producción que muestra un catálogo de productos con filtros y búsqueda.

Actualmente la pantalla presenta problemas de:

*   Rendimiento

*   Re-renders innecesarios

*   Mala separación de responsabilidades

*   Escalabilidad limitada


Tu objetivo es **mejorar la calidad del código, la arquitectura y el performance** sin cambiar la funcionalidad.

🎯 Objetivo
-----------

Optimizar la pantalla considerando:

*   Performance

*   Mantenibilidad

*   Arquitectura de estado

*   Escalabilidad

*   Buenas prácticas de React


No buscamos que termines todo.Buscamos que tomes **buenas decisiones técnicas**.

⏱ Tiempo sugerido
-----------------

**30–45 minutos**

🛠 Stack
--------

*   React

*   Vite

*   Mock API (MSW)

*   JavaScript / TypeScript (opcional)


▶️ Instalación y ejecución
--------------------------
npm install

npm run dev


La aplicación se levantará en:

http://localhost:5173

La API está mockeada usando MSW:

GET /api/products

Simula latencia real y retorna ~800 productos.

📁 Estructura del proyecto
--------------------------
```
src/
  components/
    ProductList.jsx
    ProductItem.jsx
    Filters.jsx
  hooks/
    useProducts.js
  mocks/
    products.js
    handlers.js
    browser.js
  App.jsx
  main.jsx
```

🚨 Problemas intencionales del código
-------------------------------------

El código actual tiene problemas a propósito:

*   Re-renders innecesarios

*   Filtros recalculados en cada render

*   Estado mal separado

*   Falta de memoización

*   Hook con demasiada responsabilidad

*   Sin arquitectura clara para escalar


✅ Qué se espera de ti
---------------------

Puedes modificar lo que consideres necesario.

Se valorará especialmente:

*   Separación de responsabilidades

*   Uso correcto de memoización

*   Diseño limpio del hook

*   Performance

*   Código legible

*   Buen criterio técnico


❌ No es necesario
-----------------

*   Agregar nuevas funcionalidades

*   Implementar backend real

*   Implementar tests (opcional)


📝 Entregable
-------------

*   Código optimizado

*   Breve explicación de:

    *   Qué problemas detectaste

    *   Qué optimizaste

    *   Qué dejarías para una segunda iteración



🏁 Bonus (opcional)
-------------------

Si lo consideras pertinente, puedes:

*   Mover filtros al servidor (mock)

*   Implementar cache

*   Usar virtualización

*   Mejorar DX

*   Mejorar UI/UX

📌 Importante
-------------

No buscamos perfección.Buscamos criterio, experiencia y toma de decisiones.

Buena suerte 🚀