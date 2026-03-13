import express from "express";
import path from "path";
import cors from "cors";
import bodyParser from "body-parser";

import { connectMongo } from "./lib/mongo";
import { shoppingRoutes } from "./routes/shoppingRoutes";

const app = express();

connectMongo();

app.use(cors());
app.use(bodyParser.json());

app.use(express.static(path.join(__dirname, "views")));

app.use("/shoppingitems", shoppingRoutes);

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});