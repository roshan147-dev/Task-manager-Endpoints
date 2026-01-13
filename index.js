const express = require('express')
require('dotenv').config()
require('./src/db/mongoose')
const taskRouter = require('./src/routers/taskRouter')
const userRouter = require('./src/routers/userRouter')
const app = express()


app.use(express.json())
app.use(taskRouter)
app.use(userRouter)


const port = process.env.PORT || 4000
app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`)
})
