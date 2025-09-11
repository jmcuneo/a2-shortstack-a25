const http = require( "http" ),
      fs   = require( "fs" ),
      // IMPORTANT: you must run `npm install` in the directory for this assignment
      // to install the mime library if you"re testing this on your local machine.
      // However, Glitch will install it automatically by looking in your package.json
      // file.
      mime = require( "mime" ),
      dir  = "public/",
      port = 3000

const appdata = [
  {
    yourname: "Alice Johnson",
    event: "Concert",
    numAdditional: 2,
    totalGuests: 3,
    phoneNumber: "555-123-4567",
    emailAddress: "alice@example.com"
  },
  {
    yourname: "Brian Smith",
    event: "Festival",
    numAdditional: 0,
    totalGuests: 1,
    phoneNumber: "555-987-6543",
    emailAddress: "brian@example.com"
  },
  {
    yourname: "Catherine Lee",
    event: "Afterparty",
    numAdditional: 1,
    totalGuests: 2,
    phoneNumber: "555-555-1212",
    emailAddress: "catherine@example.com"
  }
]

const server = http.createServer( function( request,response ) {
  if( request.method === "GET" ) {
    handleGet( request, response )    
  }else if( request.method === "POST" ){
    handlePost( request, response ) 
  }
})

const handleGet = function( request, response ) {
  const filename = dir + request.url.slice( 1 ) 

  if( request.url === "/" ) {
    sendFile( response, "public/index.html" )
  }else if( request.url === "/results" ) {
    response.writeHead(200, { "Content-Type": "application/json" })
    response.end(JSON.stringify(appdata))
  }else{
    sendFile( response, filename )
  }
}

const handlePost = function(request, response) {
  let dataString = ""

  request.on("data", function(data) {
    dataString += data
  })

  request.on("end", function() {
    let message
    try {
      message = JSON.parse(dataString)
    } catch (e) {
      message = {}
    }

    if (request.url === "/submit") {
      const totalGuests = (parseInt(message.numAdditional) || 0) + 1
      const record = { ...message, totalGuests }
      appdata.push(record)
      response.writeHead(200, { "Content-Type": "application/json" })
      response.end(JSON.stringify(appdata))
    } else if (request.url === "/edit") {
      const totalGuests = (parseInt(message.updated.numAdditional) || 0) + 1
      appdata[message.index] = { ...message.updated, totalGuests }
      response.writeHead(200, { "Content-Type": "application/json" })
      response.end(JSON.stringify(appdata))
    } else if (request.url === "/delete") {
      appdata.splice(message.index, 1)
      response.writeHead(200, { "Content-Type": "application/json" })
      response.end(JSON.stringify(appdata))
    } else {
      response.writeHead(404)
      response.end("Unknown POST endpoint")
    }
  })
}


const sendFile = function( response, filename ) {
   const type = mime.getType( filename ) 

   fs.readFile( filename, function( err, content ) {

     // if the error = null, then we"ve loaded the file successfully
     if( err === null ) {

       // status code: https://httpstatuses.com
       response.writeHeader( 200, { "Content-Type": type })
       response.end( content )

     }else{

       // file not found, error code 404
       response.writeHeader( 404 )
       response.end( "404 Error: File Not Found" )

     }
   })
}

server.listen( process.env.PORT || port )
