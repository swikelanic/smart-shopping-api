// src/server.ts
import express from "express";
import itemsRouter from "./routes/items.js"; // ✅ add .js extension

const app = express();
const PORT = 5000;

app.use(express.json());
app.use("/items", itemsRouter);

app.listen(PORT, () => {
  console.log(`Smart Shopping API running at http://localhost:${PORT}`);
});
