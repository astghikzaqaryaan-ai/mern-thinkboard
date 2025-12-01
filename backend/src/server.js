import express from "express";  //package imports
const app = express();
import cors from "cors"
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import connectCloudinary from "./config/cloudinary.js"
import { rateLimiter } from "./middleware/rateLimiter.js";
import { logger } from "./middleware/logger.js"
import cookieParser from "cookie-parser"
import errorHandler from "./middleware/errorHandler.js";
import { corsOptions } from "../config/corsOptions.js";
import compression from "compression";
import hpp from "hpp";
import helmet from "helmet"
import mongoSanitize from "express-mongo-sanitize";
import xss from "xss-clean";


import publicRoutes from "./routes/publicRoutes.js";
import bookRoutes from "./routes/bookRoutes.js"
import favRoutes from "./routes/favRoutes.js"
import categoryRoutes from "./routes/categoryRoutes.js"
import notesRoutes from "./routes/notesRoutes.js";
import authRoutes from "./routes/authRoutes.js";    //local imports
import userRoutes from "./routes/userRoutes.js"



dotenv.config();


const PORT = process.env.PORT || 5001;


app.use(express.json({ limit: "10kb" }));

app.use(cookieParser());

app.use(cors(corsOptions));

app.use(helmet());

app.use(compression());

app.use(hpp());

app.use(mongoSanitize());

app.use(xss());

app.use(rateLimiter);

app.use(logger)

app.use("/api/", publicRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/favorites", favRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/users", userRoutes);

app.use(errorHandler);

connectDB().then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log("Server started on PORT:", PORT)
  });
})

connectCloudinary()








