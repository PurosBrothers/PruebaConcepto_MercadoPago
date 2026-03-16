import "./config/env.config.js";
import express from "express";
import paymentRoutes from "./routes/payment.routes.js";
import config from "./config/env.config.js";

const app = express();
app.use(express.json());

app.use("/payments", paymentRoutes);

app.listen(config.port, () => {
  console.log(`Servidor corriendo en puerto ${config.port}`);
});