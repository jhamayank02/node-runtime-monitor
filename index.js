const path = require('path');
const fs = require('fs');

const startCollector = require('./src/scheduler/startCollector');
const metricsRoute = require('./src/middlewares/metricsRoute');
const metricsStore = require('./src/store/metricStore');

let initialized = false;

function monitor(options = {}) {

    if (!initialized) {
        initialized = true;

        const interval = options.interval || 5000;
        startCollector(interval);
    }

    return function (req, res, next) {
        next();
    }
}

function metricsHandler(req, res) {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(metricsStore));
}

function dashboardHandler(options = {}) {
    const metricsPath = options.metricsPath || '/status';

    return function (req, res) {
        const filePath = path.join(__dirname, 'src', 'public', 'index.html');
        fs.readFile(filePath, 'utf-8', (err, html) => {

            if (err) {
                res.statusCode = 500;
                return res.end('Failed to load dashboard');
            }

            // Inject metrics route
            html = html.replace(
                '__METRICS_PATH__',
                metricsPath
            );

            res.setHeader('Content-Type', 'text/html');

            res.end(html);
        });
    }
}

module.exports = {
    monitor,
    metricsHandler,
    dashboardHandler
};