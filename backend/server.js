const express = require('express');
require('dotenv').config();
const app = express();
const http = require('http')
const httpServer = http.createServer(app);
const io = require('socket.io')(server)

const port = process.env.PORT || 3000;

httpServer.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
})
