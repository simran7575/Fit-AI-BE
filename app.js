import express from "express";
import { Worker } from "worker_threads";

const app = express();

app.get("/", (req, res) => {

   const worker = new Worker("./worker.js");

   worker.on("message", (data) => {
      console.log("Worker Result:", data);

      res.send(`Result: ${data}`);
   });

   worker.on("error", (err) => {
      console.log(err);
   });

});

app.listen(5000, () => {
   console.log("Server running on port 5000");
});