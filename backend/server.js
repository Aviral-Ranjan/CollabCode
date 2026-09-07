const express = require('express');
require('dotenv').config();
const app = express();
const http = require('http')

const cors = require('cors')
app.use(cors({
    origin: 'http://localhost:5173'
}))
const httpServer = http.createServer(app);
const port = process.env.PORT || 3000;


const io = require('socket.io')(httpServer, {
    cors: {
        origin: `http://localhost:${port}/`
    }
})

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
