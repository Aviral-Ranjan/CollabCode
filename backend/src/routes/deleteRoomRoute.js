const express = require('express')
const router = express.Router()
const roomModel = require('../models/room')

router.delete('/', async (req,res)=>{
    const roomId = req.body.roomId;
    const response = await roomModel.findOneAndDelete({
        roomId: roomId
    })
})

module.exports = router