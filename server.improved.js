const http = require( "http" ),
      fs   = require( "fs" ),
      // IMPORTANT: you must run `npm install` in the directory for this assignment
      // to install the mime library if you"re testing this on your local machine.
      // However, Glitch will install it automatically by looking in your package.json
      // file.
      mime = require( "mime" ),
      dir  = "public/",
      port = 3000

// Add a key value pair here for how long ingredients last

const units = [
    "pcs", "cup", "slice", "ml",
]

let fridge = [
  addExpirationDate({ ingredient: "raw_egg", quantity: 12, unit: units[0] }, 14),
  addExpirationDate({ ingredient: "milk", quantity: 960, unit: units[3] }, 7),
  addExpirationDate({ ingredient: "flour", quantity: 10, unit: units[1] }, 30),
  addExpirationDate({ ingredient: "cheese", quantity: 8, unit: units[2] }, 10),
]

function addExpirationDate(item, days_good) {
  let today = new Date();
  let expiration = new Date(today);
  expiration.setDate(today.getDate() + days_good); // default 7 days
  item.expiration_date = expiration.toDateString();
  return item;
}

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
    response.writeHead(200, { "Content-Type": "application/json" })
    response.end(JSON.stringify({ units, fridge }))
  } else{
    sendFile( response, filename )
  }
}

const handlePost = function( request, response ) {
  let dataString = ""

  request.on( "data", function( data ) {
      dataString += data;
  })

  request.on( "end", function() {
    console.log( JSON.parse( dataString ) )

    let data = {}
    try {
      data = JSON.parse(dataString)
    } catch (e) {
      console.error("Invalid JSON received")
    }

    let result = {}

    if (request.url === "/add") {
      let item = addExpirationDate(data, 7);
      let existing = fridge.find(i => i.ingredient === item.ingredient && i.unit === item.unit);

      if (existing) {
        existing.quantity += item.quantity;
      } else {
        fridge.push(item);
      }

      result = fridge;

    } else if (request.url === "/delete") {
      let { ingredient } = data
      fridge = fridge.filter(i => i.ingredient !== ingredient);
      result = fridge;

    } else if (request.url === "/fridge") {
      result = fridge;

    }

    response.writeHead(200, { "Content-Type": "application/json" });
    response.end(JSON.stringify(result));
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
