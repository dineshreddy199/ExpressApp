import express from 'express';
import multer from 'multer';
import { diskStorage,memoryStorage } from 'multer';

const app=express();
const PORT=5000;

const upload=multer({
    storage,
    limits:{
        fileSize:1024000
    }
})

app.use(express.urlencoded({extended:true}))
app.use(upload.single('image'))

app.get('/',(req,res)=>{
    res.send("Hello From Multer File")
})

app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
})