const http = require('http');

// Test health endpoint
const healthOptions = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/health',
  method: 'GET',
};

console.log('Testing health endpoint...');
const healthReq = http.request(healthOptions, (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    console.log('Health endpoint response:', data);
  });
});

healthReq.on('error', (e) => {
  console.error('Health endpoint error:', e.message);
});

healthReq.end();

// Test products endpoint
const productsOptions = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/products',
  method: 'GET',
};

console.log('Testing products endpoint...');
const productsReq = http.request(productsOptions, (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    console.log('Products endpoint response:', data);
  });
});

productsReq.on('error', (e) => {
  console.error('Products endpoint error:', e.message);
});

productsReq.end();
