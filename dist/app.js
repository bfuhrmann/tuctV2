"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
require("dotenv/config");
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const swagger_1 = require("./config/swagger");
const middlewares_1 = require("./middlewares");
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const gira_routes_1 = __importDefault(require("./routes/gira.routes"));
const poll_routes_1 = __importDefault(require("./routes/poll.routes"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
//Segurança
app.use(middlewares_1.helmetMiddleware);
app.use(middlewares_1.corsMiddleware);
app.use(middlewares_1.customSecurityHeaders);
//BODY
app.use(express_1.default.json());
if (process.env.NODE_ENV === "development") {
    app.use("/api/v1/docs", swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_1.swaggerSpec));
}
// Rota de teste
app.get('/api/health', (req, res) => {
    res.json({ status: '200', message: 'Serviço está funcionando.' });
});
app.use("/auth", auth_routes_1.default);
app.use("/giras", gira_routes_1.default);
app.use("/polls", poll_routes_1.default);
// 👇 404
app.use(middlewares_1.notFoundMiddleware);
// 👇 erro global
app.use(middlewares_1.errorMiddleware);
exports.default = app;
