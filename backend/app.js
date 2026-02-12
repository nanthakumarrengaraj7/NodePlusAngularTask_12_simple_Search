// app.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const router = require('./routes/userRoute');
const dotenv = require('dotenv').config();

const app = express();

app.use(express.json());
app.use(cors());

app.listen(process.env.PORT, () => {
    console.log(`app listening on the port ${process.env.PORT}`)
})

app.use('/api', router);

mongoose.connect(process.env.DB_URL).then((con) => {
    console.log(`Db connected Successfull`, con.connection.host);
}).catch((error) => console.log(`Db connected`, error));