import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import routes from './src/routes/index.js';
import { errorHandler } from './src/middlewares/errorHandler.js';

// Load env variables
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// API routes

app.use('/api', routes);


// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Global error handler (should be last)
app.use(errorHandler);

export default app;
