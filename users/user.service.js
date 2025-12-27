const fs = require("fs");

const users = JSON.parse(fs.readFileSync("./users.json", "utf-8"));

const addUsers = (req, res) => {
  let { name, age, email } = req.body;
  let id = users.length + 1;
  let userData = users.find((user) => user.email == email);
  if (!userData) {
    users.push({ id, name, age, email });
    fs.writeFileSync("./users.json", JSON.stringify(users));
    res.json({ message: "user added successfully", users });
  } else {
    res.json("email already exists");
  }
};

const updateUser = (req, res) => {
  let { id } = req.params;
  let userIndex = users.findIndex((user) => user.id == id);
  if (userIndex == -1) {
    res.json("user not found");
  } else {
    let { name, age, email } = req.body;
    name
      ? (users[userIndex].name = name)
      : (users[userIndex].name = users[userIndex].name);
    age
      ? (users[userIndex].age = age)
      : (users[userIndex].age = users[userIndex].age);
    email
      ? (users[userIndex].email = email)
      : (users[userIndex].email = users[userIndex].email);
    fs.writeFileSync("./users.json", JSON.stringify(users));
    res.json({ message: "user updated", users });
  }
};
const deleteUser = (req, res) => {
  let { id } = req.params;
  let userIndex = users.findIndex((user) => user.id == id);
  if (userIndex == -1) {
    res.json("user not found");
  } else {
    users.splice(userIndex, 1);
    fs.writeFileSync("./users.json", JSON.stringify(users));
    res.json({ message: "user deleted", users });
  }
};
const getUserByName = (req, res) => {
  let { name } = req.query;
  let userData = users.find((user) => user.name == name);
  if (!userData) {
    res.json("user name not found");
  } else {
    res.json({ message: "user found", userData });
  }
};
const getAllUsers = (req, res) => {
  res.json({ users });
};
const filterUsers = (req, res) => {
  let age = Number(req.query.age);
  let userData = users.filter((user) => user.age >= age);
  if (userData.length == 0) {
    res.json({ message: "user not found" });
  } else {
    res.json({ message: "user is found", userData });
  }
};
const getUserById = (req, res) => {
  let { id } = req.params;
  let userData = users.find((user) => user.id == id);
  if (!userData) {
    res.json("user not found");
  } else {
    res.json({ message: "user found", userData });
  }
};

module.exports = {
  addUsers,
  updateUser,
  deleteUser,
  getUserByName,
  getAllUsers,
  filterUsers,
  getUserById,
};
