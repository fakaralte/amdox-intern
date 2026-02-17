const express = require('express');
const morgan = require('morgan');
const mongoose = require('mongoose');
const path = require('path');

const Candidate = require('./models/candidate');
const Employer = require('./models/employer');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(morgan('dev'));

// DB connection
const dbURI = 'mongodb+srv://lala:1234567890@job.ombrhwm.mongodb.net/job?retryWrites=true&w=majority';

mongoose.connect(dbURI)
  .then(() => console.log('Connected to DB'))
  .catch((err) => console.log(err));

// Routes
app.get('/register', (req, res) => {
  res.render('register');
});

app.get('/topbar', (req, res) => {
  res.render('partial/topbar');
})
app.get('/', (req, res) => {
  res.render('home');
});
app.get('/login', (req, res) => {
  res.render('login');
});

app.post('/candidate/register', async (req, res) => {
  try {
    const candidate = new Candidate(req.body);
    await candidate.save();
    res.send('Candidate Registered Successfully');
  } catch (err) {
    console.log(err);
    res.status(500).send('Error registering candidate');
  }
});

app.post('/employer/register', async (req, res) => {
  try {
    const employer = new Employer(req.body);
    await employer.save();
    res.send('Employer Registered Successfully');
  } catch (err) {
    console.log(err);
    res.status(500).send('Error registering employer');
  }
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
