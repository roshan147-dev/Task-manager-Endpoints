const express = require('express')
const Users = require('../models/user')
const auth = require('../middlewares/auth')
const multer = require('multer')
const sharp = require('sharp')
const router = new express.Router()

router.post('/users', async (req, res) => {
    const newUser = new Users(req.body)
    try {
     
        await newUser.save()
        const token = await newUser.generateAuthToken()
        res.status(201).send({newUser, token})
    } catch (error) {
        console.log(error)
        res.status(500).send(error.message)
    }
})

router.post('/users/login', async(req, res)=>{
    try {
        const user = await Users.findByCredentials(req.body.email, req.body.password)
        const token = await user.generateAuthToken()
        res.send({user , token})
    } catch (error) {
        res.status(404).send(error)
    }
})

router.post('/users/logout', auth , async(req,res)=>{
    try {
        req.user.tokens = req.user.tokens.filter((token)=>{
          return token.token !== req.token
        })
        await req.user.save()
        res.send()
    } catch (error) {
        res.status(500).send(error)
    }
})


router.post('/users/logoutAll',auth, async(req, res)=>{
    try {
        req.user.tokens = []
        await req.user.save()
        res.send()
    } catch (error) {
        res.status(500).send(error)
    }
})

router.get('/users/me', auth, async (req, res) => {
  res.send(req.user)  
})
router.get('/users', async (req, res) => {
 try {
    const user = await Users.find({})
    res.status(200).send(user)
 } catch (error) {
    res.status(404).send(error)
 } 
})

router.put('/users/me',auth, async (req, res) => {
    const updates = Object.keys(req.body)
    const allowedUpdate = ['name', 'email', 'password']
    const isValidUpdate = updates.every((upd) => allowedUpdate.includes(upd))
    if (!isValidUpdate) {
        res.status(404).send({ error: "Invalid Update" })
    }
    try {
       
        updates.forEach((upadate) => req.user[upadate] = req.body[upadate])
        await req.user.save()
        res.status(200).send(req.user)
    } catch (error) {
        console.log(error)
        res.status(404).send(error)
    }
})

router.delete('/users/me',auth, async (req, res) => {
    try {
         await Users.findByIdAndDelete(req.user._id)
        res.send(req.user)
    } catch (error) {
        res.status(500).send(error)
    }
})
const upload = multer({
   
    limits:{
        fileSize: 100000     /*1mb = 1000000 */
    },
    fileFilter(req, file, cb){
       if(!file.originalname.match(/\.(jpeg|jpg|png|webp|jfif)$/)){
         return cb(new Error("Please choose a valid file"))
       }
          cb(undefined, true)
    }
})

router.post('/users/me/avatar',auth , upload.single('avatar'), async(req, res) => {
    const buffer = await sharp(req.file.buffer).resize({width: 250, height:300}).png().toBuffer()
    req.user.avatar = buffer
    await req.user.save()
     
  res.send({
    message: "Avatar Successfully Uploaded"
  })
},(error, req, res, next)=>{
    res.status(400).send({error: error.message})
})

router.delete('/users/me/avatar', auth, async(req,res)=>{
    req.user.avatar = undefined
     await req.user.save()
     res.send()
})

router.get('/users/:id/avatar', async(req,res)=>{
    try {
        const user = await Users.findById(req.params.id)
        if(!user || !user.avatar){
            throw new Error
        }
        res.set('Content-Type', 'image/png')
        res.send(user.avatar)

    } catch (error) {
        res.status(400).send()
    }
})
module.exports = router