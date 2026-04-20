const express = require('express'); 
const cors = require('cors');
const mongoose = require('mongoose');

require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

//Middleware
app.use(cors());
app.use(express.json());


//Mongodb Connection
const uri = process.env.ATLAS_URI || "";
// No need for useNewUrlParser, useCreateIndex, or useUnifiedTopology
mongoose.connect(uri);
const connection = mongoose.connection;
connection.once('open', () => {
    console.log("MongoDB database connection is established.");
});
// Good practice: Add an error listener too
connection.on('error', (err) => {
    console.error("MongoDB connection error:", err);
});


app.listen(port, ()=> {
    console.log(`Server is running in port : ${port}`);
})
