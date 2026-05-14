const { PerformanceObserver, constants } = require('perf_hooks');
const metricsStore = require('../store/metricStore');

const gcTypes = {
    [constants.NODE_PERFORMANCE_GC_MAJOR]: 'major',
    [constants.NODE_PERFORMANCE_GC_MINOR]: 'minor',
    [constants.NODE_PERFORMANCE_GC_INCREMENTAL]: 'incremental',
    [constants.NODE_PERFORMANCE_GC_WEAKCB]: 'weakcb'
};

let observer;

function startGcObserver() {
    if (observer) {
        return;
    }

    observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();

        entries.forEach((entry) => {
            if(!metricsStore.gc){
                metricsStore.gc = [];
            }
            
            metricsStore.gc.push({
                duration: entry.duration,
                kind: entry.kind,
                type: gcTypes[entry.kind],
                timestamp: Date.now()
            });

            // Keep only last 100 events
            if (metricsStore.gc.length > 100) {
                metricsStore.gc.shift();
            }
        });
    });

    observer.observe({
        entryTypes: ['gc']
    });
}

module.exports = startGcObserver;