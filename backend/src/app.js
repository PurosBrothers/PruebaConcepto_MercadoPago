import express from "express";
import cors from "cors";
import paymentRoutes from "./routes/payment.routes.js";
import dotenv from "dotenv";


dotenv.config();

const app = express();

app.use(cors({
  origin: "*", // o "http://26.241.159.175:3000" para ser más estricto
  methods: ["GET", "POST"],
}));
app.use(express.json());

app.use("/api/payments", paymentRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});