const http = require( "http" ),
      fs   = require( "fs" ),
      // IMPORTANT: you must run `npm install` in the directory for this assignment
      // to install the mime library if you"re testing this on your local machine.
      // However, Glitch will install it automatically by looking in your package.json
      // file.
      mime = require( "mime" ),
      dir  = "public/",
      port = 3000

// Database for expenses
const appdata = [
  { "description": "Groceries", "amount": 85.50, "category": "Food", "date": "2025-09-01", "budgetStatus": "within" },
  { "description": "Gas", "amount": 45.00, "category": "Transportation", "date": "2025-09-02", "budgetStatus": "within" },
  { "description": "Coffee", "amount": 4.75, "category": "Food", "date": "2025-09-03", "budgetStatus": "within" }
]

// Budget limits 
const budgetLimits = {
  "Food": 300,
  "Transportation": 200,
  "Entertainment": 150,
  "Utilities": 250,
  "Shopping": 200,
  "Other": 100
}

// Function to calculate budget status
const calculateBudgetStatus = function(category, amount) {
  const limit = budgetLimits[category] || 100
  const currentSpent = appdata
    .filter(expense => expense.category === category)
    .reduce((total, expense) => total + expense.amount, 0)
  
  const totalAfterNewExpense = currentSpent + amount
  
  if (totalAfterNewExpense > limit) {
    return "over budget"
  } else if (totalAfterNewExpense > limit * 0.8) {
    return "near limit"
  } else {
    return "within budget"
  }
}

const server = http.createServer( function( request,response ) {
  if( request.method === "GET" ) {
    handleGet( request, response )    
  }else if( request.method === "POST" ){
    handlePost( request, response ) 
  }else if( request.method === "DELETE" ){
    handleDelete( request, response )
  }
})

const handleGet = function( request, response ) {
  const filename = dir + request.url.slice( 1 ) 

  if( request.url === "/" ) {
    sendFile( response, "public/index.html" )
  } else if( request.url === "/results" ) {
    response.writeHead( 200, "OK", {"Content-Type": "application/json" })
    response.end( JSON.stringify( appdata ) )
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
    const data = JSON.parse( dataString )
    console.log( "Received data:", data )

    if( data.action === "add" ) {
      const budgetStatus = calculateBudgetStatus(data.category, parseFloat(data.amount))
      
      const newExpense = {
        description: data.description,
        amount: parseFloat(data.amount),
        category: data.category,
        date: data.date,
        budgetStatus: budgetStatus
      }
      
      appdata.push(newExpense)
      
      response.writeHead( 200, "OK", {"Content-Type": "application/json" })
      response.end( JSON.stringify( appdata ) )
    }
  })
}

const handleDelete = function( request, response ) {
  let dataString = ""

  request.on( "data", function( data ) {
      dataString += data 
  })

  request.on( "end", function() {
    const data = JSON.parse( dataString )
    console.log( "Delete request:", data )
    
    const index = parseInt(data.index)
    if (index >= 0 && index < appdata.length) {
      appdata.splice(index, 1)
    }
    
    response.writeHead( 200, "OK", {"Content-Type": "application/json" })
    response.end( JSON.stringify( appdata ) )
  })
}

const sendFile = function( response, filename ) {
   const type = mime.getType( filename ) 

   fs.readFile( filename, function( err, content ) {

     if( err === null ) {
        // no error, send the file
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