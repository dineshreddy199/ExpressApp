const express=require('express');

const app=express();

const PORT=3000;

app.get('/',(req,res)=>{
    res.send(`Hello Homek from Express`);
})

app.get('/about',(req,res)=>{
    res.send(`Hello about from Express`);
})

app.get('/contact',(req,res)=>{
    res.send(`Hello contact from Express`);
})

app.get('/user/:username',(req,res)=>{
    const username=req.params.username;
    res.send(`Welcome ${username}`);
})

//search?keyword=express
app.get('/search',(req,res)=>{
    const keyword=req.query.keyword;
    res.send(`Searching for ${keyword}`);
})

app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
})