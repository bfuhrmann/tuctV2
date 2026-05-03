import helmet from "helmet";

export const helmetMiddleware = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],

      scriptSrc: [
        "'self'",
        "'unsafe-inline'", // necessário em muitos frontends
        "https://cdn.jsdelivr.net"
      ],

      styleSrc: [
        "'self'",
        "'unsafe-inline'",
        "https://cdn.jsdelivr.net"
      ],

      imgSrc: [
        "'self'",
        "data:",
        "https:"
      ],

      connectSrc: [
        "'self'",
        "http://localhost:3000"
      ],
    },
  },
});