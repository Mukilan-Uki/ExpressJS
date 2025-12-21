const http = require('http');
const express = require('express');
const bodyParser = require('body-parser');
const studentRoute = require('./routes/studentRoute');
const app = express();

app.use(bodyParser.urlencoded());

app.use(studentRoute);

app.use((req,res)=>{
    console.log("404 Error!")
    res.send('<h1>404 Page not found<h1>')
})

// create server
const server = http.createServer(app);
server.listen(3001, () => {
    console.log("Server running on port 3001");
});