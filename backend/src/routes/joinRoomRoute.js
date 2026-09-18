const express = require('express')
const router = express.Router()
const roomModel = require('../models/room')

router.post('/', async (req,res)=>{
    //check the roomId
    const roomId = req.body.roomId
    //check in DB
    try{
        const response = await roomModel.findOne({
            roomId
        })
        return res.status(200).json({
            message: "The room exists",
            language: response.language
        })
    }catch(e){
        return res.status(404).json({
            message: "Room does not exist"
        })
    }
})

module.exports = router