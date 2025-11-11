const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const devicesRouter = require('./routes/devices');
const binsRouter = require('./routes/bins');
const jobsRouter = require('./routes/jobs');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/devices', devicesRouter);
app.use('/api/bins', binsRouter);
app.use('/api/jobs', jobsRouter);

app.get('/', (req, res) => res.json({ name: 'Waste Genie API', status: 'ok' }));

module.exports = app;
