const { z } = require('zod')

const roomDataValid = z.object({
    roomId: z.string().length(5),
    language: z.string().min(1)
})

module.exports = roomDataValid






