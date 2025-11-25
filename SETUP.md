# Configuración de Credenciales

⚠️ **IMPORTANTE**: Antes de subir este proyecto a GitHub, asegúrate de seguir estos pasos:

## 1. Proteger tus Credenciales

Las credenciales de Adafruit IO están actualmente en el archivo `app.js`. Tienes dos opciones:

### Opción A: Usar Variables de Entorno (Recomendado para producción)

1. Crea un archivo `.env` (no lo subas a GitHub):
   ```
   ADAFRUIT_IO_USERNAME=tu_usuario
   ADAFRUIT_IO_KEY=tu_clave
   ```

2. Añade `.env` a tu `.gitignore`

3. Modifica `app.js` para leer las variables

### Opción B: Instrucciones en README (Más simple)

Deja el código como está pero con valores de ejemplo en `app.js`:

```javascript
// Reemplaza con tus credenciales de Adafruit IO
const ADAFRUIT_IO_USERNAME = "tu_usuario";
const ADAFRUIT_IO_KEY = "tu_clave_api";
```

## 2. Crear .gitignore

Crea un archivo `.gitignore` con:

```
# Credenciales
.env
config.js

# Sistema
.DS_Store
Thumbs.db

# Editores
.vscode/
.idea/
*.swp
*.swo
```

## 3. Subir a GitHub

```bash
# Inicializar repositorio
git init

# Añadir archivos
git add .

# Primer commit
git commit -m "Initial commit: Monitor de Falanges"

# Conectar con GitHub
git remote add origin https://github.com/tu-usuario/monitor-falanges.git

# Subir
git push -u origin main
```

## 4. Documentar en README

Asegúrate de que el README incluya instrucciones claras sobre cómo configurar las credenciales.

---

**Nota**: Este archivo es solo informativo y no debe subirse a GitHub.
