# Sitio bilingüe: México (MXN) y Estados Unidos (USD)

Una sola web con dos versiones regionales, cada una con su idioma, moneda y checkout bajo las reglas de su país.

```text
nashmade.com/mx  -> Español, precios en MXN, checkout México
nashmade.com/us  -> Inglés,  precios en USD, checkout Estados Unidos
```

## Qué se construye

1. **Rutas por región**
   - `/mx/...` (español) y `/us/...` (inglés). La raíz `/` detecta el idioma del navegador y redirige a la versión correspondiente.
   - Selector MX/US en el navbar (bandera + moneda) para cambiar cuando quieras. La elección se recuerda.

2. **Traducción de textos**
   - Un archivo de textos por idioma (`es` y `en`) con todo el copy del sitio: hero, features, botones, carrito, footer, mensajes de error.
   - Los componentes dejan de tener texto fijo y leen del diccionario.
   - Los nombres y descripciones de producto vienen de Shopify; para tenerlos traducidos hay que agregar las traducciones en Shopify (ver notas).

3. **Moneda y checkout por país**
   - Las consultas a Shopify se hacen con el contexto de país (`@inContext(country: MX)` o `US`), así los precios llegan ya en MXN o USD.
   - El carrito se crea con la identidad de comprador del país correcto, por lo que el checkout de Shopify se abre en el idioma, moneda, impuestos y métodos de pago de ese mercado.
   - Si cambias de región con productos en el carrito, se recrea el carrito en la nueva moneda.

4. **SEO**
   - `<html lang>` correcto por versión, títulos y descripciones traducidos, y etiquetas `hreflang` que enlazan `/mx` y `/us` entre sí para que Google muestre la versión correcta en cada país.

## Detalles técnicos

- `src/i18n/` con `es.ts`, `en.ts`, un tipo compartido y un hook `useI18n()` que resuelve región + idioma desde la URL.
- `App.tsx`: rutas anidadas bajo `/:region` con validación (`mx` | `us`), redirección desde `/`, y un provider de región.
- `src/lib/shopify.ts`: `storefrontApiRequest` recibe `countryCode` y lo inyecta en la directiva `@inContext`; las queries de producto se ajustan.
- `src/stores/cartStore.ts`: `cartCreate` con `buyerIdentity: { countryCode }`; se limpia y recrea el carrito al cambiar de región.
- Formato de precio con `Intl.NumberFormat` (`es-MX`/MXN, `en-US`/USD).
- Metadatos con React Helmet o actualización directa del `<head>` por ruta.

## Lo que hay que configurar en Shopify (fuera del código)

- **Shopify Markets**: activar los mercados México y Estados Unidos, con MXN y USD, para que los precios por país existan. Sin esto, el sitio mostrará las dos regiones pero en la moneda base de la tienda.
- **Impuestos**: IVA para México y sales tax para EE.UU. se configuran en Shopify; el checkout los aplica automáticamente según el mercado.
- **Envíos**: zonas y tarifas por país.
- **Traducciones de producto**: título y descripción en ambos idiomas se cargan en Shopify (app de traducción) para que la API los devuelva por idioma.

Puedo dejar el código listo ahora y luego te guío paso a paso en la configuración de Shopify.
