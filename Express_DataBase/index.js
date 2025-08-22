import express from 'express';
import mongoose from 'mongoose';
import { connectDB } from './Route/db.js';
import { person } from './Model/person.js';

const app=express();
const PORT=4000;

await connectDB();

app.get('/',(req,res)=>{
    res.send("Hello From Express DataBase")
})

app.use(express.json())
//Route methods

//Creating/Saving the Data
app.post('/person',async (req,res)=>{
    const {email,name,age}=req.body
    const newPerson=new person({
        name,
        age,
        email
    })
    await newPerson.save()
    console.log(newPerson)
    res.send('Person Added')
})

//Updating the Saved Data
app.put('/person',async (req,res)=>{
    const {age}=req.body

    const personData=await person.find({age})
    console.log(personData)
    res.send('Person Updated')
})

app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
})