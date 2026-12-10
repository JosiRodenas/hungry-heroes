# Hungry Heroes

Recetario con temática de videojuegos de **JuanFran (Player 1)** y **Josi (Player 2)**.
Todos los dibujos están hechos a mano por Josi y las fotos son del proceso real de cada receta.

## Qué hay dentro

| Página | Qué es |
| --- | --- |
| `index.html` | Portada: «Choose your fighter» |
| `juanfran.html`, `josi.html` | El recetario de cada jugador |
| `recetas.html` | Todas las recetas juntas |
| `recetas/` | Una página por receta (`_plantilla.html` sirve para crear nuevas) |
| `sobre-nosotros.html` | Nuestra historia |
| `css/style.css` | Estilos de la web (`style_color.css` es una variante sin gris en la portada) |
| `img/` | Dibujos, avatares y fotos |
| `js/main.js` | El sonidito retro y el botón de silencio |

Es HTML, CSS y JavaScript sin nada que instalar.

## Verla en tu ordenador

Abre `index.html` con doble clic en cualquier navegador.

## Añadir una receta nueva

1. Copia `recetas/_plantilla.html` con el nombre `autor-nombre-receta.html` (por ejemplo `josi-crema-de-calabaza.html`).
2. Rellena ingredientes y pasos, y pon las fotos en `img/`.
3. Añade la tarjeta en `recetas.html` y en el recetario de su autor (`juanfran.html` o `josi.html`). Si estaba bloqueada (🔒), sustituye esa tarjeta.

## Publicarla en internet

La web se puede publicar gratis con GitHub Pages: en el repositorio, **Settings → Pages → Deploy from a branch → `main` / `(root)`**.
Al cabo de un par de minutos queda en `https://<usuario>.github.io/hungry-heroes/`.

---

Hecho con ♥ para JuanFran.
