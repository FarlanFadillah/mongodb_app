import "dotenv/config";
import express from "express";
import morgan from "morgan";
import cors from "cors";
import mongoose from "mongoose";

// Routes
import userRouter from "./modules/users/users.route.mjs";
import { globalErrorHandler } from "./middlewares/errors.middleware.mjs";

mongoose
    .connect(process.env.DB_STRING, {
        autoCreate: true,
    })
    .then(() => {
        console.log(`MongoDB Connected on port ${process.env.DB_STRING}`);
    });

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(cors());

app.use("/api/v1/auth", userRouter);

// Global eror handler
app.use(globalErrorHandler);

app.listen(process.env.PORT, (err) => {
    if (err) console.log(err);
    else console.log(`Server run on port http://localhost:${process.env.PORT}`);
});
