const mongoose = require('mongoose')

const roomSchema = new mongoose.Schema({
    roomId:{
        type: String,
        required: true,
        unique: true
    },
    clients:{
        type: [String],
        required: true
    }
})

const roomModel = mongoose.model('Room', roomSchema)

module.exports = roomModel