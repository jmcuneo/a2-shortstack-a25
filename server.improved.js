const http = require( "http" ),
      fs   = require( "fs" ),
      // IMPORTANT: you must run `npm install` in the directory for this assignment
      // to install the mime library if you"re testing this on your local machine.
      // However, Glitch will install it automatically by looking in your package.json
      // file.
      mime = require( "mime" ),
      dir  = "public/",
      port = 3000

let appdata = [
  {"id": 0, "title": "SoftEng HW Due", "description": "Need to create reactive form and push to GitHub", "date": "2025-09-08", "urgency": "Overdue"},
  {"id": 1, "title": "Mexican Day", "description": "Gonna make quesadillas and tacos for all my friends", "date": "2025-10-01", "urgency": "Low" },
  {"id": 2, "title": "Reading for English", "description": "Read Chapters 1-3 of Brave New World", "date": "2025-09-14", "urgency": "High"} 
]

const server = http.createServer( function( request,response ) {
  if( request.method === "GET" ) {
    handleGet( request, response )    
  }else if( request.method === "POST" ){
    handlePost( request, response ) 
  }else if( request.method === "DELETE" ){
    handleDelete( request, response )
  }
})

const handleDelete = function( request, response ) {
  let dataString = ""
  request.on("data",  function ( data ){
    dataString += data
  })
  request.on("end", function() {
    appdata = appdata.filter((element) => element.id != JSON.parse(dataString).id)
    response.writeHead(200, "OK", {"Content-Type": "text/plain"})
    response.end("test")
  })

}

const calcUrgency = (date) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const targetDate = new Date(date);
  targetDate.setHours(0, 0, 0, 0);

  const diff = (targetDate - today) / (1000*60*60*24) // number of milliseconds in a day
  if (diff < 0) return "Overdue";
  if (diff === 0) return "DO IT NOW";
  if (diff < 5) return "High";
  if (diff < 11) return "Medium";
  return "Low";
}

const handleGet = function( request, response ) {
  const filename = dir + request.url.slice( 1 ) 
  if( request.url === "/" ) {
    sendFile( response, "public/index.html" )
  } else if (request.url === "/data") {
    response.writeHead(200, "OK", {"Content-Type": "text/plain"})
    response.end(JSON.stringify(appdata))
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
    let parsedData = JSON.parse( dataString )
    parsedData.urgency = calcUrgency(parsedData.date)
    appdata.push(parsedData)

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
