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
  { "record": "pacman", "year": 2007, "holder": "Leona Zwart", "currentlyHeld": true },
  { "record": "galaga", "year": 2006, "holder": "Alex Olsen", "currentlyHeld": true },
  { "record": "snake", "year": 2006, "holder": "Valerie Bellefontaine", "currentlyHeld": true} 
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
  }else if (request.url === "/data") {
    response.writeHead(200, { "Content-Type": "application/json"})
    response.end(JSON.stringify(appdata))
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
    console.log( JSON.parse( dataString ) )

    if(request.url === "/submit") {
      try {
        const newRecord = JSON.parse(dataString)
        newRecord.year = Number(newRecord.year)
        newRecord.currentlyHeld = false
        appdata.forEach(record => {
          if ((newRecord.record === record.record) && (newRecord.year >= record.year) && (record.currentlyHeld === true)) {
            newRecord.currentlyHeld = true
            record.currentlyHeld = false
          }
        });

        appdata.push(newRecord)
        console.log("New:", appdata)

        response.writeHead(200, {"Content-Type": "text/plain"})
        response.end("Record added!")
      } catch (err) {
        console.error("JSON Parsing Error:", err)
        response.writeHead(400, {"Content-Type": "text/plain"})
        response.end("Invalid JSON")
      }
    }

    if(request.url === "/expunge") {
      try {
        const newRecord = JSON.parse(dataString)
          const index = appdata.findIndex(record => (record.record === newRecord.record) && (record.holder === newRecord.holder) && (record.year === newRecord.year))
          if (index !== -1) {
            const wasHeld = appdata[index].currentlyHeld
            appdata.splice(index,1)

            if (wasHeld) {
              let recent = -1
              let bestYear = -Infinity
              appdata.forEach((record,i) => {
                if (record.record === newRecord.record && record.year > bestYear) {
                  bestYear = record.year
                  recent = i
                }
              })
              if (recent !== -1) appdata[recent].currentlyHeld = true
            }
          } else {
            console.log("Error: Entry Not Found")
          }
        response.writeHead(200, {"Content-Type": "text/plain"})
        response.end("Record removed(or invalid response and nothing happened lol)!")
      } catch (err) {
        console.error("JSON Parsing Error:", err)
        response.writeHead(400, {"Content-Type": "text/plain"})
        response.end("Invalid JSON")
      }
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
