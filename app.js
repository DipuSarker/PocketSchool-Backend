const express = require('express');
const app = express();

//use cookie parser
const cookieParser = require('cookie-parser');
app.use(cookieParser());

// For parse json data 
app.use(express.json());
app.use(express.urlencoded({extended: true}));

const sessionStorage = {};

app.post('/login', (req, res) => {
  const {username} = req.body;
  res.cookie('name', username, {maxAge: 900000, httpOnly: true});
  sessionStorage[username] = {loggedin: true};
  res.send('Cookie is set..');
})


app.get('/protected', (req, res) => {
  const {name} = req.cookies;
// if (name === 'Dipu')
  if (sessionStorage[name] && sessionStorage[name].loggedin) {
    res.send(`Hello ${name}, you have access to this protected route`);
  } else {
    res.status(401).send('Unauthorized');
  }
});

app.listen(3000, () => {
    console.log('Server is running on https://localhost:3000/');
    
})