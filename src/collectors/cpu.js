const process = require('process');

function getCpuMetrics() {
    return process.cpuUsage();
}

module.exports = getCpuMetrics;