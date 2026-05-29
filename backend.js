const express = require('express');
const { countAllRequests } = require('./monitoring-backend');

const app = express();

app.use(countAllRequests);

app.get('/backend', (req, res) => {
  res.json({
    service: 'backend-service',
    timestamp: new Date(),
  });
});

app.listen(8081, () => {
  console.log('Backend service listening on 8081');
});