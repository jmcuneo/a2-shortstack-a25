const http = require("http"),
      fs = require("fs"),
      mime = require("mime"),
      dir = "public/",
      port = 3000

// dataset
let animeList = [
  { title: "Blue Lock", episodes: 38, watched: 38, status: "Completed" },
  { title: "One Piece", episodes: 1100, watched: 154, status: "Watching" },
  { title: "Attack on Titan", episodes: 94, watched: 94, status: "Completed" }
]

// derived fields function
function addDerivedFields(anime) {
  const progress = Math.round((anime.watched / anime.episodes) * 100) || 0
  let category = "Short"
  if (anime.episodes > 50) category = "Long"
  else if (anime.episodes > 20) category = "Medium"

  return { ...anime, progress, category }
}

// server
const server = http.createServer((req, res) => {
  if (req.method === "GET") {
    if (req.url === "/results") {
      const enriched = animeList.map(addDerivedFields)
      res.writeHead(200, { "Content-Type": "application/json" })
      res.end(JSON.stringify(enriched))
    } else {
      handleGet(req, res)
    }
  } else if (req.method === "POST") {
    handlePost(req, res)
  }
})

// serve static files
function handleGet(req, res) {
  const filename = dir + (req.url === "/" ? "index.html" : req.url.slice(1))
  sendFile(res, filename)
}

// handle POST requests
function handlePost(req, res) {
  let dataString = ""
  req.on("data", chunk => { dataString += chunk })
  req.on("end", () => {
    const data = JSON.parse(dataString)

    if (req.url === "/add") {
      animeList.push(data)
    }
    else if (req.url === "/delete") {
      animeList = animeList.filter(a => a.title !== data.title)
    }

    const enriched = animeList.map(addDerivedFields)
    res.writeHead(200, { "Content-Type": "application/json" })
    res.end(JSON.stringify(enriched))
  })
}

// file helper
function sendFile(res, filename) {
  const type = mime.getType(filename)
  fs.readFile(filename, (err, content) => {
    if (err === null) {
      res.writeHead(200, { "Content-Type": type })
      res.end(content)
    } else {
      res.writeHead(404)
      res.end("404 Error: File Not Found")
    }
  })
}

server.listen(process.env.PORT || port)
console.log(`Server running on port ${process.env.PORT || port}`)
