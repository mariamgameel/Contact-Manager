require("dotenv").config();
const express = require ("express");
const mongoose = require ("mongoose");
const main = express();
main.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/contactDB")
.then(()=>console.log("Connected to mongoDB"))
.catch(err=>console.error("Could not connect",err));
const port = process.env.PORT || 3000;
main.get("/",(req,res)=>{
    res.send(`server is running on port${port}`);
});


main.post("/api/contacts",async(req,res)=>{
    try{
        const newContact = new Contact(req.body);
        const savedContact = await newContact.save();
        res.status(201).json(savedContact);
    } catch(error){
        res.status(400).json({error: error.message});
    }
});
main.get("/api/contacts",async(req,res)=>{
    try{
        const contacts = await Contact.find();
        res.json(contacts);
    } catch (error){
        res.status(500).json({error: error.message});
    }
});
main.listen(port,()=>{
    console.log(`server is running on port${port}`);
});