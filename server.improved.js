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

const expenses = [
  { "expense_name": "groceries", "amount": 75.50, "date": "2025-08-01", type: "negative"},
  { "expense_name": "salary", "amount": 120.00, "date": "2025-08-05", type: "positive"},
  { "expense_name": "coffee", "amount": 5.50, "date": "2025-08-05", type: "negative" }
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
  }else if( request.url === "/get-expenses") {
    response.writeHead(200, "OK", { "Content-Type": "application/json"});
    response.end(JSON.stringify(expenses));
  } else {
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

    // ... do something with the data here!!!
    if (request.url === "/add-expense") {
      const newExpense = JSON.parse(dataString)

      newExpense.type = newExpense.amount >= 0 ? "positive" : "negative";
      newExpense.amount = Math.abs(newExpense.amount);

      expenses.push(newExpense);

      response.writeHead( 200, "OK", {"Content-Type": "application/json" })
      response.end(JSON.stringify(expenses));
    } else if (request.url === "/delete-expense") {
      const { index } = JSON.parse(dataString);
      if (index >= 0 && index < expenses.length) {
        expenses.splice(index, 1);
      }
      response.writeHead( 200, "OK", {"Content-Type": "application/json" })
      response.end(JSON.stringify(expenses));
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
