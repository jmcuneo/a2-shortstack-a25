const http = require( "http" ),
      fs   = require( "fs" ),
      // IMPORTANT: you must run `npm install` in the directory for this assignment
      // to install the mime library if you"re testing this on your local machine.
      // However, Glitch will install it automatically by looking in your package.json
      // file.
      mime = require( "mime" ),
      dir  = "public/",
      port = 3000

//I am in my Jojo's Bizarre adventure phase
const appdata = [
  { "name": "Joeseph Joestar", "btitle": "Battle Tendency", "checkeddate": "2025-09-01", "returndate": "2025-09-03"},
  { "name": "Jotaro Kujo", "btitle": "Stardust Crusaders", "checkeddate": "2025-09-03", "returndate": "2025-09-08" },
  { "name": "Giorno Giovanna", "btitle": "Golden Wind", "checkeddate": "2025-09-08", "returndate": "2025-09-10" }
]

const server = http.createServer( function( request,response ) {
  if( request.method === "GET" ) {
    if(request.url === "/getdata") {
      response.writeHead(200, {"Content-Type": "application/json"})
      response.end(JSON.stringify(appdata))
    } else {
      handleGet( request, response )
    }    
  }else if( request.method === "POST" ){
    if (request.url === "/submit") {
      handlePost( request, response ) 
    }
    else if (request.url === "/delete") {
      handleDelete( request, response ) 
    }
  }

})

//if delete post is recieved 
  const handleDelete = function(request,response) {
    let dataString = ""

    request.on("data", function(data) {
      dataString += data
    })

    request.on( "end", function() {
    const parsedjson = JSON.parse(dataString)
    const index = parsedjson.index

    if (index >= 0 && index < appdata.length) {
      appdata.splice(index, 1)
    }

    response.writeHead( 200, "OK", {"Content-Type": "text/plain" })
    response.end(JSON.stringify(appdata))
    })
  
  }

const handleGet = function( request, response ) {
  const filename = dir + request.url.slice( 1 ) 

  if( request.url === "/" ) {
    sendFile( response, "public/index.html" )
  }else{
    sendFile( response, filename )
  }
}

const handlePost = function( request, response ) {
  let dataString = ""

  request.on( "data", function( data ) {
      dataString += data 
  })

  request.on( "end", function() {
    parsedjson = JSON.parse(dataString)
    console.log("Recieved:", parsedjson)

    //modify data here

    //Subtracting the two dates to see how long the book was checked out
    const checkedout = new Date(parsedjson.checkeddate)
    const returned = new Date(parsedjson.returndate)

    const subtractdates = returned - checkedout
    const countdays = subtractdates / (1000 * 60 * 60 * 24)

    const results = {
      name: parsedjson.name,
      btitle: parsedjson.btitle,
      checkeddate: parsedjson.checkeddate,
      returndate: parsedjson.returndate,
      dayscheckedout: countdays
    }

    appdata.push(results)

    response.writeHead( 200, "OK", {"Content-Type": "text/plain" })
    response.end(JSON.stringify(results))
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
