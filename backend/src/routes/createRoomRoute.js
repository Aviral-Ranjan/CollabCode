const express = require('express')
const { nanoid } = require('nanoid')
const router = express.Router()
const roomModel = require('../models/room')
const roomDataValid = require('../services/dataValidation')

router.post('/', async (req,res)=>{
    const language = req.body.language
    const roomId = nanoid(5)

    const result = roomDataValid.safeParse({
        roomId,
        language
    })

    if(!result.success){
        res.status(401).json({
            error: result.error
        })
    }
    else{
        // storing into DB
        try{
            const response = await roomModel.create({
                roomId: result.data.roomId,
                language: result.data.language
            })
        }catch(error){
            res.status(401).json({
                message: error
            })
        }
        res.status(200).json({
            message: "Successfully created a room",
            roomId: roomId
        })
        
    }
})

module.exports = router
























