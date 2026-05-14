const process = require('process');

function getMemoryMetrics() {
    return process.memoryUsage();
}

module.exports = getMemoryMetrics;