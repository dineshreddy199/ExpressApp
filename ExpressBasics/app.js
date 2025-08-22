const express=require('express');
const { searchController, usernameController } = require('./controller.js');

const app=express();

const PORT=3000;

app.get('/',(req,res)=>{
    res.send(`Hello Home from Express`);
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


/* External Route */
app.get('/user/:username',usernameController)

//search?keyword=express
app.get('/search',searchController)

/* METHOD */
app.get('/user',(req,res)=>{
    res.json(req.query);
})

app.use(express.json());
app.post('/user',(req,res)=>{
    const {name,email}=req.body;
    res.json({
        message:`User ${name} with email ${email} created Sucessfully`
    });
})
app.put('/user/:id',(req,res)=>{
    const userId=req.params.id;
     const {name,email}=req.body;
    res.json({
        message:`User ${userId} updated to ${name}, ${email} Sucessfully`
    });
})
app.delete('/user/:id',(req,res)=>{
    const userId=req.params.id;
     const {name,email}=req.body;
    res.json({
        message:`User with ID ${userId} was Deleted Sucessfully`
    });
})

//Using Dynamic Routing
app.get('/things/:name/:id',(req,res)=>{
    const {name,id}=req.params;
    res.json({name,id})
})

//catch-all invalid Routes
// app.get('*', (req, res) => {
//     res.send('sorry');
// });


//used for all routes
app.use((req,res,next)=>{
    console.log('Time Stamp : '+Date.now());
    next();
})

//used for pertaicular route
app.use('/users',(req,res,next)=>{
    console.log('Time Stamp : '+Date.now());
    next();
})




app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
})