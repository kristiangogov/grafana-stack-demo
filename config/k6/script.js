import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 5  },
    { duration: '3m',  target: 5  },
    { duration: '30s', target: 15 },
    { duration: '1m',  target: 15 },
    { duration: '30s', target: 0  },
  ],
  ext: {
    loadimpact: {
      name: 'grafana-demo',
    },
  },
};

const ENDPOINTS = [
  'http://grafana:3000/api/health',
  'http://grafana:3000/api/datasources',
  'http://mimir:9009/ready',
  'http://loki:3100/ready',
  'http://tempo:3200/ready',
];

export default function () {
  const url = ENDPOINTS[Math.floor(Math.random() * ENDPOINTS.length)];

  const res = http.get(url, {
    tags: { endpoint: url },
  });

  check(res, {
    'status 2xx': (r) => r.status >= 200 && r.status < 300,
    'response time < 1000ms': (r) => r.timings.duration < 1000,
  });

  sleep(Math.random() * 2 + 0.5);
}