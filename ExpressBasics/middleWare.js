const express=require('express');

const app=express();

const PORT=3000;

app.get('/user',(req,res)=>{
    res.send(`Hello Home from Express`);
})


app.use((req,res,next)=>{
    console.log("Start");

    res.on('finish',()=>{
        console.log('End');
    })
    next();
})

app.use('/',(req,res,next)=>{
    console.log('Middle')
    res.send('Hello Express')
})


//set EJS as view Engine
app.set('view engine','ejs')
app.get('/admin',(req,res)=>{
    const username='John Doe'
    res.render('index',{username})
})

//set public(Folder Files)
app.use(express.static('public'))

app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
})