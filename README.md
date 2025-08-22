
---

# 🌤️ Clime Search

**Clime Search** es una aplicación móvil desarrollada con **React Native** y **Expo** que permite consultar el clima de cualquier ciudad en tiempo real, utilizando la API de **OpenWeatherMap**.

La app ofrece una experiencia interactiva, visualmente atractiva y fácil de usar, mostrando datos como la temperatura, humedad, sensación térmica, visibilidad, velocidad del viento, presión atmosférica y más.

---

## 🚀 Funcionalidades

* 🔍 **Búsqueda por ciudad**: el usuario ingresa el nombre de la ciudad para consultar el clima.
* 🌡️ **Información detallada**:

  * Temperatura actual.
  * Sensación térmica.
  * Humedad.
  * Velocidad del viento.
  * Visibilidad.
  * Presión atmosférica.
  * Temperatura mínima y máxima del día.
* 🌍 **Soporte internacional**: funciona con cualquier ciudad del mundo.
* 🎨 **Interfaz moderna** con gradientes, iconos y tarjetas informativas.
* ⚡ **Indicador de carga** al momento de realizar la búsqueda.
* ✅ Manejo de errores cuando la ciudad no existe o la API no responde.

---

## 📱 Capturas de pantalla (ejemplo)

* Pantalla de inicio con buscador.
* Resultados mostrando la ciudad, icono del clima y métricas.
* Vista estilizada con gradiente de colores.


![Pantalla de inicio](assets/images/1.png)

![Resultados del clima](assets/images/image.png)


---

## 🛠️ Tecnologías utilizadas

* [React Native](https://reactnative.dev/)
* [Expo](https://expo.dev/)
* [Expo Linear Gradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/)
* [OpenWeatherMap API](https://openweathermap.org/api)

---

## ⚙️ Instalación y uso

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/celsofranciscano/clime-search-upds-react-native
   cd clime-search
   ```

2. Instalar dependencias:

   ```bash
   npm install
   ```

3. Instalar el paquete de gradientes:

   ```bash
   expo install expo-linear-gradient
   ```

4. Crear una cuenta en [OpenWeatherMap](https://openweathermap.org/api) y obtener una **API Key**.

5. Reemplazar la API Key en el código (`HomeScreen.js`):

   ```js
   const API_KEY = 'TU_API_KEY';
   ```

6. Iniciar el proyecto con Expo:

   ```bash
   npx expo start
   ```

7. Escanea el QR en tu celular con **Expo Go** para probar la app.

---

## 📌 Estructura principal

* `HomeScreen.js` → Pantalla principal con buscador y resultados del clima.
* Uso de **Hooks** (`useState`) para manejo de estado.
* Llamadas a **fetch** para obtener datos de la API.
* Estilos definidos en **StyleSheet** con gradientes y tarjetas.

---

## 🔮 Próximas mejoras

* 📍 Detección automática de ubicación del usuario.
* ⏳ Pronóstico extendido (3, 5 o 7 días).
* 🌓 Modo oscuro.
* 💾 Guardar ciudades favoritas.

---

## 🤝 Créditos

Desarrollado con ❤️ usando **React Native + Expo**.
Datos meteorológicos proporcionados por **OpenWeatherMap API**.

---

