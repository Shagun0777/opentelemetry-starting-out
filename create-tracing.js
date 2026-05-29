const { NodeSDK } = require('@opentelemetry/sdk-node');
const { getNodeAutoInstrumentations } = require('@opentelemetry/auto-instrumentations-node');
const { ZipkinExporter } = require('@opentelemetry/exporter-zipkin');
const { BatchSpanProcessor } = require('@opentelemetry/sdk-trace-base');
const { resourceFromAttributes } = require('@opentelemetry/resources');
const { ATTR_SERVICE_NAME } = require('@opentelemetry/semantic-conventions');

module.exports = function createTracing(serviceName) {
  const sdk = new NodeSDK({
    resource: resourceFromAttributes({
      [ATTR_SERVICE_NAME]: serviceName,
    }),
    spanProcessor: new BatchSpanProcessor(
      new ZipkinExporter({
        url: 'http://localhost:9411/api/v2/spans',
      })
    ),
    instrumentations: [getNodeAutoInstrumentations()],
  });

  sdk.start();

  console.log(`${serviceName} tracing initialized`);
};