# Evaluación Docente Automática

[![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-blue.svg)](https://chromewebstore.google.com/detail/bleaikjccjebmoebcahiafgnbahkckah?utm_source=item-share-cb)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](https://github.com/UrielCandelasMeza)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**Evaluacion docente automática** es una extensión de productividad diseñada para simplificar y agilizar el proceso de evaluación docente en el sistema SAES. Permite completar formularios de evaluación de manera inteligente y automática basándose en una calificación general seleccionada por el usuario.

---

## 🌐 Instalación Oficial

Puedes instalar Evalacion docente automática directamente desde la **Chrome Web Store**:

👉 [**Descargar la extension en Chrome Web Store**](https://chromewebstore.google.com/detail/bleaikjccjebmoebcahiafgnbahkckah?utm_source=item-share-cb)

---

## 🚀 Características Principales

- **Automatización Inteligente**: Llena múltiples campos del formulario con un solo clic.
- **Calificaciones Personalizables**: Ofrece 5 niveles de calificación (Excelente a Pésimo).
- **Lógica Adaptativa**: Los campos de selección y checkboxes se ajustan dinámicamente según la calificación elegida.
- **Seguridad**: La extensión no envía el formulario automáticamente, permitiendo una revisión final por parte del usuario.
- **Interfaz Moderna**: Diseño intuitivo con colores institucionales y fácil de usar.

## 🛠️ Instalación (Desarrollo)

Para instalar la extensión localmente en Google Chrome:

1. **Clonar o Descargar**: Descarga el código fuente de este repositorio.
2. **Acceder a Extensiones**: Abre Chrome y navega a `chrome://extensions/`.
3. **Modo Desarrollador**: Activa el interruptor de "Modo de desarrollador" en la esquina superior derecha.
4. **Cargar Extensión**: Haz clic en el botón "Cargar extensión sin empaquetar".
5. **Seleccionar Carpeta**: Selecciona el directorio raíz donde se encuentran los archivos del proyecto (`manifest.json`, `popup.html`, etc.).

## 📖 Modo de Uso

1. Inicia sesión en tu portal **SAES** y navega a la sección de **Calificaciones** donde apareceran los docentes correspondientes a cada unidad de aprendizaje.
2. Una vez dentro del formulario del profesor, haz clic en el icono de **Evaluacion Docente Automática** en tu barra de extensiones.
3. Selecciona la **Calificación General** que deseas otorgar.
4. Presiona el botón **"Llenar Formulario"**.
5. Revisa que las respuestas sean de tu agrado y presiona el botón **"Aceptar"** original del SAES para enviar.

## ⚙️ Reglas de Llenado

La extensión sigue una lógica predefinida para garantizar coherencia en las respuestas:

- **Excelente/Bueno**: Selecciona "SIEMPRE" (3) y marca la mayoría de los checkboxes.
- **Regular**: Selecciona "A VECES" (2) y marca una cantidad moderada de checkboxes.
- **Malo**: Selecciona "A VECES" (2).
- **Pésimo**: Selecciona "NUNCA" (1).
- **Excepciones**: La **Pregunta 9** siempre se responde con "NUNCA" de forma automática según los estándares requeridos.

## 📝 Notas y Advertencias

- Esta herramienta es un asistente de llenado; la responsabilidad final de la evaluación recae en el usuario.
- Asegúrate de estar en la URL correcta (`evaluacion_profesor.aspx`) para que la extensión funcione correctamente.
- No se recopilan ni envían datos personales fuera del navegador.

## 🤝 Contribuciones

Si deseas mejorar la lógica de llenado o añadir nuevas funcionalidades, ¡los Pull Requests son bienvenidos!

---

Desarrollado por [Uriel Candelas Meza](https://github.com/UrielCandelasMeza)
