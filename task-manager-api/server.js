import express from "express";
import taskRouter from "./routes/task.js";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/errorHandler.js"

const app = express();
app.use(express.json());
app.use(logger);

// routing middleware
app.use("/tasks" , taskRouter);
// error handling middleware - implemented right beneath routing
app.use()

const PORT = 1247;

app.listen(PORT , ()=>{
    console.log(`App listening on PORT: ${PORT}`)
})
