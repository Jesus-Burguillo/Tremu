export const swaggerSchemas = {
  /* ---------- COMMON ---------- */

  ErrorResponse: {
    type: "object",
    properties: {
      message: {
        type: "string",
        example: "Something went wrong"
      },
      error: {
        type: "string",
        example: "Unknown error"
      }
    }
  },

  MessageResponse: {
    type: "object",
    properties: {
      message: {
        type: "string",
        example: "Operation completed successfully"
      }
    }
  },

  /* ---------- USER ---------- */

  User: {
    type: "object",
    properties: {
      id: {
        type: "integer",
        example: 1
      },
      email: {
        type: "string",
        format: "email",
        example: "john@example.com"
      },
      name: {
        type: "string",
        example: "John Doe"
      }
    }
  },

  /* ---------- AUTH ---------- */

  RegisterRequest: {
    type: "object",
    required: ["email", "password", "name"],
    properties: {
      email: {
        type: "string",
        format: "email",
        example: "john@example.com"
      },
      password: {
        type: "string",
        minLength: 8,
        example: "password123"
      },
      name: {
        type: "string",
        minLength: 2,
        example: "John Doe"
      }
    }
  },

  LoginRequest: {
    type: "object",
    required: ["email", "password"],
    properties: {
      email: {
        type: "string",
        format: "email",
        example: "john@example.com"
      },
      password: {
        type: "string",
        minLength: 8,
        example: "password123"
      }
    }
  },

  RegisterResponse: {
    type: "object",
    properties: {
      message: {
        type: "string",
        example: "User created successfully"
      },
      user: {
        $ref: "#/components/schemas/User"
      }
    }
  },

  LoginResponse: {
    type: "object",
    properties: {
      message: {
        type: "string",
        example: "Login successful"
      },
      user: {
        $ref: "#/components/schemas/User"
      },
      token: {
        type: "string",
        example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
      }
    }
  },

  /* ---------- BOARD ---------- */

  Board: {
    type: "object",
    properties: {
      id: {
        type: "integer",
        example: 1
      },
      title: {
        type: "string",
        example: "Personal Project"
      },
      createdAt: {
        type: "string",
        format: "date-time"
      }
    }
  },

  BoardMember: {
    type: "object",
    properties: {
      id: {
        type: "integer",
        example: 1
      },
      name: {
        type: "string",
        example: "John Doe"
      },
      role: {
        type: "string",
        example: "owner"
      }
    }
  },

  BoardDetails: {
    allOf: [
      {
        $ref: "#/components/schemas/Board"
      },
      {
        type: "object",
        properties: {
          owner: {
            type: "boolean",
            example: true
          },
          role: {
            type: "string",
            example: "owner"
          },
          members: {
            type: "array",
            items: {
              $ref: "#/components/schemas/BoardMember"
            }
          }
        }
      }
    ]
  },

  CreateBoardRequest: {
    type: "object",
    required: ["title"],
    properties: {
      title: {
        type: "string",
        minLength: 2,
        example: "Personal Project"
      }
    }
  },

  InviteUserRequest: {
    type: "object",
    required: ["email"],
    properties: {
      email: {
        type: "string",
        format: "email",
        example: "user@example.com"
      }
    }
  },

  /* ---------- COLUMN ---------- */

  Column: {
    type: "object",
    properties: {
      id: {
        type: "integer",
        example: 1
      },
      title: {
        type: "string",
        example: "To Do"
      },
      order: {
        type: "integer",
        example: 0
      },
      boardId: {
        type: "integer",
        example: 1
      }
    }
  },

  CreateColumnRequest: {
    type: "object",
    required: ["title"],
    properties: {
      title: {
        type: "string",
        minLength: 2,
        example: "Done"
      }
    }
  },

  UpdateColumnRequest: {
    type: "object",
    required: ["title"],
    properties: {
      title: {
        type: "string",
        minLength: 2,
        example: "In Progress"
      }
    }
  },

  ReorderColumnRequest: {
    type: "object",
    required: ["newOrder"],
    properties: {
      newOrder: {
        type: "integer",
        example: 2
      }
    }
  },

  /* ---------- TASK ---------- */

  Task: {
    type: "object",
    properties: {
      id: {
        type: "integer",
        example: 1
      },
      title: {
        type: "string",
        example: "Implement login"
      },
      description: {
        type: "string",
        nullable: true,
        example: "Create JWT authentication"
      },
      order: {
        type: "integer",
        example: 0
      },
      columnId: {
        type: "integer",
        example: 3
      },
      assignedTo: {
        nullable: true,
        allOf: [
          {
            $ref: "#/components/schemas/User"
          }
        ]
      }
    }
  },

  CreateTaskRequest: {
    type: "object",
    required: ["title"],
    properties: {
      title: {
        type: "string",
        minLength: 2,
        example: "Implement authentication"
      },
      description: {
        type: "string",
        nullable: true,
        example: "Use JWT for login"
      }
    }
  },

  UpdateTaskRequest: {
    type: "object",
    properties: {
      title: {
        type: "string",
        minLength: 2,
        example: "Improve authentication"
      },
      description: {
        type: "string",
        nullable: true,
        example: "Support refresh tokens"
      }
    }
  },

  AssignTaskRequest: {
    type: "object",
    required: ["userId"],
    properties: {
      userId: {
        type: "integer",
        example: 5
      }
    }
  },

  MoveTaskRequest: {
    type: "object",
    required: ["newColumnId", "newOrder"],
    properties: {
      newColumnId: {
        type: "integer",
        example: 2
      },
      newOrder: {
        type: "integer",
        example: 1
      }
    }
  },

  TaskResponse: {
    type: "object",
    properties: {
      message: {
        type: "string",
        example: "Task created successfully"
      },
      data: {
        $ref: "#/components/schemas/Task"
      }
    }
  },

  TasksResponse: {
    type: "object",
    properties: {
      message: {
        type: "string",
        example: "Tasks retrieved successfully"
      },
      data: {
        type: "array",
        items: {
          $ref: "#/components/schemas/Task"
        }
      }
    }
  }
};