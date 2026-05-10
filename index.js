const express=require ("express")
const mongoose =require ("mongoose")
mongoose.connect('mongodb://127.0.0.1:27017/contact-crud')
.then(() => console.log("database connected"))
const contact= require("./models/contects.model")

const app= express()
//middleware
app.set('view engine','ejs')
app.use(express.urlencoded({extended:false}))
app.use(express.static('public'))
//routes

app.get('/',async(req,res)=>{
    const contect = await contact.find()
    res.render("home", {contects:contect})
})
app.get('/show-contect/:id',async(req,res)=>{
    const contect = await contact.findOne({_id:req.params.id})
   // res.json(contect)
    res.render('show-contect' ,{contact:contect})
})
app.get('/add-contect',(req,res)=>{'add-contect'})
app.post('/add-contect/:id',(req,res)=>{})
app.get('/update-contect/:id',(req,res)=>{'update-contect'})
app.post('/update-contect',(req,res)=>{})
app.post('/delete-contect',(req,res)=>{})


app.listen(3000 ,()=>{
    console.log("server starting successfully om port 3000")
})