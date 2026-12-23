import express from "express";
import mongoose from "mongoose";
import { loadEnvFile } from "node:process";
import userRoute from "./routes/userRoute.js";
import productRoute from "./routes/productRoute.js";
import { seedInitialProducts } from "./services/productService.js";

loadEnvFile();

const app = express();
app.use(express.json());

const PORT = Number(process.env.PORT);

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);

    console.log("Mongo Connected!");
    
        // seed the products
        await seedInitialProducts();

    app.use("/user", userRoute);
    app.use("/products", productRoute);

    app.listen(PORT, () => {
      console.log(`Server is running at: http://localhost:${PORT}`);
    });
  } catch (err) {
    console.log("Failed to start server:", err);
    process.exit(1);
  }
};

startServer();
