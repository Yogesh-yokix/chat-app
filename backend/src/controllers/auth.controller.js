import User from '../models/User.js'
import bcrypt from 'bcryptjs'
import { generateToken } from '../models/utils.js'


export const signup = async (req,res) =>{
    const {fullName,email,password} = req.body
    console.log('stage1')
    try {
        if(!fullName || !email || !password) return res.status(400).json({Message:"all fields are required"})

        if (password.length() < 6) return res.status(400).json({Message:"password must be atleats 6 characters"})


        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email)) return res.status(400).json({Message:"invalid email formate"})

        const user = await User.findOne({email})
        if(user) return res.status(400).json({Message:"user already exist"})

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)

        const newUser = new User({
            fullName,
            email,
            password:hashedPassword
        })
        
        if(newUser) {
            generateToken(newUser._id,res)
            await newUser.save()
            res.status(200).json({
                _id:newUser._id,
                email:newUser.email,
                profilePic:newUser.profilePic,
            })
        }
        else{
            res.status(400).json({Message:"invalid user data"})
        }


    } catch (error) {
        console.log("error in signup block",error)
        res.status(500).json({Message:"internal server error"})
    }
}

export const login = async (req,res)=>{
    try {
        const {email,password} = req.body

        if(!email || !password)
    } catch (error) {
        
    }
}