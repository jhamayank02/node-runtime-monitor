const { PerformanceObserver, performance, monitorEventLoopDelay } = require("perf_hooks");

const histogram = monitorEventLoopDelay({
    resolution: 20
});

histogram.enable();

function getEventLoopMetrics() {
    return {
        mean: histogram.mean / 1e6,
        max: histogram.max / 1e6,
        p95: histogram.percentile(95) / 1e6
    }
}

module.exports = getEventLoopMetrics;