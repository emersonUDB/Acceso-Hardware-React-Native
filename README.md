# Acceso al Hardware con React Native

Aplicación de ejemplo desarrollada con **Expo SDK 54** para la asignatura **DPS441 — Desarrollo de Aplicaciones Móviles**. Demuestra cómo acceder a los componentes de hardware de un dispositivo móvil desde una aplicación React Native.

---

## Pantallas y funcionalidades

### Cámara
Accede a la cámara del dispositivo usando `expo-camera`. Permite alternar entre la cámara frontal y trasera. Solicita permiso en tiempo de ejecución; si es denegado, muestra un mensaje y un botón para concederlo.

### Ubicación
Obtiene las coordenadas GPS del dispositivo con `expo-location`. Muestra latitud, longitud, altitud y precisión. Incluye validación para emuladores de Android, que no tienen GPS real.

### Mapa
Combina `expo-location` con `react-native-maps` para mostrar la posición actual del usuario en un mapa interactivo. Centra la vista con un nivel de zoom cercano y coloca un marcador en la ubicación exacta.

### Reproducir Audio
Carga un archivo `.mp3` local y lo reproduce con `expo-audio`. Muestra el tiempo transcurrido y la duración total en formato `mm:ss`. El botón de detener se deshabilita automáticamente cuando el audio no está en reproducción.

### Reproducir Video
Reproduce un video en streaming desde una URL usando `expo-video`. Incluye soporte para pantalla completa y picture-in-picture. El estado del botón Play/Pause se sincroniza con el estado real del player mediante un event listener.

---

## Tecnologías

| Paquete | Versión | Uso |
|---|---|---|
| `expo` | ~54.0.0 | SDK base |
| `react-native` | 0.81.5 | Framework móvil |
| `react` | 19.1.0 | UI |
| `expo-camera` | ~17.0.10 | Acceso a la cámara |
| `expo-location` | ~19.0.8 | GPS y coordenadas |
| `expo-audio` | SDK 54 | Reproducción de audio |
| `expo-video` | SDK 54 | Reproducción de video |
| `react-native-maps` | 1.20.1 | Mapas interactivos |
| `@react-navigation/drawer` | ^7.x | Navegación lateral |
| `react-native-gesture-handler` | ~2.28.0 | Gestos táctiles |
| `react-native-reanimated` | ~4.1.1 | Animaciones nativas |

---

## Estructura del proyecto

```
├── assets/
│   └── audio.mp3
├── src/
│   └── screens/
│       ├── HomeScreen.js
│       ├── CamaraScreen.js
│       ├── LocalizationScreen.js
│       ├── MapScreen.js
│       ├── PlayAudioScreen.js
│       └── PlayVideoScreen.js
├── App.js
├── app.json
└── package.json
```

---

## Instalación y ejecución

```bash
# Clonar el repositorio
git clone https://github.com/emersonUDB/Acceso-Hardware-React-Native.git
cd Acceso-Hardware-React-Native

# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npx expo start
```

Escanear el código QR con la app **Expo Go** en el dispositivo físico.

> Esta app está diseñada para ejecutarse en un **dispositivo físico**. La cámara y el GPS no funcionan correctamente en emuladores.

---

## Permisos requeridos

| Permiso | Pantalla |
|---|---|
| Cámara | Cámara |
| Ubicación (foreground) | Ubicación, Mapa |

Los permisos se solicitan en tiempo de ejecución la primera vez que se accede a cada pantalla.
