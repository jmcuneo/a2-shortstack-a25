const http = require( "http" ),
      fs   = require( "fs" ),
      // IMPORTANT: you must run `npm install` in the directory for this assignment
      // to install the mime library if you"re testing this on your local machine.
      // However, Glitch will install it automatically by looking in your package.json
      // file.
      mime = require( "mime" ),
      dir  = "public/",
      port = 3000

let expenses = [];

const server = http.createServer( function( request,response ) {
  if( request.method === "GET" ) {
    handleGet( request, response );    
  }else if( request.method === "POST" ){
    handlePost( request, response ); 
  }
});

const handleGet = function( request, response ) {
  const filename = dir + request.url.slice( 1 ) 

  if( request.url === "/" ) {
    sendFile( response, "public/index.html" )
  }else{
    sendFile( response, filename )
  }
}

const handlePost = function(request, response) {
  let dataString = "";

  request.on( "data", function( data ) {
      dataString += data; 
  });

  request.on( "end", function() {
    if (request.url === "/submit") {
      const expense = JSON.parse( dataString );

      expense.dateAdded = new Date().toLocaleDateString("en-US");

      expenses.push( expense );
      response.writeHead(200, "OK", {"Content-Type": "application/json" });
      response.end(JSON.stringify(expenses));

    } else if (request.url.startsWith("/delete/")) {
      const parts = request.url.split("/");
      const index = parseInt(parts[2]);
      if (!isNaN(index)) {
        expenses.splice(index, 1);
      }
      response.writeHead(200, "OK", {"Content-Type": "application/json" });
      response.end(JSON.stringify(expenses));
    } else if (request.url === "/reset") {
      expenses = [];
      response.writeHead(200, "OK", {"Content-Type": "application/json" });
      response.end(JSON.stringify({message: "Expenses reset"}));
    } else {
      response.writeHead(404, "Not Found");
      response.end("Not Found");
    }
  });
};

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
