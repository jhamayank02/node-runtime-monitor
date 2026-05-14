const process = require('process');

function getProcessMetrics() {
    return {
        pid: process.pid,
        platform: process.platform,
        uptime: process.uptime()
    }
}

module.exports = getProcessMetrics;