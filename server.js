
const express = require('express');
let server = express();

server.get("/", (request, response) => {
    response.json("Hello World");
});


server.get("/health", (request, response) => {
   response.json("OK,Server is up and running......");
});



server.get("/page", (request, response) => {
    response.sendFile("./main.html", { root: __dirname });
});

server.get("/products1", (request, response) => {
    response.sendFile("./product1.html", { root: __dirname });
});

server.get("/products2", (request, response) => {
    response.sendFile("./product2.html", { root: __dirname });
});


server.get("/products3", (request, response) => {
    response.sendFile("./product3.html", { root: __dirname });
});

server.get("/products4", (request, response) => {
    response.sendFile("./product4.html", { root: __dirname });
});

server.get("/products5", (request, response) => {
    response.sendFile("./product5.html", { root: __dirname });
});

server.get("/products6", (request, response) => {
    response.sendFile("./product6.html", { root: __dirname });
});

server.get("/products7", (request, response) => {
    response.sendFile("./product7.html", { root: __dirname });
});

server.get("/products8", (request, response) => {
    response.sendFile("./product8.html", { root: __dirname });
});

server.listen(3000,() =>{
   console.log("Server is running on port 3000");
});