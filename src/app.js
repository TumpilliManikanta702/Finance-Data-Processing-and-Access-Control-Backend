const express = require('express');
const helmet = require('helmet');
const xss = require('xss-clean');
const mongoSanitize = require('express-mongo-sanitize');
const cors = require('cors');
const httpStatus = require('http-status');
const YAML = require('yamljs');
const swaggerUi = require('swagger-ui-express');
const path = require('path');

const config = require('./config/config');
const morgan = require('./config/morgan');
const { authLimiter, apiLimiter } = require('./middleware/rateLimiter');
const routes = require('./routes/v1');
const { errorConverter, errorHandler } = require('./middleware/error');
const ApiError = require('./utils/ApiError');

const app = express();

if (config.env !== 'test') {
  app.use(morgan.successHandler);
  app.use(morgan.errorHandler);
}

// set security HTTP headers
app.use(helmet());

// parse json request body
app.use(express.json());

// parse urlencoded request body
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => { 
  res.status(200).json({ 
    message: "Finance Backend API is running 🚀" 
  }); 
});

// sanitize request data
// app.use(xss()); // Commented out due to Express 5 compatibility issue
// app.use(mongoSanitize()); // Commented out due to Express 5 compatibility issue

// enable cors
app.use(cors());

// limit repeated failed requests to auth endpoints
if (config.env === 'production') {
  app.use('/v1/auth', authLimiter);
  app.use('/v1', apiLimiter);
}

// swagger ui
const swaggerDocument = YAML.load(path.join(__dirname, 'docs', 'swagger.yml'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// v1 api routes
app.use('/v1', routes);

// send back a 404 error for any unknown api request
app.use((req, res, next) => {
  next(new ApiError(404, 'Not found'));
});

// convert error to ApiError, if needed
app.use(errorConverter);

// handle error
app.use(errorHandler);

module.exports = app;
