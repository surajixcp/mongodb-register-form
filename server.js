const express = require('express')
const mongoose = require('mongoose')
const path = require('path')
const port = 3000

const app = express()
app.use(express.static(__dirname))
app.use(express.urlencoded({extended:true}))

mongoose.connect('mongodb://127.0.0.1:27017/students')
const db = mongoose.connection
db.once('open',()=>{
    console.log('Mongodb Connection is Sucessfull')
})

const userSchema = new mongoose.Schema({
    reged_no:String,
    name:String,
    email:String,
    branch:String
})
const User = mongoose.model('data',userSchema)
app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'form.html'))
})

app.post('/post',async(req,res)=>{
    const {reged_no,name,email,branch} = req.body
    const user = new User({
        reged_no,
        name,
        email,
        branch
    })
    await user.save()
    console.log(user)
    res.send('Form Submission Sucessfull')

})

app.listen(port,()=>{
    console.log('server started')
})