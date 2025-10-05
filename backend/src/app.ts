import path from "path";
import { errors } from "celebrate";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import productsRouter from "./routes/product";
import orderRouter from "./routes/order";
import errorHandler from "./middlewares/error-handler";
import NotFoundError from "./errors/not-found-error";
import { requestLogger, errorLogger } from "./middlewares/logger";

const app = express();
app.use(cors());
app.use(requestLogger);
const PORT = process.env.PORT || 3000;
mongoose.connect("mongodb://localhost:27017/weblarek");

app.use(express.json());
app.use("/product", productsRouter);
app.use("/order", orderRouter);
app.all("*", (req, res, next) => {
  next(new NotFoundError(`Маршрут ${req.method} ${req.originalUrl} не найден`));
});

app.use(errorLogger);
app.use(errors());

app.use(errorHandler);

app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || "development"}`);
});

export default app;
