const express = require("express");
const fs = require("fs");
const useRouter = require("./users/user.controller.js");
const app = express();

app.use(express.json());
app.use("/user", useRouter);
app.listen(3000, () => {
  console.log("server is running on port 3000");
});
