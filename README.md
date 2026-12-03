# Pizzatita Buena Masa

**[Demo pública · Pizzatita Buena Masa](https://pizzatita-buena-masa-demo.fairyblueberry8.chatgpt.site/)**

La demo pública incluye los 28 productos fotografiados, filtros y un laboratorio con 14 ingredientes animados. Podés armar una pizza y completar un pedido de prueba. El seguimiento queda en la sesión del navegador y los pagos son simulados.

[English](README.en.md) · [Seguimiento](CHECKLIST.md)

Pizzería ficticia de masa madre y horno de leña. Tienda gastronómica bilingüe que muestra el recorrido desde el catálogo hasta la entrega.

![Vista de la tienda](public/preview.webp)

[Video de presentación](showcase/online-store.mp4) · [Portada](showcase/online-store.png) · [Menú móvil](showcase/mobile-menu.png) · [Menú de escritorio](showcase/desktop-menu.png)

## Qué muestra a clientes

- **Pizzerías y restaurantes** · Catálogo bilingüe de 28 productos, filtros, laboratorio de pizza, promociones y carrito.
- **Negocios con entrega o retiro** · Cobertura por código postal, horarios, compra por pasos y seguimiento.
- **Equipos de catering y atención** · Calculadora de porciones, cotizaciones, preguntas frecuentes y tickets con referencias.

## Arquitectura

Next.js App Router y TypeScript comparten la interfaz y la API. Tailwind y CSS componen el diseño, Framer Motion anima los flujos y Lucide aporta iconos. Prisma persiste pedidos, menú, promociones, reseñas, locales y tickets en SQLite. Zod valida entradas y el servidor calcula los precios.

- `app/` contiene rutas web y API.
- `components/` contiene la interfaz y el carrito.
- `lib/` contiene el catálogo, textos, precios y servicios.
- `prisma/` contiene el esquema, las migraciones y los datos iniciales.

## Arranque local

1. Instalar Node.js 22 y ejecutar `npm ci`.
2. Copiar `.env.example` a `.env`. `DATABASE_URL` indica el archivo SQLite.
3. Ejecutar `npm run db:setup` y `npm run dev`.
4. Abrir `http://localhost:3000`.

## API

| Método | Ruta | Uso |
| --- | --- | --- |
| GET | /api/menu | Catálogo y opciones |
| POST | /api/orders | Validar y guardar pedidos |
| GET | /api/orders/[orderId] | Consultar estado |
| POST | /api/promos/validate | Validar cupón |
| POST | /api/support/tickets | Guardar consultas y cotizaciones |
| GET / POST | /api/reviews | Consultar aprobadas y enviar a moderación |

El horno, los tiempos de preparación, el chat, el pago y el seguimiento representan operaciones simuladas para la demo. Los comercios y reseñas del seed son ficticios.



## Verificación

Ejecutá `npm run typecheck` y `npm run build`. Con el servidor local activo, `npm run test:api` comprueba rutas, precios, cupones, validación, seguimiento y moderación de reseñas. La demo usa SQLite local y mantiene la navegación y el carrito de invitado en el navegador.

## Rediseño editorial

La portada recorre masa, horno y mesa mediante scroll nativo en escritorio. Incluye historias de tres pizzas, fermentación, vista interactiva del laboratorio, locales con cobertura, reseñas navegables y catering. Las imágenes de la marca ficticia se generaron con IA. El modo de movimiento reducido muestra fotografías estáticas. Créditos y privacidad están en Nosotros.

## Fotografías y laboratorio

El laboratorio de pizza usa una base fotográfica y 14 ingredientes recortados en WebP transparente. Las piezas se animan al seleccionar cada ingrediente. El modo de movimiento reducido las muestra de inmediato.

Las fotos del catálogo son recreaciones generadas con IA para esta pizzería ficticia. Los productos muestran su foto también en la ficha. El menú permite limpiar los filtros y el laboratorio permite reiniciar la pizza.
