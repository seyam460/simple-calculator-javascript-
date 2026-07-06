import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import mongoose from 'mongoose';
import cookieparser from 'cookie-parser';
import {
    REQUEST_TIME,
    MAX_JSON_SIZE,
    REQUEST_NUMBER,
    REQUEST_MESSAGE,
    WEB_CACHE
} from './src/config/config.js';


const app = express();

// app use Default middleware 
app.use(cors());
app.use(express.json({limit: MAX_JSON_SIZE}));
app.use(helmet());
app.use(cookieparser());

// Rate Limiter MiddleWare 
const limiter = rateLimit({
    windowMs:  REQUEST_TIME, // 15 minutes
    max:  REQUEST_NUMBER, // limit each IP to 100 requests per windowMs
    message : REQUEST_MESSAGE,
});

app.use(limiter);


// cache 
app.set('etag', WEB_CACHE);

// MongoDB Connection


// api routes 
app.use("/api/v1" , (await import('./src/routes/ApiUser.js')).default);


// APP LISTEN 
app.listen(PORT , () => {
    console.log(`Server is running on port ${PORT}`);
})