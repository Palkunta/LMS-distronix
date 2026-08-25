require("dotenv").config();

const bookRoutes = require("./routes/bookRoutes");
const userRoutes = require("./routes/userRoutes");
const recordRoutes = require("./routes/recordRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const bookCopyRoutes = require("./routes/bookCopyRoutes");
const statisticsRoutes = require("./routes/statisticsRoutes");
const authRoutes = require("./routes/authRoutes");

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const app = express() ;


// --> Global Middleware

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(morgan("dev"));

// Route

app.get("/", (req , res) => {
    res.status(200).json({
        message : "LMS API is running"
    });
})

app.use("/api/statistics", statisticsRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/books", bookRoutes);
app.use("/api/users",userRoutes);
app.use("/api/records",recordRoutes);
app.use("/api/payments",paymentRoutes);
app.use("/api/book-copies",bookCopyRoutes);

// Error Handler

app.use( ( err , req , res , next ) => {

    console.log(err);

    res.status(500).json({
        message : "Internal Server Error"
    });

})

module.exports = app ;