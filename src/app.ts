import express from 'express';
import "dotenv/config";
import swaggerUi from "swagger-ui-express";
import compression from "compression";
import { swaggerSpec } from "./config/swagger";
import { corsMiddleware, customSecurityHeaders,helmetMiddleware,errorMiddleware,notFoundMiddleware,concurrencyMiddleware, rateLimitMiddleware } from './middlewares';
import authRoutes from "./routes/auth.routes";
import giraRoutes from "./routes/gira.routes";
import pollRoutes from "./routes/poll.routes";



const app = express();


//Segurança
app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use(customSecurityHeaders);

// Controle de carga
app.use(concurrencyMiddleware);
app.use(rateLimitMiddleware);

// Performance
app.use(compression({ threshold: 1024 }));


//BODY
app.use(express.json());

// Swagger (somente dev)
if (process.env.NODE_ENV === "development") {
  app.use("/api/v1/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

// Health check
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Serviço está funcionando.',
  });
});

// Rotas
app.use("/auth", authRoutes);
app.use("/giras",giraRoutes);
app.use("/polls", pollRoutes);

// 👇 404
app.use(notFoundMiddleware);

// 👇 erro global
app.use(errorMiddleware);

export default app;