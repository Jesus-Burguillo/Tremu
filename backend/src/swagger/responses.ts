export const swaggerResponses = {
  BadRequest: {
    description: "Bad Request",
    content: {
      "application/json": {
        schema: {
          $ref: "#/components/schemas/ErrorResponse"
        }
      }
    }
  },

  Unauthorized: {
    description: "Authentication required or invalid credentials",
    content: {
      "application/json": {
        schema: {
          $ref: "#/components/schemas/ErrorResponse"
        }
      }
    }
  },

  Forbidden: {
    description: "Insufficient permissions",
    content: {
      "application/json": {
        schema: {
          $ref: "#/components/schemas/ErrorResponse"
        }
      }
    }
  },

  NotFound: {
    description: "Resource not found",
    content: {
      "application/json": {
        schema: {
          $ref: "#/components/schemas/ErrorResponse"
        }
      }
    }
  },

  Conflict: {
    description: "Conflict",
    content: {
      "application/json": {
        schema: {
          $ref: "#/components/schemas/ErrorResponse"
        }
      }
    }
  },

  InternalServerError: {
    description: "Internal Server Error",
    content: {
      "application/json": {
        schema: {
          $ref: "#/components/schemas/ErrorResponse"
        }
      }
    }
  }
};