const mongoose = require('mongoose')
const clientSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    id:{
        type: String,
        required: true
    }
})

const clientModel = mongoose.model('Client', clientSchema)

module.exports = clientModel
