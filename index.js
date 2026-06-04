const express = require('express');
const _ = require('lodash');
const minimist = require('minimist');
const axios = require('axios');

const app = express();
const port = process.env.PORT || 3000;

// Simple usage of minimist
const args = minimist(process.argv.slice(2));

app.get('/', (req, res) => {
  // Vulnerable merge using lodash (prototype pollution)
  const query = req.query;
  const user = {};
  
  _.defaultsDeep(user, query);

  res.send({
    message: 'Hello World!',
    userInfo: user
  });
});

app.get('/fetch', async (req, res) => {
  // Vulnerable axios request (SSRF)
  const url = req.query.url;
  try {
    const response = await axios.get(url);
    res.send(response.data);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

app.listen(port, () => {
  console.log(`Vulnerable app listening on port ${port}`);
});
