# Examen en línea

- `/` : página de la alumna. Sus respuestas se guardan solas, tiene un cronómetro de 60 min y se entrega sola al terminar el tiempo.
- `/maestra` : panel con contraseña. Las preguntas cerradas ya salen calificadas; tú pones 0, 0.5 o 1 en las 2 abiertas. Calificación = puntos ÷ 1.6.

Las preguntas y respuestas están en `api/_exam.js`.

## Publicar en Vercel
1. En vercel.com: **Add New… → Project**, importa este repositorio.
2. En **Root Directory** elige `examen` y presiona **Deploy**.
3. En el proyecto: **Storage → Create Database → Upstash (Redis)**, plan gratis, y conéctala al proyecto.
4. **Settings → Environment Variables**: agrega `ADMIN_PASSWORD` con la contraseña de tu panel.
5. **Deployments → ⋯ → Redeploy** para que tome los cambios de los pasos 3 y 4.
