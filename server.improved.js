const http = require( "http" ),
      fs   = require( "fs" ),
      // IMPORTANT: you must run `npm install` in the directory for this assignment
      // to install the mime library if you"re testing this on your local machine.
      // However, Glitch will install it automatically by looking in your package.json
      // file.
      mime = require( "mime" ),
      dir  = "public/",
      port = 3000

const server = http.createServer( function( request,response ) {
  if( request.method === "GET" ) {
    handleGet( request, response )    
  }else if( request.method === "POST" ){
    handlePost( request, response ) 
  }
})

let highscores = [];

const handleGet = function (request, response) {
  if (request.url === '/') {
    return sendFile(response, dir + 'index.html');
  }

  if (request.url === '/highscores') {
    const top = highscores
      .slice()
      .sort((a, b) => a.timeMs - b.timeMs);
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ entries: top }));
    return;
  }

  const filename = dir + request.url.slice(1);
  sendFile(response, filename);
};

const handlePost = function (request, response) {
  let dataString = '';

  request.on('data', function (data) {
    dataString += data;
  });

  request.on('end', function () {
    let body = {};
      try {
        body = JSON.parse(dataString || '{}');
      } catch (e) {
        response.writeHead(400, { 'Content-Type': 'text/plain' });
        response.end('Invalid JSON');
        return;
      }
    if (request.url === '/submit') {
      const name = body.yourName;
      const timeMs = Number(body.timeMs);
      const score = Math.round((5000 - timeMs) / 50);

      highscores.push({ name, timeMs: Math.round(timeMs), score, ts: Date.now() });
      highscores.sort((a, b) => a.timeMs - b.timeMs);

      response.writeHead(200, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ ok: true, entries: highscores }));
      return;
    }
    if (request.url === '/delete') {
    const idx = highscores.findIndex(x => x.ts === body.id);
    if (idx !== -1) {
      highscores.splice(idx, 1);
    }
    response.writeHead(200, {'Content-Type':'application/json'});
    response.end(JSON.stringify({ ok:true, entries: highscores }));
    return;
  }

  if (request.url === '/rename') {
    const name = body.yourName; 
    const rec = highscores.find(x => x.ts === body.id);
    if (rec) {
      rec.name = name;
    }
    response.writeHead(200, {'Content-Type':'application/json'});
    response.end(JSON.stringify({ ok:true, entries: highscores }));
    return;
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
