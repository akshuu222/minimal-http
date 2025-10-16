const http = require("http");
const fs = require("fs/promises");
const { pipeline } = require("stream/promises");
class MinimalHttp {
  constructor() {
    this.server = http.createServer();
    this.server.on("request", (req, res) => {
      this.check(req, res)
    })
    this.routes = [];
    this.middlewares = []
  }

  beforeEach(callback) {
    this.middlewares.push(callback)
  }

  route(path, method, callback) {
    this.routes.push({ method, path, callback })
  }
  check(req, res) {
    let routeFunction = null;
    for (let i = 0; i < this.routes.length; i++) {
      const { path, method } = this.routes[i];
      if (req.method === method && req.url === path) {
        routeFunction = this.routes[i];
        this.addMoreMethod(res);
        break;
      }
    }
    if (routeFunction === null) {
      res.statusCode = 404;
      res.setHeader("Content-Type", "text/plain");
      res.end(Buffer.from("Not Found"));
    } else {
      // run all middleware function before we run the corresponding route function
      function recursivelyCallMiddleware(middlewares, i, req, res, routeFunction) {
        if (i === middlewares.length) {
          routeFunction(req, res);
          return
        }
        middlewares[i](req, res, () => {
          recursivelyCallMiddleware(middlewares, i + 1, req, res, routeFunction);
        });
      }
      recursivelyCallMiddleware(this.middlewares, 0, req, res, routeFunction.callback)
    }
  }

  addMoreMethod(res) {
    res.status = function (code) {
      res.statusCode = code;
      return res
    }
    res.sendFile = async function (fileName, mediaType, callback = function () { }) {
      try {
        res.setHeader("Content-Type", mediaType);
        const fd = await fs.open(fileName, "r");
        const readStream = fd.createReadStream();
        await pipeline(readStream, res);
        callback()
      } catch (error) {
        console.log("came", error);
        callback(error)
      }
    }
    res.json = function (obj) {
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(obj));
    }
  }

  listen(PORT, callback) {
    this.server.listen(PORT, callback);
  }
}

module.exports = MinimalHttp
