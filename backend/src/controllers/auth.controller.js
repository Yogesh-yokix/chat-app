import User from '../models/User.js'
import bcrypt from 'bcryptjs'
import { generateToken } from '../models/utils.js'
import { sendWelcomeEmail } from '../emails/emailHandlers.js'
import {ENV} from '../lib/env.js'

export const signup = async (req,res) =>{
    const {fullName,email,password} = req.body
    try {
        if(!fullName || !email || !password) return res.status(400).json({Message:"all fields are required"})

        if (password.length < 6) return res.status(400).json({Message:"password must be atleats 6 characters"})

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email)) return res.status(400).json({Message:"invalid email formate"})

        const user = await User.findOne({email})
        if(user) return res.status(400).json({Message:"user already exist"})

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)
        console.log('stage 1')

        const newUser = new User({
            fullName,
            email,
            password:hashedPassword
        })
        
        if(newUser) {
            //save the user first and give the token to the user 
            //to pervent from provideing the token without save it in database 
            const savedUser = await newUser.save() 
            generateToken(savedUser._id,res)

            //generateToken(newUser._id,res)
            //await newUser.save()
            
            res.status(201).json({
                _id:newUser._id,
                email:newUser.email,
                profilePic:newUser.profilePic,
            })

            try {
                await sendWelcomeEmail(savedUser.email,savedUser.fullName,ENV.CLIENT_URL)
            } catch (error) {
                console.error("failed to send welcome email:",error)
            }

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
    const {email,password} = req.body

    try {
        const user = await User.findOne({email})
        if(!user) return res.status(400).json({Message:"Invalid credentials"})

        const isPasswordCorrect = await bcrypt.compare(password,user.password)
        if(!isPasswordCorrect) return res.status(400).json({Message:"Invalid credentials"})

        generateToken(user._id,res)

        res.status(201).json({
            _id:user._id,
            email:user.email,
            profilePic:user.profilePic,
        })

    } catch (error) {
        console.error("Error in login controller:",error)
        res.status(500).json({Message:"Internal Server Error"})
    }
}


export const logout = async (req,res)=>{
    res.cookie("jwt","",{maxAge:0})
    res.status(200).json({Message:"Logged out succesfully"})
}


