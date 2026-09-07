const io = require('socket.io')(server)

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