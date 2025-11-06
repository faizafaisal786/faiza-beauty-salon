const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to get appointments
app.get('/api/appointments', (req, res) => {
  fs.readFile(path.join(__dirname, 'data', 'appointments.json'), 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading appointments file:', err);
      return res.status(500).json({ message: 'Error retrieving appointments' });
    }
    res.json(JSON.parse(data));
  });
});

// API endpoint to add a new appointment
app.post('/api/appointments', (req, res) => {
  const newAppointment = req.body;
  fs.readFile(path.join(__dirname, 'data', 'appointments.json'), 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading appointments file:', err);
      return res.status(500).json({ message: 'Error processing appointment' });
    }
    const appointments = JSON.parse(data);
    appointments.push(newAppointment);
    fs.writeFile(path.join(__dirname, 'data', 'appointments.json'), JSON.stringify(appointments, null, 2), 'utf8', (err) => {
      if (err) {
        console.error('Error writing appointments file:', err);
        return res.status(500).json({ message: 'Error saving appointment' });
      }
      res.status(201).json(newAppointment);
    });
  });
});

// Catch-all for any other requests to serve index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});