const http = require('http')
//fetch the express module
const express = require('express');
const app = express();

app.use((req, res, next)=>{
    console.log("This is first middleware")
    next()
})

app.use((req, res, next)=>{
    console.log("This is second middleware")
    res.send("Hi Guys")
})

//Let's create http server
const server = http.createServer(app);
server.listen(3000);
