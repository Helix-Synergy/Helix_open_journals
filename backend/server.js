const express=require("express");
const app=express();
const cors=require("cors")
const dotenv=require("dotenv")
dotenv.config();
const JournalsRouter=require("./router/journalsrouter")
const ConnectionDB=require("./config/db")
// routes
app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/form",JournalsRouter)
const VisitorRouter = require("./router/visitorRouter");
app.use("/visitor", VisitorRouter);
// Server
const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    await ConnectionDB();
    app.listen(PORT, () => console.log(`The server is running on port ${PORT}`));
  } catch (error) {
    console.error("Database connection failed; server not started:", error.message);
    process.exit(1);
  }
}

startServer();