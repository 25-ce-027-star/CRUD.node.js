import mongoose from "mongoose"
import contact from "../models/contects.model.js"

export const getcontacts = async(req, res) => {
    const contect = await contact.find()
    res.render("home", {contects: contect})
}

export const getcontact = async(req, res) => {
    if(!mongoose.Types.ObjectId.isValid(req.params.id)){
        return res.render('404', {massage:"invalid id"})
    }
    try{
        const contect = await contact.findOne({_id: req.params.id})
        if(!contect) return res.render('404', {massage:"contact not found"})
        res.render('show-contect', {contact: contect})
    }catch(error){
        res.render('500', {massage: error})
    }
}

export const addcontactpage = (req, res) => {
    res.render('add-contect')
}

export const addcontact = async(req, res) => {
    await contact.create(req.body)
    res.redirect("/")
}

export const updatecontactpage = async(req, res) => {
    if(!mongoose.Types.ObjectId.isValid(req.params.id)){
        return res.render('404', {massage:"invalid id"})
    }
    try{
        const contect = await contact.findById(req.params.id)
        if(!contect) return res.render('404', {massage:"contact not found"})
        res.render('update-contect', {contact: contect})
    }catch(error){
        res.render('500', {massage: error})
    }
}

export const updatecontact = async(req, res) => {
    if(!mongoose.Types.ObjectId.isValid(req.params.id)){
        return res.render('404', {massage:"invalid id"})
    }
    await contact.findByIdAndUpdate(req.params.id, req.body)
    res.redirect("/")
}

export const deletecontact = async(req, res) => {
    if(!mongoose.Types.ObjectId.isValid(req.params.id)){
        return res.render('404', {massage:"invalid id"})
    }
    await contact.findByIdAndDelete(req.params.id)
    res.redirect("/")
}
