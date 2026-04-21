const swaggerJsdoc = require("swagger-jsdoc");

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Task Manager Auth API",
      version: "1.0.0",
      description: "MERN backend internship assignment API with JWT authentication and role-based access"
    },
    servers: [
      {
        url: "http://localhost:5000/api/v1",
        description: "Local API server"
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      }
    }
  },
  apis: ["./routes/*.js", "./models/*.js"]
};

module.exports = swaggerJsdoc(swaggerOptions);
