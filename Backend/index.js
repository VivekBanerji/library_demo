const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const { connectDB } = require("./config/db");
const { handleGenericErrors } = require("./utils/error");
require("dns").setServers(["8.8.8.8", "1.1.1.1"]);
const { userRouter } = require("./routes/userRoute");
const { bookRouter } = require("./routes/bookRoute");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "https://library-demo-gm2f.vercel.app",
  credentials: true,
  methods: ['get', 'post', 'delete', 'put', 'option']
}))
connectDB();

app.use('/api/v1/user', userRouter);
app.use("/api/v1/books", bookRouter);

app.use(handleGenericErrors);

app.use((req, res) => {
    res.status(400).json({
        message: "end point does not exist",
    });
});

const port = 3005;

app.listen(port, () => {
    console.log(`===== server started on : http://localhost:${port}`);
});