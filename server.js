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
import config from "./config/config.js";
// import logger from "./middleware/logger.js";
// import errorHandler from "./middleware/errorHandler.js";
import studentRoutes from "./routes/studentRoutes.js";

const app = express();
// --- middleware (order matters) ---

app.use(express.json()); // read JSON bodies

// app.use(logger); // log every request

// --- routes ---
app.use("/api/students", studentRoutes);

// --- error handler (always last) ---

// app.use(errorHandler);

app.listen(config.port, () => {
    console.log(`${config.appName} running on http://localhost:${config.port}`);
});
