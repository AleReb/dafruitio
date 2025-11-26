# Monitor de Falanges - Adafruit IO

Dashboard web interactivo para visualizar en tiempo real el estado de pulsadores en falanges de dedos, utilizando datos de Adafruit IO.

![Monitor de Falanges](https://img.shields.io/badge/Status-Funcional-success)
![License](https://img.shields.io/badge/License-CC%20BY--NC%204.0-blue)

## 📋 Descripción

Aplicación web que monitorea el estado de **12 pulsadores** distribuidos en **4 dedos** (índice, medio, anular y pequeño), con **3 falanges por dedo**. Los datos se obtienen de 4 feeds independientes en Adafruit IO y se visualizan mediante:

- **Tarjetas interactivas** con código de colores por dedo
- **Gráfico de líneas** con 12 datasets (stepped lines para datos binarios)
- **Indicadores visuales** que brillan en verde cuando un pulsador está activo
- **Filtros de tiempo** (24h, 7d, 30d, todo)

## ✨ Características

- 🖐️ **4 dedos monitoreados**: Índice, Medio, Anular, Pequeño
- 📊 **Visualización en tiempo real** de 12 pulsadores (3 falanges × 4 dedos)
- 🎨 **Diseño moderno** con tema oscuro y efectos glassmorphism
- 📈 **Gráfico interactivo** con Chart.js
- ⏱️ **Filtrado por rangos de tiempo**
- 🔄 **Actualización manual** de datos
- 📱 **Diseño responsive** para todos los dispositivos

## 🚀 Instalación

### Requisitos Previos

- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- Cuenta en [Adafruit IO](https://io.adafruit.com/)
- 4 feeds configurados: `indice`, `medio`, `anular`, `peque`

### Configuración

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/monitor-falanges.git
   cd monitor-falanges
   ```

2. **Configura tus credenciales de Adafruit IO**
   
   Edita el archivo `app.js` y reemplaza con tus credenciales:
   ```javascript
   const ADAFRUIT_IO_USERNAME = "tu_usuario";
   const ADAFRUIT_IO_KEY = "tu_clave_api";
   ```

3. **Abre la aplicación**
   
   Simplemente abre `index.html` en tu navegador web.

## 📊 Formato de Datos

Cada feed debe enviar valores en formato CSV con 3 números separados por comas:

```
0,1,1
```

Donde:
- **Posición 0**: Primera falange (F1)
- **Posición 1**: Segunda falange (F2)
- **Posición 2**: Tercera falange (F3)
- **Valores**: `0` (pulsador no presionado) o `1` (pulsador presionado)

### Ejemplo de Feeds

| Feed | Dedo | Ejemplo |
|------|------|---------|
| `indice` | Índice | "0,1,1" |
| `medio` | Medio | "1,0,1" |
| `anular` | Anular | "1,1,0" |
| `peque` | Pequeño | "0,0,1" |

## 🎨 Estructura del Proyecto

```
monitor-falanges/
├── index.html      # Estructura HTML principal
├── index.css       # Estilos y diseño
├── app.js          # Lógica de la aplicación
├── README.md       # Este archivo
└── LICENSE         # Licencia CC BY-NC 4.0
```

## 💻 Uso

1. **Abrir el dashboard**: Abre `index.html` en tu navegador
2. **Esperar carga**: La aplicación carga automáticamente datos de los 4 feeds
3. **Interpretar datos**:
   - Tarjetas muestran el estado actual de cada falange
   - Valores en **verde** = pulsador activo (1)
   - Valores en **gris** = pulsador inactivo (0)
4. **Filtrar tiempo**: Usa los botones para cambiar el rango temporal
5. **Actualizar**: Click en "🔄 Actualizar" para obtener datos nuevos

## 🎨 Personalización

### Cambiar Colores

Edita las variables CSS en `index.css`:
```css
:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --dark-bg: #0f0f23;
  /* ... más variables ... */
}
```

### Modificar Feeds

Edita el objeto `FEEDS` en `app.js`:
```javascript
const FEEDS = {
    indice: 'nombre_feed_1',
    medio: 'nombre_feed_2',
    anular: 'nombre_feed_3',
    peque: 'nombre_feed_4'
};
```

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura
- **CSS3** - Diseño y animaciones
- **JavaScript (Vanilla)** - Lógica de aplicación
- **Chart.js 4.4.0** - Visualización de gráficos
- **Adafruit IO REST API** - Fuente de datos
- **Google Fonts (Inter)** - Tipografía

## 📝 Licencia

Este proyecto está licenciado bajo **Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)**.

Esto significa que puedes:
- ✅ Compartir y adaptar el código
- ✅ Usar para proyectos personales y educativos

Bajo las siguientes condiciones:
- 📝 Debes dar crédito apropiado
- 🚫 No puedes usar para fines comerciales

Ver el archivo [LICENSE](LICENSE) para más detalles.

## ⚠️ Descargo de Responsabilidad

Este código se proporciona "tal cual", sin garantías de ningún tipo, expresas o implícitas. El autor no se hace responsable de ningún daño, pérdida de datos, o cualquier otro problema que pueda surgir del uso de este software.

**El usuario asume toda la responsabilidad** al utilizar este código. Se recomienda:
- Probar en un entorno de desarrollo antes de producción
- Revisar y entender el código antes de usarlo
- Mantener copias de seguridad de tus datos
- No usar para aplicaciones críticas sin pruebas exhaustivas

## 👤 Autor

**Alejandro Rebolledo**
- Email: arebolledo@udd.cl

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📧 Soporte

Para preguntas o problemas, por favor abre un issue en GitHub o contacta al autor.

---

**Nota**: Recuerda configurar tus credenciales de Adafruit IO antes de usar la aplicación.
