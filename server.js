const http = require( "http" ),
      fs   = require( "fs" ),
      mime = require( "mime" ),
      dir  = "public/",
      port = 3000

const appdata = [
    {"id":1, "cost": 40, "gallons": 14.5, "total_milage":195000, "cpg": 40/14.5, "date": "2025-09-10"},
]

const server = http.createServer( function( request,response ) {
  if( request.method === "GET" ) {
    handleGet( request, response )    
  } else if( request.method === "POST" ){
    handlePost( request, response ) 
  } else if ( request.method === "DELETE" ) {
    handleDelete( request, response )
    }
})

const handleGet = function( request, response ) {
  const filename = dir + request.url.slice( 1 ) 

  if( request.url === "/" ) {
    sendFile( response, "public/index.html" )
  }else if (request.url === "/data") {
    response.end(JSON.stringify(appdata));
    console.log("Data sent:", appdata);
}
  else{
    sendFile( response, filename )
  }
}

const handlePost = function( request, response ) {

    if ( request.url !== "/submit" ) {
        response.writeHead( 404 )
        response.end()
    }

    let dataString = "";
    request.on( "data", function( data ) {
        dataString += data;
    });

  request.on( "end", function() {
    const data = JSON.parse( dataString )
    data.cpg = data.cost / data.gallons;
    console.log( "Data to add/edit:", data )

    // ... do something with the data here!!!
    const existingIndex = appdata.findIndex(item => item.id === data.id);
    console.log("existingIndex:", existingIndex);
    if (existingIndex !== -1) {
        appdata[existingIndex] = data;
        console.log("Edited item:", appdata[existingIndex]);
    } else {
        data.id = appdata.length ? appdata[appdata.length - 1].id + 1 : 1;
        appdata.push(data);
        console.log("Added item:", data);
    }
    response.end("Added/Edited")
  })
}

const handleDelete = function( request, response ) {
    if ( request.url !== "/submit" ) {
        response.writeHead( 404 )
        response.end()
    }
    let dataString = ""
    request.on( "data", function( data ) {
        dataString += data
    })
    request.on( "end", function() {
        const data = JSON.parse(dataString);
        const index = appdata.findIndex(item => item.id === data.id);
        if (index !== -1) {
            appdata.splice(index, 1);
            console.log("Deleted item: ", data);
            response.end("Deleted")
        } else {
            response.end("Item not found")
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
