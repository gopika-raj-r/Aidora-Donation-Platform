const express = require('express');
const db = require('./config/db');
var bodyParser = require('body-parser');
var cors = require('cors');
const session = require('express-session');
const path = require('path'); // Import the path module
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));

// parse application/json
app.use(bodyParser.json());
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
}));

const port = process.env.PORT || 4000;


const adminRouter = require('./Routes/adminRouter');
// const stateRouter = require('./Routes/stateRouter'); // Ensure this is the correct path
const agentRouter = require('./Routes/agentRouter');
const authRouter = require('./Routes/Router');
const recipientRouter = require('./Routes/recipientRouter');

db();


app.get('/', (req, res) => { res.send('Loaded'); });
// app.use('/state', stateRouter);
app.use('/admin', adminRouter);
app.use('/agent', agentRouter);
app.use('/auth', authRouter);
app.use('/recipient', recipientRouter);



// Serve static files from the uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 404 Handler
app.use((req, res, next) => {
    res.status(404).json({ message: "Route not found" });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Internal Server Error", error: err.message });
});

app.listen(port, () => { console.log('Server Is Running'); });
