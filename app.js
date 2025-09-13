const express = require("express");
const app = express();
const path = require("path");

// Importar rutas
const mainRoutes = require("./routes/mainRoutes");
const gameRoutes = require("./routes/gameRoutes");

// Middleware para parsear datos del formulario
app.use(express.urlencoded({ extended: true }));

// Configurar motor de vistas EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Servir archivos estáticos desde /public
app.use(express.static(path.join(__dirname, "public")));

app.use("/", mainRoutes);
app.use("/games", gameRoutes);

// Middleware 404 personalizado (cuando no se encuentra la ruta)
app.use((req, res, next) => {
  res.status(404).render("notFound", { url: req.originalUrl });
});

// Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
