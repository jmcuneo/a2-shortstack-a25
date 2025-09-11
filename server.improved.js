
const http = require("http"),
      fs = require("fs"),
      // IMPORTANT: you must run `npm install` in the directory for this assignment
      // to install the mime library if you"re testing this on your local machine.
      // However, Glitch will install it automatically by looking in your package.json
      // file.
      mime = require("mime"),
      dir = "public/",
      port = 3000;


const appdata = []


let nextId = 0


const server = http.createServer((request, response) => {
    if (request.method === "GET") {
        handleGet(request, response)
    } else if (request.method === "POST") {
        handlePost(request, response)
    }
    else if (request.method === "PUT") {
    handlePut(request, response)
  } else if (request.method === "DELETE") {
    handleDelete(request, response)
  }
})

const handleGet = function(request, response) {
  const filename = dir + request.url.slice(1)
    if (request.url === "/") {
        sendFile(response, "public/index.html")
    } 
    else {
        
        sendFile(response, filename)
    }
}


const handlePost= function(request, response) {
    let dataString = ""

    request.on("data", function(data){
       dataString += data
    })

    request.on("end", function () {
   const data = JSON.parse(dataString);
    console.log(data)
            data.id = nextId++

         
            if (data.wins !== undefined && data.losses !== undefined) {
                data.record = `${data.wins}-${data.losses}`
            }

            appdata.push(data);

            console.log("Received wrestler:", data)

          
            response.writeHead(200, { "Content-Type": "application/json"})
            response.end(JSON.stringify(appdata))

        })
}
const handlePut = function(request, response) {
    let dataString = ""
    request.on("data", function(data){
       dataString += data;
    });
    
    request.on("end", function () {
        const data = JSON.parse(dataString); 

       
        const id = parseInt(request.url.split("/")[2], 10)

        const index = appdata.findIndex(wrestler => wrestler.id === id)
        if (index === -1) {
            response.writeHead(404, { "Content-Type": "application/json" })
            response.end(JSON.stringify({ error: "Wrestler not found" }))
            return;
        }

        // Update the wrestler data
        appdata[index] = data;

        // Update record
        if (data.wins !== undefined && data.losses !== undefined) {
            appdata[index].record = `${data.wins}-${data.losses}`
        }

        console.log("Edited wrestler:", data)

        response.writeHead(200, { "Content-Type": "application/json" })
        response.end(JSON.stringify(appdata))
    });
}

const handleDelete = function(request, response) {
    const id = parseInt(request.url.split("/")[2]); 

    const index = appdata.findIndex(wrestler => wrestler.id === id)

    appdata.splice(index, 1)

    response.writeHead(200, { "Content-Type": "application/json" })
    response.end(JSON.stringify(appdata));
}

const sendFile= function(response, filename) {
    const type = mime.getType(filename);
    fs.readFile( filename, function( err, content ) {


     if( err === null ) {

    
       response.writeHeader( 200, { "Content-Type": type })
       response.end( content )

     }else{

       response.writeHeader( 404 )
       response.end( "404 Error: File Not Found" )

     }
   })
}


server.listen(process.env.PORT || port)

