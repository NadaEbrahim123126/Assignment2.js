const http = require("http");
const fs = require("fs");
const path = require("path");

const USERS_FILE = path.join(__dirname, "users.json");

// Helper: read users from the JSON file
function readUsers() {
  const data = fs.readFileSync(USERS_FILE, "utf-8");
  return data.trim() ? JSON.parse(data) : [];
}

// Helper: write users to the JSON file
function writeUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// Helper: read the request body and parse it as JSON
function getRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json");

  // POST /user -> add a new user
  if (req.method === "POST" && req.url === "/user") {
    try {
      const { name, age, email } = await getRequestBody(req);

      // Basic validation
      if (!name || !age || !email) {
        res.writeHead(400);
        return res.end(
          JSON.stringify({ message: "name, age and email are required." })
        );
      }

      const users = readUsers();

      // Check if the email already exists
      const emailExists = users.some((u) => u.email === email);
      if (emailExists) {
        res.writeHead(409);
        return res.end(JSON.stringify({ message: "Email already exists." }));
      }

      // Create a new user with an incremental id
      const newId =
        users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;

      const newUser = { id: newId, name, age, email };
      users.push(newUser);
      writeUsers(users);

      res.writeHead(201);
      return res.end(JSON.stringify({ message: "User added successfully." }));
    } catch (err) {
      res.writeHead(400);
      return res.end(JSON.stringify({ message: "Invalid JSON body." }));
    }
  }
// PATCH /user/:id -> update an existing user's name, age, or email
  if (req.method === "PATCH" && req.url.startsWith("/user/")) {
    try {
      const id = Number(req.url.split("/")[2]);
      const updates = await getRequestBody(req);

      const users = readUsers();
      const userIndex = users.findIndex((u) => u.id === id);

      if (userIndex === -1) {
        res.writeHead(404);
        return res.end(JSON.stringify({ message: "User ID not found." }));
      }

      // Only update the fields that were sent (name, age, and/or email)
      const { name, age, email } = updates;
      if (name !== undefined) users[userIndex].name = name;
      if (age !== undefined) users[userIndex].age = age;
      if (email !== undefined) users[userIndex].email = email;

      writeUsers(users);

      res.writeHead(200);
      return res.end(
        JSON.stringify({ message: "User updated successfully." })
      );
    } catch (err) {
      res.writeHead(400);
      return res.end(JSON.stringify({ message: "Invalid JSON body." }));
    }
  }
// DELETE /user/:id -> delete a user by ID
  if (req.method === "DELETE" && req.url.startsWith("/user/")) {
    try {
      const id = Number(req.url.split("/")[2]);

      const users = readUsers();
      const userIndex = users.findIndex((u) => u.id === id);

      if (userIndex === -1) {
        res.writeHead(404);
        return res.end(JSON.stringify({ message: "User ID not found." }));
      }

      users.splice(userIndex, 1);
      writeUsers(users);

      res.writeHead(200);
      return res.end(
        JSON.stringify({ message: "User deleted successfully." })
      );
    } catch (err) {
      res.writeHead(400);
      return res.end(JSON.stringify({ message: "Something went wrong." }));
    }
  }
// GET /user -> get all users
  if (req.method === "GET" && req.url === "/user") {
    try {
      const users = readUsers();
      res.writeHead(200);
      return res.end(JSON.stringify(users));
    } catch (err) {
      res.writeHead(400);
      return res.end(JSON.stringify({ message: "Something went wrong." }));
    }
  }
  // GET /user/:id -> get a single user by ID
  if (req.method === "GET" && req.url.startsWith("/user/")) {
    try {
      const id = Number(req.url.split("/")[2]);

      const users = readUsers();
      const user = users.find((u) => u.id === id);

      if (!user) {
        res.writeHead(404);
        return res.end(JSON.stringify({ message: "User not found." }));
      }

      res.writeHead(200);
      return res.end(JSON.stringify(user));
    } catch (err) {
      res.writeHead(400);
      return res.end(JSON.stringify({ message: "Something went wrong." }));
    }
  }

  res.writeHead(404);
  res.end(JSON.stringify({ message: "Route not found." }));
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


