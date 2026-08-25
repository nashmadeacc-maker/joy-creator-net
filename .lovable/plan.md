# NASHMADE — Hero limpio + 3 productos

## 1. Hero: quitar NASHMADE y "Born to Outperform"

Se retiran del hero el logo de nombre NASHMADE y el slogan (siguen visibles en el navbar y se agregan al footer, para que la marca no se pierda).

Para que no quede hueco, el hero se recompone así:

```text
[ Media slot 21:9 ]
        |
   LOGO IRONBITE (más grande, protagonista)
   subtítulo corto
   [ VER PRODUCTOS ]  (scroll a la sección de productos)
```

- Altura del hero reducida (de min-h-80vh a ~55-60vh) para que el media banner y los productos se vean juntos.
- El logo IRONBITE crece para ocupar el espacio liberado.
- Se quita el precio fijo "$149.00" del hero: ahora hay 3 precios distintos, el precio vive en cada tarjeta de producto.
- La marca circular NM de fondo se conserva como textura.
- El slogan "BORN TO OUTPERFORM" pasa al footer, centrado sobre el copyright.

## 2. Tres productos

Se crean en Shopify los dos productos nuevos y se mantiene IRONBITE, renombrado como línea completa:

1. **The Complete Range Kit** — "Unbox and shoot. Everything you need to set up your range in seconds."
   Producto ancla, marcado como *MOST POPULAR*. Precio sugerido $149.
2. **Portable Base Only** — "Wanna get creative? Build your custom range with your own 1x2s, 2x4s and targets."
   Entrada de gama. Precio sugerido $89.
3. **All-Weather Tactical Pro Kit** — "Heavy-duty galvanized steel built to survive heavy use, high volume, and extreme weather."
   Enfocado a instructores, con variantes de pack: 1, 3, 5 y 10 unidades. Precio sugerido $199 / $549 / $875 / $1,650.

Los precios son propuesta: dime los tuyos y los ajusto antes de crearlos.

## 3. Distribución de la landing

```text
Navbar (NM + NASHMADE + carrito)
Media slot 21:9
Hero IRONBITE (limpio, CTA)
Sección PRODUCTOS — 3 tarjetas lado a lado
  [ Portable Base ] [ Complete Range Kit ★ ] [ Pro Kit ]
  imagen · nombre · frase · precio · ADD TO CART
Comparativa rápida (qué incluye cada kit)
BUILT DIFFERENT (features actuales)
CTA final
Footer (slogan + copyright)
```

- El kit central se destaca con borde rojo y badge.
- El Pro Kit muestra selector de pack (1/3/5/10) en la tarjeta y en su página de detalle.
- Cada tarjeta enlaza a su página de producto (ya existe /product/:handle).

## Detalles técnicos

- `src/components/Hero.tsx`: eliminar imports/bloques de `nashmade-name` y `nashmade-slogan`, agrandar logo IRONBITE, quitar precio, ajustar altura y CTA.
- `src/pages/Index.tsx`: reemplazar la sección de producto único por una grilla de 3 productos alimentada por `fetchProducts`, ordenada por handle; agregar tabla comparativa y slogan en el footer.
- `src/pages/ProductDetail.tsx`: ya soporta variantes, sirve para los packs del Pro Kit.
- Shopify: crear los 2 productos nuevos (con variantes de pack en el Pro Kit) y actualizar el título/descripción del actual.
- Sin imágenes propias todavía: las tarjetas usan placeholder hasta que subas fotos.
