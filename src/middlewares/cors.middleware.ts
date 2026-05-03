import cors, { CorsOptions } from 'cors';


const allowedOrigins = [
    'http://localhost:3000',
    '*',
];

const corsOptions: CorsOptions = {
    origin: (origin, callback)=>{
        if(!origin)return callback(null, true);
        if(allowedOrigins.includes(origin)){
            return callback(null, true);
        }
        return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 200,
};

export const corsMiddleware = cors(corsOptions);