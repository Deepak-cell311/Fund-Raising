const express = require('express');
const cors = require('cors');

const app = express();
app.disable('x-powered-by');
// This demo has no database connection, payment processor, or donor records.
const configuredOrigins = (process.env.FRONTEND_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',').map(value => value.trim()).filter(Boolean);
const allowed = new Set(configuredOrigins);
app.use(cors({
  origin: (origin, callback) => callback(null, !origin || allowed.has(origin)),
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
}));
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  res.set('X-Content-Type-Options', 'nosniff');
  const origin = req.get('Origin');
  if (origin && !allowed.has(origin)) return res.status(403).json({error:'Origin not allowed'});
  next();
});
// Legacy routes used real donor fields and exposed payment history without authorization.
for (const route of ['/api/donations', '/api/payments']) {
  app.use(route, (_req, res) => res.status(410).json({error:'Retired: use the fictional demo endpoint. No real payments or donor data.'}));
}
app.use(express.json({ limit: '1kb' }));
const amounts = new Set([18000,9000,5000,7000,13000,14000]);
app.get('/', (_req, res) => res.json({message:'Fundraising simulation API',demoOnly:true}));
app.post('/api/demo-pledges', (req, res) => {
  const body = req.body;
  if (!req.is('application/json') || !body || typeof body !== 'object' || Array.isArray(body)
      || Object.keys(body).length !== 1 || !amounts.has(body.amount)) {
    return res.status(400).json({error:'Choose a preset fictional amount. Do not include personal data.'});
  }
  // Stateless response. Not a receipt, payment, persisted record, or donation.
  res.json({amount:body.amount,currency:'INR',status:'simulated',demoOnly:true});
});
app.use((_req, res) => res.status(404).json({error:'Not found'}));
app.use((err, _req, res, _next) => {
  res.status(err.type === 'entity.too.large' ? 413 : err.type === 'entity.parse.failed' ? 400 : 500)
    .json({error:'Request could not be processed'});
});
if (require.main === module) {
  app.listen(Number(process.env.PORT || 5000), process.env.HOST || '127.0.0.1');
}
module.exports = app;
