# Pizzatita Buena Masa

[English](README.en.md) · [Seguimiento](CHECKLIST.md)

Pizzería ficticia de masa madre y horno de leña. Proyecto de portfolio para mostrar un ecommerce gastronómico bilingüe, desde el catálogo hasta la entrega.

## Arquitectura

Next.js App Router y TypeScript comparten la interfaz y la API. Tailwind y CSS componen el diseño, Framer Motion anima los flujos y Lucide aporta iconos. Prisma persiste pedidos, menú, promociones, reseñas, locales y tickets en SQLite. Zod valida entradas y el servidor calcula los precios.

- `app/` contiene rutas web y API.
- `components/` contiene la interfaz y el carrito.
- `lib/` contiene el catálogo, textos, precios y servicios.
- `prisma/` contiene el esquema, las migraciones y los datos iniciales.

## Arranque previsto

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


