import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import calculateRoute from "./routes/calculate.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/api/calculate", calculateRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
