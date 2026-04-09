const express = require('express');
const fs = require('fs');
const app = express();

app.use((req, res, next) => {
    const agent = (req.headers['user-agent'] || 'unknown').replace(/,/g, '');
    const time = new Date().toISOString();
    const method = req.method;
    const resource = req.url;
    const version = `HTTP/${req.httpVersion}`;
    const status = 200;

    const logLine = `${agent},${time},${method},${resource},${version},${status}\n`;

    fs.appendFile('log.csv', logLine, (err) => {
        if (err) {
            console.error('Error writing to file');
        }
    });

    console.log(logLine);
    next();

});

app.get('/', (req, res) => {
    res.status(200).send('ok');

});

app.get('/logs', (req, res) => {
    fs.readFile('log.csv', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error reading logs');
        }
        const lines = data.split('\n').slice(1);

        const logs = lines .filter(line => line).map(line => {
            const [Agent, Time, Method, Resource, Version, Status] = line.split(',');
            return { Agent, Time, Method, Resource, Version, Status };
        });
        res.json(logs);
    });
});

module.exports = app;
