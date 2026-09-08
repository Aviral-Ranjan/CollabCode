const mongoose = require('mongoose')
require('dotenv').config();
const DB_NAME = require('./constants')

async function connectDB(){
    try{
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
        console.log(` \n Connected to DB! HOST: ${connectionInstance.connection.host}`)
    } catch(error){
        console.log(`Not able to connect to DB due to error: ${error}`)
        process.exit(1)
    }
}

module.exports = {
    connectDB
}