const metricsStore = require('../store/metricStore');

function metricsRoute(req, res) {
    res.json(metricsStore);
}

module.exports = metricsRoute;