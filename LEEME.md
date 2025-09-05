# 2048 Minimal — Color Vivo

[Read this in English](README.md)

Un 2048 minimalista, rápido y sin dependencias con HTML/CSS/JS. Funciona 100% en local (PWA con soporte offline), multilingüe y con un estilo propio azul → violeta → rojo, más tema claro/oscuro.

URL: https://2048.colorvivo.com
Código fuente: https://github.com/dcarrero/2048

## Características
- Tablero 4×4 con lógica pura e inmutable y animaciones sutiles.
- Controles: Flechas/WASD y gestos táctiles en móvil.
- Puntuación y Record locales (localStorage).
- “Continuar” tras 2048, Deshacer (hasta 50 movimientos).
- Tema claro/oscuro; UI accesible y responsive.
- i18n: ES, EN, FR, IT, DE, PT, SV, NO, RU, RO, KO, JA, ZH.
- PWA: `manifest.json` + `service-worker.js` para jugar sin conexión.
- Compartir puntuación: Web Share / portapapeles y botones para X, Facebook y LinkedIn.

## Uso en local
- Opción A: abrir `index.html` directamente en el navegador.
- Opción B: servir estático:
  - `python3 -m http.server 5173` y abrir `http://localhost:5173/index.html`.

## Estructura
- `index.html`: Cabecera, tablero, instrucciones, pie y barra de compartir.
- `styles.css`: Estilos responsive, tokens de tema y componentes.
- `script.js`: Lógica del juego, render, entradas (teclado/táctil), i18n y compartir.
- `icons/`: Iconos PWA (`icon.svg`, `maskable.svg`, `icon-64.png`).

## Créditos y autoría
- Inspirado en 2048 (Gabriele Cirulli, 2014); implementación y diseño originales.
- Privacidad: sin rastreadores; los datos permanecen en tu navegador.
- Marca y hosting: Color Vivo Internet. Infraestructura cloud: Stackscale.
- Autoría: Una idea de David Carrero para Color Vivo Internet, ayudado por la IA de GPT‑5.
- GitHub: https://github.com/dcarrero/2048
