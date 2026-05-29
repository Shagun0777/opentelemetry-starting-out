const PORT = process.env.PORT || '8080';

const express = require('express');
const axios = require('axios');

const { countAllRequests } = require('./monitoring-frontend');

const app = express();

app.use(countAllRequests);

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.get('/date', (req, res) => {
  res.json({
    today: new Date(),
  });
});

app.get('/middle-tier', async (req, res) => {
  try {
    const response = await axios.get(
      `http://localhost:8081/backend`
    );

    res.json({
      service: 'middle-tier',
      backendResponse: response.data,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

app.listen(parseInt(PORT, 10), () => {
  console.log(
    `Listening for requests on http://localhost:${PORT}`
  );
});