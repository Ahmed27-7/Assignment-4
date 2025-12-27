const express = require("express");
const router = express.Router();
const {
  addUsers,
  updateUser,
  deleteUser,
  getUserByName,
  getAllUsers,
  filterUsers,
  getUserById,
} = require("./user.service");

router.post("/add-user", addUsers);
router.patch("/update-user/:id", updateUser);
router.delete("/delete-user/:id", deleteUser);
router.get("/get-user-by-name", getUserByName);
router.get("/get-all-users", getAllUsers);
router.get("/filter", filterUsers);
router.get("/get-user-by-id/:id", getUserById);

module.exports = router;
