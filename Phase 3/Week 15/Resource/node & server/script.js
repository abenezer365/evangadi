const http = require('http');

const server = http.createServer((req,res)=>{
    console.log("page requsted port 5000");
    res.setHeader("content-type","text/html")
    res.write("received")
    res.end()
});

server.listen(5000, ()=>{
    console.log("Listening to port: 5000");
})
