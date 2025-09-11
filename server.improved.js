const http = require("http"),
  fs = require("fs"),
  // IMPORTANT: you must run `npm install` in the directory for this assignment
  // to install the mime library if you"re testing this on your local machine.
  // However, Glitch will install it automatically by looking in your package.json
  // file.
  mime = require("mime"),
  dir = "public/",
  port = 10000

const tasks = []

const server = http.createServer(function (request, response) {
  if (request.method === "GET") {
    handleGet(request, response)
  } else if (request.method === "POST") {
    handlePost(request, response)
  }
})

const handleGet = function (request, response) {
  if (request.url === "/") {
    sendFile(response, "public/index.html")
  } else if (request.url === "/results") {
    response.writeHead(200, { "Content-Type": "application/json" })
    response.end(JSON.stringify(tasks))
  } else {
    const filename = dir + request.url.slice(1)
    sendFile(response, filename)
  }
}

const handlePost = function (request, response) {
  let dataString = ""

  request.on("data", function (data) {
    dataString += data
  })

  request.on("end", function () {
    if (request.url === "/submit") {
      const { task, priority } = JSON.parse(dataString)
      const creation = new Date().toLocaleDateString()

      let deadline = new Date(creation)
      if (priority === "high") {
        deadline.setDate(deadline.getDate() + 1)
      } else if (priority === "medium") {
        deadline.setDate(deadline.getDate() + 2)
      } else if (priority === "low") {
        deadline.setDate(deadline.getDate() + 3)
      }

      deadline = deadline.toLocaleDateString()

      tasks.push({ task, priority, creation, deadline })

      response.writeHead(200, "OK", { "Content-Type": "text/plain" })
      response.end("added")
    } else if (request.url === "/delete") {
      const { index } = JSON.parse(dataString)
      tasks.splice(index, 1)
      response.writeHead(200, "OK", { "Content-Type": "text/plain" })
      response.end("deleted")
    } else if (request.url === "/modify") {
      const { i, newTask, newPriority } = JSON.parse(dataString)

      tasks[i].task = newTask
      tasks[i].priority = newPriority

      let creation = new Date(tasks[i].creation)
      let deadline = new Date(creation)

      if (newPriority === "high") {
        deadline.setDate(deadline.getDate() + 1)
      } else if (newPriority === "medium") {
        deadline.setDate(deadline.getDate() + 2)
      } else if (newPriority === "low") {
        deadline.setDate(deadline.getDate() + 3)
      }

      tasks[i].deadline = deadline.toLocaleDateString()

      response.writeHead(200, "OK", { "Content-Type": "text/plain" })
      response.end("modified")
    }
    console.log(JSON.parse(dataString))
  })
}

const sendFile = function (response, filename) {
  const type = mime.getType(filename)

  fs.readFile(filename, function (err, content) {

    // if the error = null, then we"ve loaded the file successfully
    if (err === null) {

      // status code: https://httpstatuses.com
      response.writeHeader(200, { "Content-Type": type })
      response.end(content)

    } else {

      // file not found, error code 404
      response.writeHeader(404)
      response.end("404 Error: File Not Found")

    }
  })
}

server.listen(process.env.PORT || port)
