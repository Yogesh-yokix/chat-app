import jwt from "jsonwebtoken";

export const generateToken = (userId, res) => {

    const {JWT_SECRET} = process.env;
    if (!JWT_SECRET) {
        throw new Error("JWT_SECRET is not configured")
    }
    
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" })

    res.cookie("jwt", token,
        {
            maxAge: 7 * 60 * 60 * 24 * 1000,
            httpOnly: true,
            sameSite: 'strict',
            secure: process.env.NODE_ENV === 'development' ? false : true
        })

    return token
} 