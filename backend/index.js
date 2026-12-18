// import express from "express";
// import dotenv from "dotenv";
// import databaseConnection from "./utils/database.js";
// import cookieParser from "cookie-parser";
// import userRoute from "./routes/userRoute.js";
// import cors from "cors";

// // Load environment variables before using them
// dotenv.config({
//     path: ".env"
// });

// databaseConnection();

// const app = express();
// app.use(express.urlencoded({ extended: true }));
// app.use(express.json());
// app.use(cookieParser());

// const corsOptions = {
//     origin: 'http://localhost:3000',
//     credentials: true
// };
// app.use(cors(corsOptions));

// app.use("/api/v1/user", userRoute);
// app.listen(process.env.PORT, () => {
//     console.log(`Server listening at port ${process.env.PORT}`);
// });









import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

import databaseConnection from "./utils/database.js";
import userRoute from "./routes/userRoute.js";

dotenv.config();

const app = express();

const allowedOrigins = [
    "http://localhost:3000",
    "https://movies-frontend-steel-five.vercel.app"
];

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Movies backend is running"
    });
});

app.use(async (req, res, next) => {
    try {
        await databaseConnection();
        next();
    } catch (error) {
        console.error("Database connection error:", error);
        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

app.use("/api/v1/user", userRoute);

export default app;