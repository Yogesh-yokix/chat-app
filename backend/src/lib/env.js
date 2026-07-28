import dotenv from 'dotenv'
dotenv.config();

export const ENV = {
    PORT: process.env.PORT,
    MONGO_URL: process.env.MONGO_URL,
    NODE_ENV: process.env.NODE_ENV,
    JWT_SECRET: process.env.JWT_SECRET,
    GMAIL_USER: process.env.GMAIL_USER,
    GMAIL_APP_PASS: process.env.GMAIL_APP_PASS,
    CLIENT_URL: process.env.CLIENT_URL,
}

