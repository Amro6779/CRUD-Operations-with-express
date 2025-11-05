const fs = require("node:fs/promises");
const path = require("node:path");
const express = require("express");
const app = express();
const port = 3000;
app.use(express.json());

app.post("/addUser", async (req, res, next) => {
  try {
    const { id, name, email, password, age } = req.body;
    console.log({ id, name, email, password, age });

    let usersFile = await fs.readFile(path.resolve("./users.json"));
    let users = JSON.parse(usersFile);
    let user = users.find((ele) => ele.email === email);

    if (user) {
      return res.status(409).json({ message: "email already exists" });
    } else {
      users.push({ id, name, email, password, age });
      await fs.writeFile(path.resolve("./users.json"), JSON.stringify(users));

      return res.status(201).json({ message: "user created successfully" });
    }
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.put("/updateUser/:id", async (req, res, next) => {
  try {
    const userId = req.params.id;
    const updatedData = req.body;

    let usersFile = await fs.readFile(path.resolve("./users.json"));
    let users = JSON.parse(usersFile);
    let user = users.findIndex((ele) => ele.id == userId);

    if (user !== -1) {
      users[user] = { ...users[user], ...updatedData };
      await fs.writeFile(path.resolve("./users.json"), JSON.stringify(users));
      return res.status(200).json({ message: "User updated successfully" });
    } else {
      return res.status(404).json({ message: "User ID not found" });
    }
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.delete("/deleteUser{/:id}", async (req, res, next) => {
  try {
    const userId = req.params.id;

    let usersFile = await fs.readFile(path.resolve("./users.json"));
    let users = JSON.parse(usersFile);
    let user = users.findIndex((ele) => ele.id == userId);

    if (user !== -1) {
      users.splice(user, 1);
      await fs.writeFile(path.resolve("./users.json"), JSON.stringify(users));
      return res.status(200).json({ message: "user deleted successfully" });
    } else {
      return res.status(404).json({ message: "user id not found" });
    }
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.get("/user/getByName", async (req, res, next) => {
  try {
    const usersFile = await fs.readFile(path.resolve("./users.json"));
    const users = JSON.parse(usersFile);
    const { name } = req.query;
    const user = users.find((ele) => ele.name === name);

    return user
      ? res.status(200).json({ user })
      : res.status(404).json({ message: "user not found" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.get("/users", async (req, res, next) => {
  try {
    const usersFile = await fs.readFile(path.resolve("./users.json"));
    const users = JSON.parse(usersFile);
    return res.status(200).json({ users });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.get("/user/filter", async (req, res, next) => {
  try {
    const minAge = parseInt(req.query.minAge);
    const usersFile = await fs.readFile(path.resolve("./users.json"));
    const users = JSON.parse(usersFile);
    const user = users.filter((ele) => ele.age >= minAge);

    return user.length === 0
      ? res.status(404).json({ message: "user not found" })
      : res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.get("/user/getById/:id", async (req, res, next) => {
  try {
    const userId = req.params.id;
    const usersFile = await fs.readFile(path.resolve("./users.json"));
    const users = JSON.parse(usersFile);
    const user = users.find((ele) => ele.id == userId);

    return user ? res.status(200).json({ user }) : res.status(404).json({ message: "user id not found" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.get("/", (req, res) => res.json({ message: "hello World" }));
app.listen(port, () => console.log(`example app listening on port ${port}`));
