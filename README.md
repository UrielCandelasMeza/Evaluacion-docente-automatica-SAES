# Extensión Evaluación Docente Automática SAES

## Instalación

1. Descarga todos los archivos (manifest.json, popup.html, popup.js)
2. Crea una carpeta llamada "Evaluacion_SAES"
3. Coloca todos los archivos dentro de esta carpeta
4. Crea iconos (opcional):
   - icon16.png (16x16 píxeles)
   - icon48.png (48x48 píxeles)
   - icon128.png (128x128 píxeles)

## Cargar la extensión en Chrome:

1. Abre Chrome y ve a: chrome://extensions/
2. Activa el "Modo de desarrollador" (esquina superior derecha)
3. Haz clic en "Cargar extensión sin empaquetar"
4. Selecciona la carpeta "Evaluacion_SAES"
5. ¡Listo! La extensión está instalada

## Uso:

1. Abre el formulario de evaluación en SAES
2. Haz clic en el ícono de la extensión
3. Selecciona la calificación general
4. Presiona "Llenar Formulario"
5. Revisa las respuestas y haz clic en "Aceptar"

## Reglas aplicadas:

- **Excelente/Bueno**: SIEMPRE (valor 3)
- **Regular**: A VECES (valor 2)
- **Malo**: A VECES (valor 2)
- **Pésimo**: NUNCA (valor 1)
- **Pregunta 9**: Siempre responde NUNCA (automático)

## Notas:

- La extensión NO envía el formulario automáticamente
- Siempre revisa las respuestas antes de enviar
- Los checkboxes se marcan según la calificación
- Es compatible con el formulario actual de SAES
