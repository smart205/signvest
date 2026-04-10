const express = require('express');
const app = express();
require('dotenv').config();
const logger = require('./src/middlewares/logger');

app.use(express.json());
app.use(logger);



app.listen(process.env.PORT || 3000, () => {
  console.log('Server is running on port ' + (process.env.PORT || 3000));
});