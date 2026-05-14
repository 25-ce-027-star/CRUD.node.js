//const express=require ("express")
import express from "express"


import ContectRoutes from "./view/routes/contact.routes.js"


import { connectDB } from "./config/database.js"

const PORT=process.env.PORT 
//const mongoose =require ("mongoose")
//function  call
connectDB( )

//const contact= require("./models/contects.model")

const app= express()
//middleware
app.set('view engine','ejs')
app.use(express.urlencoded({extended:false}))
app.use(express.static('public'))
//routes

app.use("/",ContectRoutes)
app.listen(PORT ,()=>{
    console.log(`server starting successfully om port ${PORT}`)
})