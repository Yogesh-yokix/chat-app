import express from 'express';
import dotenv from 'dotenv';
import path from 'path'

import authRoutes from './src/routes/auth.route.js';
import messageRoutes from './src/routes/message.route.js';
import { connectDB } from './src/lib/db.js';

dotenv.config();

const app = express();
const __dirname = path.resolve()
const PORT = process.env.PORT

app.use(express.json())
console.log('stage index')

app.use('/api/auth',authRoutes)
app.use('/api/messages',messageRoutes)

if(process.env.NODE_ENV === 'production'){
    
    app.use(express.static(path.join(__dirname,'../frontend/dist/')))

    app.get(/.*/,(_,res)=>{
        res.sendFile(path.join(__dirname,'../frontend/dist/index.html'))
    })
}
 
app.listen(PORT,()=>{
    console.log(`server is listening at ${PORT}`);
    connectDB()
})