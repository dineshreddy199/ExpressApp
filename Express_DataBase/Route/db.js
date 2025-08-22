import mongoose from "mongoose";

export const connectDB=async ()=>{

const DB_URL='mongodb+srv://admin:Admin@cluster0.upani9l.mongodb.net/person'

await mongoose
.connect(DB_URL)
.then(()=>{
    console.log(`DataBase Connected`);
    
})

}