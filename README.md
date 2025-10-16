# MinimalHttp

A lightweight Node.js HTTP server framework inspired by Express.  
It provides basic routing, middleware support, and convenient response methods like `res.json` and `res.sendFile`.

---

## Features

- Simple routing with `GET`, `POST`, etc.
- Middleware support (`beforeEach`)
- `res.status()` to set HTTP status codes
- `res.json()` to send JSON responses
- `res.sendFile()` to send static files
- Minimal and dependency-free

---

## Installation

```bash
npm install minimal-http
```

## Usage

```javascript
const MinimalHttp = require("minimal-http");
const path = require("path");

const app = new MinimalHttp();

// Middleware example
app.beforeEach((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Routes
app.route("/", "GET", (req, res) => {
  res.status(200).json({ message: "Hello, world!" });
});

app.route("/file", "GET", (req, res) => {
  res.sendFile(path.join(__dirname, "example.txt"), "text/plain");
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
```

### API

`beforeEach(callback)`

Registers a middleware function that runs before every route handler.

**Callback Signature:**

```javascript
(req, res, next) => { ... }
```
Call `next()` to continue to the next middleware or route handler.

***

`route(path, method, callback)`

Registers a route with the given HTTP method and handler.

* path – URL path (e.g., /users)
* method – HTTP method (e.g., "GET", "POST")
* callback – Route handler (req, res) => { ... }

***

`res.json(obj)`

Sends a JSON response.

```javascript
res.json({ message: "Hello, JSON!" });
```
***
`res.sendFile(filePath, mediaType, callback)`

Sends a file as a response.

`filePath` – path to the file
`mediaType` – MIME type of the file (e.g., `"text/plain"`, `"image/png"`)
`callback` – optional callback `(error) => { ... }`

```javascript
res.sendFile("./example.txt", "text/plain", (err) => {
  if (err) console.error(err);
});
```

***

`listen(PORT, callback)`

Starts the server on the specified port.

```javascript
app.listen(3000, () => console.log("Server started on port 3000"));
```

## Example Project Structure

```javascript
.
├── index.js
├── example.txt
└── package.json

```

