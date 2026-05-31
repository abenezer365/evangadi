                // HTTP
// const http = require('http');
// const fs = require('fs');
// const path = require('path');
// const mime = require('mime-types').lookup;
// const server = http.createServer((req, res) => {
//     // Handle the root path
//     let request = req.url;
//     if ( request === '/') {
//         request = '/index.html'
//     }
//     // Handle the about page
//     else if(request === '/about'){
//         request = '/about.html'
//     }
//     const filePath = __dirname + '/static' + request;
//     fs.access(filePath, fs.constants.F_OK, (err)=>{
//         if(err){
//             const notFoundPath = path.join(__dirname, 'static', '404.html');
//             fs.readFile(notFoundPath,(err,data)=>{
//                 if (err) {
//                 res.writeHead(500)
//                 res.end("Internal Server Error");
//                 return;
//             }
//             res.writeHead(404, {"Content-Type": "text/html"});
//             res.end(data); 
//             })
            
//         } else{
//             fs.readFile(filePath,(err, data) => {
//             if (err) {
//                 res.writeHead(500)
//                 res.end("Internal Server Error");
//                 return;
//             }
//             res.writeHead(200, {"Content-Type": mime(filePath) || "application/octet-stream"});
//             res.end(data);
//     });
//         }
//     })
    
// });

// server.listen(1234, (err) => {
//     if (err) {
//         console.log("Unable to listen the port");
//     }
//     console.log("The server is listening to port 1234. Check http://localhost/1234");
// });

                        //Express
const express = require('express');
const path = require('path');

const server = express();
let middleware = path.join(__dirname, 'static')

server.use(express.static(middleware));
server.get("/", (req,res)=>{
    let fullPath = path.join(__dirname, '/static/', 'index.html' )
    res.sendFile(fullPath)
})
server.get("/about", (req,res)=>{
    let fullPath = path.join(__dirname, '/static/', 'about.html' )
    res.sendFile(fullPath)
})
server.use((req, res) => {
    let fullPath = path.join(__dirname, '/static/', '404.html' )
    res.status(404).sendFile(fullPath);
});
server.listen(1234, (err) => {
    if (err) {
        console.log("Error with the listener");
    }
    console.log(`Server is running on http://localhost:1234`)
}
)