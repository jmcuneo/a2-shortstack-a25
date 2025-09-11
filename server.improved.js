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
    "assignee": {
      "president": true,
      "vicepresident": false,
      "treasurer": false,
      "secretary": false
    },
    "task": "Schedule weekly meeting",
    "complete": true,
    "partnerTask": false
  },
  { 
    "assignee": {
      "president": false,
      "vicepresident": true,
      "treasurer": false,
      "secretary": false
    },
    "task": "Talk to unruly brother",
    "complete": false,
    "partnerTask": false
  },
  { 
    "assignee": {
      "president": false,
      "vicepresident": true,
      "treasurer": true,
      "secretary": false
    },
    "task": "Complete budget for the year",
    "complete": false,
    "partnerTask": true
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
  } else if (request.url === "/data") {
    response.writeHead(200, { "Content-Type": "application/json" });
    response.end(JSON.stringify(appdata));
  } else{
    sendFile( response, filename )
  }


}

const handlePost = function( request, response ) {
  let dataString = ""

  request.on( "data", function( data ) {
      dataString += data 
  })

  request.on( "end", function() {
    dataJson = JSON.parse( dataString )
    let partnerTaskTracker = 0
    for (const role in dataJson.assignee) {
      if (dataJson.assignee[role]) {
        partnerTaskTracker += 1
      }
    }
    console.log(partnerTaskTracker)
    if (partnerTaskTracker > 1) {
      dataJson.partnerTask = true
    } else {
      dataJson.partnerTask = false
    }

    // console.log( "New Data Received: " )
    // console.log( dataString )
    appdata.push( JSON.parse( dataString ) )

    response.writeHead( 200, "OK", {"Content-Type": "text/plain" })
    response.end("test")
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
