import express from "express";
import cors from "cors";
import { DB } from "./database/data.js";
import { entriesRouter } from "./routers/entries-router.js";

// create express application
const app = express();

// respond with plain text "hello world" to a HTTP GET request at route "/"
app.use(cors());
app.use(express.json());

app.use("/entries", entriesRouter);

async function startServer() {
  try {
    await DB.createDBConnection();
    console.log("Connected to MongoDB");

    app.listen(3000, () => {
      console.log("Server listening on port 3000");
    });
  } catch (error) {
    console.error("Failed to connect to MongoDB", error);
    process.exit(1);
  }
}

startServer();