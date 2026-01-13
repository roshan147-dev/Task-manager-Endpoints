 const jwt = require('jsonwebtoken')
 require('dotenv').config()
 const Users = require('../models/user')

const auth = async(req, res, next)=>{
    try {
        const token = req.header('Authorization').replace('Bearer ','')
       const decode = jwt.verify(token,  process.env.SECRET_KEY)
       const user = await Users.findOne({_id: decode._id, 'tokens.token': token})
       if(!user){
        throw new Error
       }
       req.token = token
       req.user = user
       next()
    } catch (error) {
        res.status(404).send({error: "You not authorized"})
    }
}

module.exports = auth