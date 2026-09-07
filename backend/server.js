const express = require('express');
require('dotenv').config();
const app = express();
const http = require('http')
const httpServer = http.createServer(app);
const cors = require('cors')

const port = process.env.PORT || 3000;

app.use(cors())

const io = require('socket.io')(httpServer)

// connection handler
io.on('connection', (socket)=>{
    console.log('A client connected');

    // message handler
    socket.on('chat message', (msg)=>{
        console.log('Message received: ', msg)
        //broadcast
        io.emit('chat message ', msg)
    })

    //handle disconnect
    socket.on('disconnect', ()=>{
        console.log('A client disconnected');     
    })  
})

httpServer.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
})
