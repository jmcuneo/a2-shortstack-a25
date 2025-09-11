const http = require( "http" ),
      fs   = require( "fs" ),
      // IMPORTANT: you must run `npm install` in the directory for this assignment
      // to install the mime library if you"re testing this on your local machine.
      // However, Glitch will install it automatically by looking in your package.json
      // file.
      mime = require( "mime" ),
      dir  = "public/",
      port = 3000

const barbershopData = [
  { id: 1, 
    type: 'Modern Haircut', 
    regularPrice: 30, 
    minLength: 40
  },
  { id: 2, 
    type: 'Mens Haircut with Beard', 
    regularPrice: 45, 
    minLength: 55
  },
  { id: 3, 
    type: 'Kids Haircut', 
    regularPrice: 20, 
    minLength: 40
  },
  { id: 4, 
    type: 'Shape Up', 
    regularPrice: 15, 
    minLength: 15
  },
  { id: 5, 
    type: 'Shape up with Beard', 
    regularPrice: 20, 
    minLength: 25
  }
]

const TAX_RATE = 0.08875; 
const DEFAULT_TIP = 0.12; 

let tickets = []; // id, serviceid, tip, created

function findService(id) {
  return barbershopData.find(s => s.id === Number(id));
}

function roundTo2(n) {
  return Number(Number(n).toFixed(2));
}
const sendFile = function( response, filename ) {
  const type = mime.getType( filename ) || "application/octet-stream"
  fs.readFile( filename, function( err, content ) {

    
    if( err === null ) { //  file successfully loaded

      // status code: HTTP 200 OK
      response.writeHeader( 200, { "Content-Type": type })
      response.end( content ) // send file contents

    }else{

      
      response.writeHeader( 404, { "Content-Type": "application/json" } ) // error handling
      response.end( JSON.stringify({ error: "404 Error: File Not Found" }) )

    }
  })
}

const collectBody = (request, cb) => {
  let body = ""
  request.on("data", chunk => body += chunk)
  request.on("end", () => {
    try { cb(null, JSON.parse(body || "{}")) }
    catch(e){ cb(e) }
  })
}

const handleGet = function( request, response ) {

  if( request.url === "/catalog" ){
    response.writeHeader( 200, { "Content-Type": "application/json" } )
    return response.end( JSON.stringify( barbershopData ) )
  }

  if( request.url === "/data" ){
    const rows = tickets.map(t => {
      const svc = findService(t.serviceid)
      if(!svc) return null

      let tipPercent = Number.isFinite(t.tip) ? Number(t.tip) : DEFAULT_TIP
      if (tipPercent > 1) tipPercent = tipPercent / 100  
      tipPercent = Math.max(0, tipPercent)

      const subtotal = Number(svc.regularPrice)
      const tax  = subtotal * TAX_RATE
      const tip  = subtotal * tipPercent
      const total= subtotal + tax + tip

      return {
        id: t.id,
        created: t.created,
        serviceid: svc.id,
        type: svc.type,                        // service name
        basePrice: subtotal,                   // price
        durationMin: svc.minLength,            // minutes
        tipPercent,                            // percentage tip 
        subtotal: roundTo2(subtotal),
        tax:      roundTo2(tax),
        tip:      roundTo2(tip),
        total:    roundTo2(total)
      }
    }).filter(Boolean)

    response.writeHeader( 200, { "Content-Type": "application/json" } )
    return response.end( JSON.stringify( rows ) )
  }

  if( request.url === "/" ){
    return sendFile( response, dir + "index.html" )
  }else{
    return sendFile( response, dir + request.url.slice(1) )
  }
}


const handlePost = function( request, response ) {

  if( request.url === "/submit" ){

    return collectBody(request, (err, data) => {
      if(err){
        response.writeHeader( 400, { "Content-Type": "application/json" } )
        return response.end( JSON.stringify({ error: "Bad JSON" }) )
      }

      const serviceid = Number(data.serviceid) 
      let tip         = (typeof data.tip === "number") ? data.tip : DEFAULT_TIP
      if (tip > 1) tip = tip / 100  

      if( !findService(serviceid) ){
        response.writeHeader( 400, { "Content-Type": "application/json" } )
        return response.end( JSON.stringify({ error: "Unknown serviceid" }) )
      }

      const id = tickets.length ? Math.max(...tickets.map(r => r.id || 0)) + 1 : 1
      tickets.push({ id, serviceid, tip, created: Date.now() })

      request.url = "/data"
      return handleGet(request, response)
    })
  }

  if( request.url === "/delete" ){

    return collectBody(request, (err, data) => {
      if(err){
        response.writeHeader( 400, { "Content-Type": "application/json" } )
        return response.end( JSON.stringify({ error: "Bad JSON" }) )
      }

      const id = Number(data && data.id)
      tickets = tickets.filter(r => r.id !== id)

      request.url = "/data"
      return handleGet(request, response)
    })
  }

  response.writeHeader( 405, { "Content-Type": "application/json" } )
  return response.end( JSON.stringify({ error: "Method not allowed" }) )
}

const server = http.createServer( function( request,response ) {
  if( request.method === "GET"  ) return handleGet( request, response )
  if( request.method === "POST" ) return handlePost( request, response )

  response.writeHeader( 405, { "Content-Type": "application/json" } )
  response.end( JSON.stringify({ error: "Method not allowed" }) )
})

server.listen( process.env.PORT || port )