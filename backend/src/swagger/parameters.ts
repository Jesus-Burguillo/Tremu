export const swaggerParameters = {
  BoardId: {
    in: "path",
    name: "id",
    required: true,
    description: "Board ID",
    schema: {
      type: "integer",
      example: 1
    }
  },

  ColumnId: {
    in: "path",
    name: "id",
    required: true,
    description: "Column ID",
    schema: {
      type: "integer",
      example: 1
    }
  },

  TaskId: {
    in: "path",
    name: "id",
    required: true,
    description: "Task ID",
    schema: {
      type: "integer",
      example: 1
    }
  }
};