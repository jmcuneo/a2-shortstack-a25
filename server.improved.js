const { json } = require("stream/consumers")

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
  //{date: "2024-05-20", thing: "lunch", done: true, dayRemaining: 0}, 
]
let ID = 0
const server = http.createServer( function( request,response ) {
  if( request.method === "GET" ) {
    handleGet( request, response )    
  }else if( request.method === "POST" ){
    handlePost( request, response ) 
  } else if(request.method == "DELETE"){
    handleDelete( request, response )
  } else if(request.method == "PUT"){
    handlePUT( request, response )
  }
})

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
    item = JSON.parse(dataString)
    console.log( item )
  
  const today = new Date()
  const dueDate = new Date(item.date)
  if(item.done){
    dayRemaining = "Done"
  } else if(dueDate < today){
    dayRemaining = "Overdue"
  } else {
    const diffTime = Math.abs(dueDate - today)
    dayRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  }
  item.dayRemaining = dayRemaining
  item.id = ID
  ID++
    // ... do something with the data here!!!
    appdata.push( item )
    response.writeHead( 200, "OK", {"Content-Type": "text/plain" })
    response.end(JSON.stringify(appdata) )
  })
}

const handleDelete = function( request, response ) {
  let dataString = ""

  request.on( "data", function( data ) {
      dataString += data 
  })
  request.on( "end", function() {
    item = JSON.parse(dataString)
    console.log( item )
  
    const index = appdata.findIndex(obj => obj.id === item.id);
    if (index !== -1) {
      appdata.splice(index, 1);
    }
    response.writeHead( 200, "OK", {"Content-Type": "text/plain" })
    response.end(JSON.stringify(appdata) )
  })
}

const handlePUT = function( request, response ) {
  const id = parseInt(request.url.split("/").pop());

    const index = appdata.findIndex(obj => obj.id === id);
    if (index !== -1) {
      appdata[index].done = true
      appdata[index].dayRemaining = "Done"
    }
    response.writeHead( 200, "OK", {"Content-Type": "text/plain" })
    response.end(JSON.stringify(appdata) )
  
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
