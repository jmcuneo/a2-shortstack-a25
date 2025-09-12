const http = require( "http" ),
      fs   = require( "fs" ),
      // IMPORTANT: you must run `npm install` in the directory for this assignment
      // to install the mime library if you"re testing this on your local machine.
      // However, Glitch will install it automatically by looking in your package.json
      // file.
      mime = require( "mime" ),
      dir  = "public/",
      port = 3000

const appdata = []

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
  }else{
    sendFile( response, filename )
  }
}

const handlePost = function( request, response ) {
  let dataString = ""

  let url = request.url.slice( 1 );

  request.on( "data", function( data ) {
      dataString += data 
  })
  request.on( "end", function() {
    let parsedString = JSON.parse( dataString )
    if (url == "submit"){
      let currentRank = 1;
      //go through appdata, check to see if the new entry already exists, and at the same time, update rankings
      appdata.forEach(entry =>{
        if ((entry.movieName == parsedString.movieName) && (entry.releaseYear == parsedString.releaseYear)){
            let index = appdata.indexOf(entry)
            appdata.splice(index, 1)
        }
      })
      appdata.forEach(entry =>{
        //already exists? update the existing entry with the new rating and review
        //rank the new entry based on its stars
        if (+parsedString.numStars >= +entry.numStars){
            entry.ranking++;
        }
        else{
            currentRank++;
        }
      })
      parsedString.ranking = currentRank;
      appdata.push(parsedString);
    }
    else if (url == "delete"){
      appdata.forEach(entry =>{
        //if we found match, remove it from appdata
        if ((entry.movieName == parsedString.movieName) && (entry.releaseYear == parsedString.releaseYear)){
            let index = appdata.indexOf(entry)
            appdata.splice(index, 1)
        }
        entry.ranking = 1;
      })
      //update the rankings
      let currentRank = 1;
      for (let i = 1; i < appdata.length; i++){
        for (let j = 0;  j < appdata.length; j++){
          //we only want to compare against the other entries
          if ((appdata[i].movieName != appdata[j].movieName) && (appdata[i].releaseYear != appdata[j].releaseYear)){
              if (+appdata[i].numStars >= +appdata[j].numStars){
                appdata[j].ranking++;
              }
              else {
                currentRank++;
              }
          }
        }
        appdata[i].ranking = currentRank;
        currentRank = 1;
      }
    }
    // ... do something with the data here!!!
    
    response.writeHead( 200, "OK", {"Content-Type": "application/json" })
    response.end(JSON.stringify(appdata))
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
