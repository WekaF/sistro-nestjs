"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('app', () => ({
    nodeEnv: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT || '3001', 10),
    apiPrefix: process.env.API_PREFIX || 'api',
    corsOrigins: (process.env.CORS_ORIGINS || '*')
        .split(',')
        .map((o) => o.trim()),
}));
//# sourceMappingURL=app.config.js.map