const express=require('express');
const router = require('./Routers/productRoutes');
const app=express();

const PORT=3000;

app.use(express.json())
app.get('/',(req,res)=>{
    res.send(`Hello Home from Express`);
})

app.use('/product',router);

app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
})