const http = require( "http" ),
      fs   = require( "fs" ),
      // IMPORTANT: you must run `npm install` in the directory for this assignment
      // to install the mime library if you"re testing this on your local machine.
      // However, Glitch will install it automatically by looking in your package.json
      // file.
      mime = require( "mime" ),
      dir  = "public/",
      port = 10000

let nextId = 3;
let skateTricks = [
  {id: 1, trick: "Ollie", date: "2024-01-01", regularstance: true, fakiestance: true, nolliestance: false, switchstance: true, daysSince: daysSince("2024-01-01")},
  {id: 2, trick: "Kickflip", date: "2024-01-28", regularstance: true, fakiestance: true, nolliestance: false, switchstance: false, daysSince: daysSince("2024-01-28")},
];

function daysSince(date) {
  return Math.floor((Date.now() - new Date(date)) / (1000 * 60 * 60 * 24))
}

function updateDaysSince() {
  skateTricks = skateTricks.map(trick => {
    trick.daysSince = daysSince(trick.date);
    return trick;
  });
}

setInterval(updateDaysSince, 86400000);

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
  }
  else if ( request.url === "/api/skate" ) {
    response.writeHead( 200, "OK", {"Content-Type": "application/json" })
    return response.end( JSON.stringify( skateTricks ) )
  }
  else{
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

    if (request.url === "/submit") {
      const newTrick = JSON.parse( dataString );
      newTrick.id = nextId;
      newTrick.daysSince = daysSince(newTrick.date);
      skateTricks.push( newTrick );
      console.log( "new trick added: " + skateTricks )
      nextId++;
    }

    if (request.url === "/update") {
      const updatedTrick = JSON.parse( dataString );
      skateTricks = skateTricks.map(trick => {
        if (trick.id === updatedTrick.id) {
          trick.trick = updatedTrick.trick;
          trick.date = updatedTrick.date;
          trick.regularstance = updatedTrick.regularstance;
          trick.fakiestance = updatedTrick.fakiestance;
          trick.nolliestance = updatedTrick.nolliestance;
          trick.switchstance = updatedTrick.switchstance;
          trick.daysSince = daysSince(updatedTrick.date);
        }
        return trick;
      });
      console.log( "trick updated: " + skateTricks )
    }

    if (request.url === "/delete") {
      const deleteId = JSON.parse( dataString ).id;
      skateTricks = skateTricks.filter(trick => trick.id !== deleteId);
      console.log( "trick deleted, remaining: " + skateTricks )
    }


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
