const jsonServer = require('json-server');
const cors = require('cors');
const path = require('path');

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();

// Get port from environment variable (for Render) or use 3001 for local development
const PORT = process.env.PORT || 3001;

// Enable CORS for all origins (you can restrict this in production)
server.use(cors({
  origin: '*', // In production, replace with your frontend URL
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Use default middlewares (logger, static, cors and no-cache)
server.use(middlewares);

// Use JSON body parser
server.use(jsonServer.bodyParser);

// Add custom routes before JSON Server router if needed
server.use((req, res, next) => {
  // Add any custom middleware here
  // For example, you can log requests
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Use the router
server.use(router);

// Start server
server.listen(PORT, () => {
  console.log(`🚀 JSON Server is running on port ${PORT}`);
  console.log(`📡 API Endpoint: http://localhost:${PORT}/contacts`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});
