import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import "./src/config/dotenvConfig.js"; // Cargar variables de entorno
import emailRoutes from "./src/routes/emailRoutes.js";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Rutas
app.use("/send-email", emailRoutes);

// Inicia el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
