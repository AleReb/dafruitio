# Monitor de Falanges - GitHub Pages

🌐 **Demo en vivo**: [https://TU_USUARIO.github.io/monitor-falanges](https://TU_USUARIO.github.io/monitor-falanges)

Dashboard web interactivo para visualizar en tiempo real el estado de pulsadores en falanges de dedos, utilizando datos de Adafruit IO. **Versión web lista para GitHub Pages** - no requiere instalación local.

![Monitor de Falanges](https://img.shields.io/badge/Status-Funcional-success)
![License](https://img.shields.io/badge/License-CC%20BY--NC%204.0-blue)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Ready-brightgreen)

## 🌐 Uso Web (GitHub Pages)

### Acceso Directo

1. Visita la página web: `https://TU_USUARIO.github.io/monitor-falanges`
2. Ingresa tus credenciales de Adafruit IO
3. ¡Listo! El dashboard cargará automáticamente

### Credenciales

Al abrir la aplicación web, verás un formulario de login donde debes ingresar:
- **Usuario de Adafruit IO**: Tu nombre de usuario
- **Clave API**: Tu Active Key de Adafruit IO

Las credenciales se guardan localmente en tu navegador (localStorage) para futuras visitas.

## 📋 Descripción

Aplicación web que monitorea el estado de **12 pulsadores** distribuidos en **4 dedos** (índice, medio, anular y pequeño), con **3 falanges por dedo**. Los datos se obtienen de 4 feeds independientes en Adafruit IO y se visualizan mediante:

- **Tarjetas interactivas** con código de colores por dedo
- **Gráfico de líneas** con 12 datasets (stepped lines para datos binarios)
- **Indicadores visuales** que brillan en verde cuando un pulsador está activo
- **Filtros de tiempo** (24h, 7d, 30d, todo)

## ✨ Características

- 🌐 **Acceso web directo** - Sin instalación necesaria
- 🔐 **Login seguro** - Credenciales guardadas localmente
- 🖐️ **4 dedos monitoreados**: Índice, Medio, Anular, Pequeño
- 📊 **Visualización en tiempo real** de 12 pulsadores
- 🎨 **Diseño moderno** con tema oscuro y glassmorphism
- 📈 **Gráfico interactivo** con Chart.js
- ⏱️ **Filtrado por rangos de tiempo**
- 🔄 **Actualización manual** de datos
- 📱 **Diseño responsive**

## 🚀 Despliegue en GitHub Pages

### Opción 1: Desde GitHub Web

1. **Sube el proyecto a GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Monitor de Falanges Web"
   git remote add origin https://github.com/TU_USUARIO/monitor-falanges.git
   git branch -M main
   git push -u origin main
   ```

2. **Activa GitHub Pages**
   - Ve a tu repositorio en GitHub
   - Click en "Settings" → "Pages"
   - En "Source", selecciona "main" branch
   - Click en "Save"
   - Espera unos minutos

3. **Accede a tu dashboard**
   - URL: `https://TU_USUARIO.github.io/monitor-falanges`

### Opción 2: Usando GitHub CLI

```bash
# Crear repositorio y subir
gh repo create monitor-falanges --public --source=. --push

# Activar GitHub Pages
gh api repos/TU_USUARIO/monitor-falanges/pages -X POST -f source[branch]=main
```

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

### Feeds Requeridos

| Feed | Dedo | Ejemplo |
|------|------|---------|
| `indice` | Índice | "0,1,1" |
| `medio` | Medio | "1,0,1" |
| `anular` | Anular | "1,1,0" |
| `peque` | Pequeño | "0,0,1" |

## 🎨 Estructura del Proyecto

```
monitor-falanges/
├── index-web.html  # Página principal con login modal
├── app-web.js      # Lógica con autenticación
├── index.css       # Estilos compartidos
├── README-WEB.md   # Esta documentación
└── LICENSE         # Licencia CC BY-NC 4.0
```

## 💻 Uso Local (Opcional)

Si prefieres ejecutar localmente:

```bash
# Clonar repositorio
git clone https://github.com/TU_USUARIO/monitor-falanges.git
cd monitor-falanges

# Abrir con servidor local (recomendado)
python -m http.server 8000
# O usar Live Server en VS Code

# Abrir en navegador
# http://localhost:8000/index-web.html
```

## 🔒 Seguridad

- ✅ Las credenciales se almacenan **solo en tu navegador** (localStorage)
- ✅ No se envían a ningún servidor externo
- ✅ Comunicación directa con Adafruit IO API
- ⚠️ No compartas tu pantalla mientras tus credenciales están visibles
- ⚠️ Usa HTTPS siempre que sea posible

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura
- **CSS3** - Diseño y animaciones
- **JavaScript (Vanilla)** - Lógica de aplicación
- **Chart.js 4.4.0** - Visualización de gráficos
- **Adafruit IO REST API** - Fuente de datos
- **Google Fonts (Inter)** - Tipografía
- **localStorage API** - Almacenamiento de credenciales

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

**El usuario asume toda la responsabilidad** al utilizar este código y proporcionar sus credenciales de Adafruit IO.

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

**🌐 Accede al dashboard**: [https://TU_USUARIO.github.io/monitor-falanges](https://TU_USUARIO.github.io/monitor-falanges)
