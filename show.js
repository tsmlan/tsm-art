const express = require('express');  
let http = require('http');
let fs = require('fs');
const path = require('path');  
import { promises } from "fs";

let port = 8080;
const galleryinfo = require('./result/gallery.json');
const server = http.createServer((request, response) => {
  response.writeHead(200, {'Content-Type': 'text/html'});
  fs.readFile('./newindex.html', null, function(error, data) {
    if (error) {
      response.writeHead(404);
      respone.write('Whoops! File not found!');
    } else {
      response.write(data);
    }
    response.end();
  });
});



app.get('/', async (req, res) => {
    try {
        const files = await promises.readdir(directoryPath);
        res.status(200).json(files);
    } catch (err) {
        res.status(500).json(err);
    }
});



console.log("geello") ;
console.log(galleryinfo);
server.listen(port, () => {
  console.log(`Server is listening on port number: ${port}`);
});