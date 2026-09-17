const express = require('express')
const router = express.Router()
const roomModel = require('../models/room')

router.post('/', async (req,res)=>{
    //check the roomId
    const roomId = req.body.roomId
    //check in DB
    const response = await roomModel.findOne({
        roomId
    })
    if(!response){
        res.status(404).json({
            message: "Room does not exist"
        })
    }
    res.status(200).json({
        message: "The room exists",
        language: response.language
    })
    
})

module.exports = router