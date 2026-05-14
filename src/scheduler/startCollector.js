const getCpuMetrics = require('../collectors/cpu');
const getEventLoopMetrics = require('../collectors/event-loop');
const startGcObserver = require('../collectors/gc');
const getMemoryMetrics = require('../collectors/memory');
const getProcessMetrics = require('../collectors/process');

const metricsStore = require('../store/metricStore');

function collectMetrics() {
    metricsStore.cpu = getCpuMetrics();
    metricsStore.memory = getMemoryMetrics();
    metricsStore.process = getProcessMetrics();
    metricsStore.eventLoop = getEventLoopMetrics();
    metricsStore.gc = startGcObserver();
    metricsStore.timestamp = Date.now();
}

function startCollector(interval = 3000) {
    collectMetrics();
    setInterval(collectMetrics, interval);
}

module.exports = startCollector;