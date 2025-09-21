import express from "express";  //package imports
import cors from "cors"
import dotenv from "dotenv";

import notesRoutes from "./routes/notesRoutes.js";  //local imports
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;


app.use(express.json()); //acces to json bodies: req.body
app.use(cors({
  origin: "http://localhost:5173",
}))
app.use(rateLimiter);

// app.use((req,res,next) => {
//    console.log(`Request method is ${req.method} & Req URI ${req.url} ` );
//    next()
// })

app.use("/api/notes", notesRoutes);

connectDB().then(()=> {
  app.listen(PORT, () => {
    console.log("Server started on PORT:",PORT)
});
})







