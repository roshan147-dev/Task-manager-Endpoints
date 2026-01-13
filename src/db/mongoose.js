const mongoose = require('mongoose')

const MongoUrl = 'mongodb://localhost:27017'
mongoose.connect(MongoUrl)

const db = mongoose.connection;

db.on('connected', ()=> {
    console.log('Connected to MongoDB server')
})
db.on('error', ()=> {
    console.log('Unable to Connect with MongoDB server')
})
db.on('disconnected', ()=> {
    console.log('disconnected to MongoDB server')
})

 