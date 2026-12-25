const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Fitness Payment API",
      version: "1.0.0",
      description: "Stripe Fitness Membership System API"
    },
    servers: [
      {
        url: "http://localhost:3000"
      }
    ],
    paths: {
      "/api/checkout": {
        post: {
          summary: "Create a Stripe checkout session",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    type: {
                      type: "string",
                      enum: ["payment", "subscription"]
                    }
                  },
                  required: ["type"]
                },
                example: {
                  type: "payment"
                }
              }
            }
          },
          responses: {
            200: {
              description: "Checkout session created successfully"
            },
            500: {
              description: "Server error"
            }
          }
        }
      },
      "/api/session/{id}": {
        get: {
          summary: "Get checkout session details",
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: {
                type: "string"
              }
            }
          ],
          responses: {
            200: {
              description: "Session details retrieved"
            },
            500: {
              description: "Server error"
            }
          }
        }
      },
      "/webhook": {
        post: {
          summary: "Receive Stripe webhook events",
          responses: {
            200: {
              description: "Event received successfully"
            },
            400: {
              description: "Webhook signature error"
            }
          }
        }
      }
    }
  },
  apis: []
};

module.exports = swaggerJsdoc(options);