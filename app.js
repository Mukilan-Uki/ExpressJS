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
    res.send('<form action="/added-student", method="POST"> <input type="text" name="studentName"> <input type="submit" value="submit"> </form>')
})

//Let's create http server
const server = http.createServer(app);
server.listen(3001);
