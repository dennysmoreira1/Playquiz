# 🎯 PlayQuiz - Practica Frontend & Backend

Una aplicación interactiva de quiz para practicar conocimientos de desarrollo web frontend y backend.

## ✨ Características

- 🎨 Interfaz moderna y responsiva con Tailwind CSS
- 📚 200 preguntas (100 frontend + 100 backend)
- 🎲 10 preguntas aleatorias por sesión
- ✅ Feedback inmediato sobre respuestas
- 📊 Resumen detallado al finalizar
- 🔄 Reinicio rápido para practicar más

## 🚀 Cómo ejecutar

### Instalación

```bash
npm install
```

### Modo desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Construir para producción

```bash
npm run build
```

### Vista previa de producción

```bash
npm run preview
```

## 📁 Estructura del proyecto

```
playquiz/
├── public/
│   └── questions.json      # 200 preguntas de quiz
├── src/
│   ├── components/
│   │   ├── Quiz.jsx        # Lógica principal del quiz
│   │   └── QuestionCard.jsx # Tarjeta de pregunta
│   ├── App.jsx             # Componente principal
│   ├── main.jsx            # Punto de entrada
│   └── index.css           # Estilos globales
└── package.json
```

## 🎮 Cómo usar

1. Al abrir la aplicación, elige entre **Frontend** o **Backend**
2. Responde las 10 preguntas que aparecen
3. Verás feedback inmediato si tu respuesta es correcta o incorrecta
4. Al finalizar, verás tu puntaje y un resumen de todas las respuestas
5. Puedes reintentar con nuevas preguntas o cambiar de categoría

## 🛠️ Tecnologías

- **React 18** - Framework de UI
- **Vite** - Build tool
- **Tailwind CSS** - Framework de estilos
- **JavaScript ES6+** - Lenguaje de programación

## 📝 Temas de las preguntas

### Frontend
- HTML, CSS, JavaScript
- React (hooks, componentes, estado)
- DOM, eventos, APIs del navegador
- Frameworks y herramientas (Webpack, Babel, Vite)
- Diseño responsivo y accesibilidad

### Backend
- Node.js y Express
- Bases de datos (SQL y NoSQL)
- APIs REST y GraphQL
- Autenticación y seguridad
- DevOps y deployment

## 📄 Licencia

Proyecto educativo de código abierto.

