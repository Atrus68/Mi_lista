# Mis tareas — proyecto Android para GitHub

Este proyecto convierte `Mis_tareas.html` en una aplicación Android mediante WebView.

## Qué hace
- Abre la aplicación HTML local dentro de Android.
- Mantiene JavaScript y `localStorage`, por lo que las tareas y preferencias se guardan en el dispositivo.
- El CSS de Tailwind se genera durante la compilación y queda dentro de la APK.
- No necesita permiso de Internet ni conexión para utilizar la aplicación.
- Usa el icono PNG facilitado, adaptado a los tamaños de Android.

## Cómo subirlo desde el móvil
1. En GitHub crea un repositorio nuevo llamado `Mis-tareas-Android`.
2. Déjalo vacío (no marques README, licencia ni `.gitignore`).
3. Descomprime este ZIP en el teléfono.
4. En la página del repositorio, pulsa **Add file** → **Upload files**.
5. Sube el contenido de la carpeta `Mis_tareas_GitHub`, no la carpeta contenedora como una carpeta anidada.
6. Confirma con **Commit changes**.

## Cómo descargar la APK
1. En el repositorio abre la pestaña **Actions**.
2. Entra en el flujo **Crear APK de Mis tareas**.
3. Espera a que termine con un símbolo verde.
4. Abre la ejecución y baja hasta **Artifacts**.
5. Descarga `Mis-tareas-APK` y descomprime el ZIP descargado.
6. Instala `app-debug.apk` en tu Android. Si Android lo solicita, autoriza la instalación desde esa fuente.

## Importante sobre las actualizaciones
Esta primera configuración genera una APK de depuración firmada automáticamente por Android/Gradle. Es instalable para uso personal. Para publicar actualizaciones conservando la misma firma, habría que configurar una clave de firma permanente en GitHub Secrets. No subas nunca una clave privada al repositorio.

## Datos de la aplicación
- Nombre visible: Mis tareas
- Identificador: `es.chatgpt.mistareas`
- Versión inicial: 1.0
- Motor: Android WebView
- Orientación: vertical
