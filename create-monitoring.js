const { MeterProvider } = require('@opentelemetry/sdk-metrics');
const { PrometheusExporter } = require('@opentelemetry/exporter-prometheus');

module.exports = function createMonitoring(serviceName, metricsPort) {
  const prometheusExporter = new PrometheusExporter(
    {
      port: metricsPort,
    },
    () => {
      console.log(
        `${serviceName} metrics available at http://localhost:${metricsPort}/metrics`
      );
    }
  );

  const meterProvider = new MeterProvider({
    readers: [prometheusExporter],
  });

  const meter = meterProvider.getMeter(serviceName);

  const requestCounter = meter.createCounter('requests', {
    description: 'Count all incoming requests',
  });

  function countAllRequests(req, res, next) {
    requestCounter.add(1, {
      route: req.path,
      method: req.method,
    });

    next();
  }

  return {
    countAllRequests,
  };
};