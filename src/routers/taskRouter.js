const express = require('express')
const Task = require('../models/task')
const auth =require('../middlewares/auth')

const router = new express.Router()

router.post('/task', auth , async(req,res)=>{
    const newtask = new Task({
        ...req.body,
        owner: req.user._id
    })
    
    try {
        await newtask.save()
        res.send(newtask)
    } catch (error) {
      res.status(404).json(error)
    }
})

 
// GET /task to get all tasks
// GET /task?completed=true/false
// GET /task?sortBy=createdAt=desc
// pagination --limit&skip
router.get('/task', auth, async (req, res) => {
    const match = {}
    const sort = {}
    const options = {sort}
    if (req.query.completed) {
        match.completed = req.query.completed === 'true'
    }

    if(req.query.limit){
        options.limit = parseInt(req.query.limit)
    }

    if(req.query.skip){
        options.skip = parseInt(req.query.skip)
    }

    if(req.query.sortBy){
        const parts = req.query.sortBy.split(':')
        options.sort[parts[0]] = parts[1] === 'desc' ? -1 : 1
    }
    try {
        const tasks = await Task.find(match, null, options)
        res.send(tasks)
    } catch (error) {
        res.status(500).json({ mess: "Internal error" })
    }
})

router.get('/task/:id',auth, async(req,res)=>{
      const _id = req.params.id
    try {
        const task = await Task.findOne({_id, owner: req.user._id})
        if(!task){
            return res.status(404).json({mess: "task not found"})
        }
        res.send(task)
    } catch (error) {
           res.status(500).send(error)
    }
})

router.put('/task/:id',auth, async(req,res)=>{
    const updates = Object.keys(req.body)
    const allowedUpdate = ['description', 'completion']
    const isValidUpdate = updates.every((update)=> allowedUpdate.includes(update))

    if(!isValidUpdate){
        res.status(404).send({error: "Invalid update"})
    }
    try {
        const task = await Task.findOne({_id: req.params.id, owner: req.user._id})
        if(!task){
            res.status(404).send("You are not authorized")
        }
        updates.forEach((update)=> task[update] = req.body[update])
        await task.save()
        res.send(task)

    } catch (error) {
        res.send(error)
    }
})

router.delete('/task/:id',auth, async(req,res)=>{
   try {
      const task = await Task.findOneAndDelete({_id: req.params.id, owner: req.user._id})
      if(!task){
        res.status(404).json({mess: " Task not found"})
      }
      res.send(task)
   } catch (error) {
    res.send(error)
   }
})

module.exports = router