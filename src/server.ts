import express from "express";

const app = express();

const debugRouter = express.Router();
debugRouter.get("/", (req, res) => {
  res.send("---- welcome!");
});

app.use("/", debugRouter);

const PORT = process.env.PORT || 3213;
app.listen(PORT, () => console.log("---- server is running on:", PORT));
