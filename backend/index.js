const express = require('express')
const passport = require('passport');
require('dotenv').config();
const cors = require('cors')
const pool = require('./db')
const cookieParser = require('cookie-parser')
const http =require('http')
const {Server} =require('socket.io')
const socketHandler =require('./socket/socketHandler')


const app = express() ;

// Middleware
app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({ extended: false }));

app.use(cors({
  origin: "https://vynk-frontend.onrender.com",
  credentials: true
}));

app.use('/',require('./routes/authRoutes'));

app.use(passport.initialize());
app.use('/auth', require('./routes/authRoutes')) ;

app.get('/logout', (req, res) => {
  res.clearCookie('token'); // Clear the token cookie
  res.status(200).json({ message: 'Logout successful' });   
});

app.get('/profile', (req, res) => {
  if(req.session.user){
    res.json(req.session.user);
  }else{
    res.status(401).json({ error: 'not logged in' });
  }
});

// app.use('/room', require('./routes/room'));


//socket

const server = http.createServer(app);

const io =new Server(server,{
  cors:{
    origin: 'https://vynk-frontend.onrender.com',
    methods:['GET','POST'],
    credentials:true
  }
})


socketHandler(io);


const port =process.env.PORT||8001;
pool.initializeDatabase()
  .then(() => {
    console.log('Connected to PostgreSQL');
    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`Port ${port} is already in use. Stop the other server or set a different PORT in .env.`);
      } else {
        console.error('HTTP server error:', err);
      }
      process.exitCode = 1;
      pool.end();
    });
    server.listen(port, () => {
      console.log(`Server is running on ${port}`);
    });
  })
  .catch((err) => {
    console.error('PostgreSQL connection error:', err);
    process.exit(1);
  });
