// import express from "express";
// const app = express();
// const PORT = 3000;
// app.use(express.json());


// app.use((req, res, next) => {
//     console.log(`${req.method} ${req.url}`)
//     next();
// })

// app.use((req, res, next) => {
//     req.requestTime = new Date().toLocaleString();
//     next();
// })

// let requestCount = 0;
// app.use((req, res, next) => {
//     requestCount++;
//     console.log(`Total Request : ${requestCount}`);
//     next();
// })

// app.use((req, res, next) => {
//     const password = req.body.password;
//     if (password !== "1234") {
//         return res.status(401).json({
//             message: "HI, u r in the wrong route due to password try another one "
//         })
//     }
//     next();
// })

// app.get("/stats", (req, res) => {
//     res.json(
//         {
//             totalrequest: requestCount
//         })
// })
// function errorHandler(err, req, res, next) {
//     console.error(err.message);
//     res.status(500).json(
//         {
//             message: "Something Went Wrong on the Server "
//         });
// }

// app.get("/crash", (req, res, next) => {
//     return next(new Error("Test crash"))
// })

// app.use(errorHandler);
// app.listen(PORT, () => {
//     console.log(`Your server is running on port : ${PORT}`)
// })


import express from "express";
import { connectDB } from './config/db.js';
import studentRoutes from "./routes/studentRoutes.js";
import dotenv from 'dotenv';
dotenv.config();
import router from './routes/authRoute.js';
import verifyToken from './middleware/verifyToken.js';

const app = express();

connectDB();


app.use(express.json());
app.use("/api/students", studentRoutes);
app.use("/api/auth", router);
// app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
