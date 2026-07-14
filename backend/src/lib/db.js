import mongoose from "mongoose";

export const connectDB = async ()=>{

    try {
        const conn = await mongoose.connect(process.env.MONGO_URL)
        console.log('DATABASE connected',conn.connection.host)
        
    } catch (error) {
        console.error('error connecting to DB',error)
        process.exit(1)
    }
}

