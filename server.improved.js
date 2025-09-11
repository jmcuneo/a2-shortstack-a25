const http = require("http"),
    fs = require("fs"),
    mime = require("mime"),
    dir = "public/",
    port = 3000;

// Update initial data to include the new fields
let appdata = [
  { id: 1, model: "toyota", year: 1999, mpg: 23, efficiency: "Average", age: 25 },
  { id: 2, model: "honda", year: 2004, mpg: 30, efficiency: "Good", age: 20 },
  { id: 3, model: "ford", year: 1987, mpg: 14, efficiency: "Poor", age: 37 }
];

// Helper function to calculate derived fields
const calculateDerivedFields = (data) => {
  let efficiencyCategory;
  if (data.mpg >= 40) {
    efficiencyCategory = "Excellent";
  } else if (data.mpg >= 30) {
    efficiencyCategory = "Good";
  } else if (data.mpg >= 20) {
    efficiencyCategory = "Average";
  } else {
    efficiencyCategory = "Poor";
  }

  const currentYear = new Date().getFullYear();
  const carAge = currentYear - parseInt(data.year);

  return {
    efficiency: efficiencyCategory,
    age: carAge
  };
};

const server = http.createServer(function(request, response) {
  // Add CORS headers to all responses
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (request.method === 'OPTIONS') {
    response.writeHead(200);
    response.end();
    return;
  }

  if (request.method === "GET") {
    handleGet(request, response);
  } else if (request.method === "POST") {
    handlePost(request, response);
  }
});

const handleGet = function(request, response) {
  const filename = dir + request.url.slice(1);

  if (request.url === "/") {
    sendFile(response, "public/index.html");
  } else if (request.url === "/api/data") {
    // API endpoint to get data
    response.writeHead(200, { "Content-Type": "application/json" });
    response.end(JSON.stringify(appdata));
  } else {
    sendFile(response, filename);
  }
};

const handlePost = function(request, response) {
  let dataString = "";

  request.on("data", function(data) {
    dataString += data;
  });

  request.on("end", function() {
    try {
      console.log("Received data:", dataString);
      const incomingData = JSON.parse(dataString);

      if (incomingData.action === "get") {
        response.writeHead(200, { "Content-Type": "application/json" });
        response.end(JSON.stringify(appdata));
      } else if (incomingData.action === "add") {
        // Calculate derived fields
        const derivedFields = calculateDerivedFields(incomingData);

        // Create new item with unique ID
        const newId = appdata.length > 0 ? Math.max(...appdata.map(item => item.id)) + 1 : 1;

        const newItem = {
          id: newId,
          model: incomingData.model,
          year: parseInt(incomingData.year),
          mpg: parseFloat(incomingData.mpg),
          efficiency: derivedFields.efficiency,
          age: derivedFields.age
        };

        // Add to our data store
        appdata.push(newItem);

        // Return success with the updated data
        response.writeHead(200, { "Content-Type": "application/json" });
        response.end(JSON.stringify({
          success: true,
          data: appdata,
          message: "Item added successfully"
        }));
      } else if (incomingData.action === "update") {
        // Handle update action
        const index = appdata.findIndex(item => item.id === parseInt(incomingData.id));

        if (index === -1) {
          response.writeHead(404, { "Content-Type": "application/json" });
          response.end(JSON.stringify({
            success: false,
            message: "Item not found"
          }));
        } else {
          // Calculate derived fields
          const derivedFields = calculateDerivedFields(incomingData);

          // Update the item
          appdata[index] = {
            id: parseInt(incomingData.id),
            model: incomingData.model,
            year: parseInt(incomingData.year),
            mpg: parseFloat(incomingData.mpg),
            efficiency: derivedFields.efficiency,
            age: derivedFields.age
          };

          response.writeHead(200, { "Content-Type": "application/json" });
          response.end(JSON.stringify({
            success: true,
            data: appdata,
            message: "Item updated successfully"
          }));
        }
      } else if (incomingData.action === "delete") {
        // Handle delete action
        const index = appdata.findIndex(item => item.id === parseInt(incomingData.id));

        if (index === -1) {
          response.writeHead(404, { "Content-Type": "application/json" });
          response.end(JSON.stringify({
            success: false,
            message: "Item not found"
          }));
        } else {
          appdata.splice(index, 1);
          response.writeHead(200, { "Content-Type": "application/json" });
          response.end(JSON.stringify({
            success: true,
            data: appdata,
            message: "Item deleted successfully"
          }));
        }
      } else {
        // Unknown action
        response.writeHead(400, { "Content-Type": "application/json" });
        response.end(JSON.stringify({
          success: false,
          message: "Unknown action type"
        }));
      }
    } catch (error) {
      console.error("Error parsing JSON:", error);
      response.writeHead(400, { "Content-Type": "application/json" });
      response.end(JSON.stringify({
        success: false,
        message: "Invalid JSON format"
      }));
    }
  });
};

const sendFile = function(response, filename) {
  const type = mime.getType(filename);

  fs.readFile(filename, function(err, content) {
    if (err === null) {
      response.writeHeader(200, { "Content-Type": type });
      response.end(content);
    } else {
      response.writeHeader(404);
      response.end("404 Error: File Not Found");
    }
  });
};

server.listen(process.env.PORT || port);
