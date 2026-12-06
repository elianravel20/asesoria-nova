# Reglas del proyecto (seguir siempre)

El dueño del proyecto no sabe programar: Claude hace todo (crear archivos, revisar, subir a GitHub y publicar). Si algo lo tiene que hacer el dueño, explicarle exactamente qué y dónde, en pocos pasos y palabras simples.

- Solo HTML, CSS y JavaScript simples, sin nada que haya que instalar.
- Que se vea perfecta en el celular primero y también en la computadora.
- Que cargue rápido, con imágenes livianas.
- Todo en español, sin textos en inglés.
- Diseño limpio, profesional y simple, sin secciones de relleno.
- SEO básico: título, descripción y texto alternativo en las imágenes.
- Botón flotante de WhatsApp.
- Nunca datos personales reales: usar marcadores como +52 XXX XXX XXXX o correo@ejemplo.com.
- Al terminar: revisar que no haya errores, publicar y dar el link final con una lista corta de lo que se hizo.

## Datos del sitio

- Negocio: estudio contable para emprendedores y pequeños negocios (impuestos, facturación, alta de empresa).
- Nombre: Nova Asesoría Contable.
- País: México (precios en pesos mexicanos, trato de tú).
- Público: emprendedores y dueños de pequeños negocios que no entienden de impuestos.
- Secciones: Inicio, Servicios, Cómo trabajamos (3 pasos), Opiniones, Preguntas frecuentes, Contacto.
- Estilo: confiable y moderno, azul oscuro con detalles en verde, mucho espacio en blanco.
- Objetivo: que el visitante escriba por WhatsApp para pedir una consulta gratis.
- Imágenes: de relleno por ahora (carpeta `img/`), se reemplazarán por las del dueño.

## Dónde cambiar cosas

- Número de WhatsApp: `js/main.js`, constante `NUMERO_WHATSAPP` (y los enlaces `wa.me` en `index.html`).
- Textos: `index.html`.
- Colores: variables al inicio de `css/estilos.css`.
- Publicación: GitHub Pages desde la rama `main`, carpeta raíz.
