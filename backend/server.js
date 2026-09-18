const express = require('express');
require('dotenv').config();
const app = express();
const http = require('http')
const { connectDB } = require('./src/config/db')
const cors = require('cors')
const createRoomRoute = require('./src/routes/createRoomRoute')
const joinRoomRoute = require('./src/routes/joinRoomRoute')
const deleteRoomRoute = require('./src/routes/deleteRoomRoute')
connectDB();
app.use(cors({
    origin: 'http://localhost:5173'
}))
const httpServer = http.createServer(app);
const port = process.env.PORT || 3000;

app.use(express.json())

const io = require('socket.io')(httpServer, {
    cors: {
        origin: `http://localhost:5173`
    }
})



io.on('connection', (socket)=>{
    console.log(`A client connected with id ${socket.id}`);
    
    // joining room
    socket.on('join_room', (obj)=>{
        socket.join(obj.roomId)
        socket['room'] = obj.roomId;
        console.log(`Client with username ${obj.userName} joined room ${obj.roomId}`)
    })

    // message handler
    socket.on('chat message', (msg)=>{
        console.log('Message received: ', msg) 
        //broadcast
        socket.to(msg.room).emit('chat message ', msg)
    })

    //handle disconnect
    socket.on('disconnect', ()=>{
        console.log('A client disconnected');     
    })  
})



app.use('/create', createRoomRoute)
app.use('/join', joinRoomRoute)
app.use('/delete', deleteRoomRoute)

httpServer.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
})
