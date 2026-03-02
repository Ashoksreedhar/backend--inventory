import express from "express"
import dotenv from "dotenv"
import errorHandler from "./middleware/errorHandlers.js";
import itemsRouter from "./routes/itemsRouter.js"

dotenv.config();
const app = express();

app.use(express.json());
// const PORT = process.env.PORT || 5000;

app.use("/api/products",itemsRouter);
app.use(errorHandler);

app.listen(process.env.PORT, () => {
    console.log(`server started at PORT ${process.env.PORT}`);
})



