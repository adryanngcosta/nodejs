const successEnvelope = (dataSchema: Record<string, unknown>) => ({
  type: "object",
  required: ["success", "data"],
  properties: {
    success: { type: "boolean", example: true },
    message: { type: "string" },
    data: dataSchema,
  },
});

export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Lab08 API",
    version: "1.0.0",
    description: "Documentação da API do projeto Lab08 (Juniando).",
  },
  servers: [{ url: "/", description: "Servidor atual" }],
  tags: [{ name: "Health", description: "Verificação de saúde da API" }],
  paths: {
    "/health": {
      get: {
        tags: ["Health"],
        summary: "Verifica se a API está no ar",
        responses: {
          "200": {
            description: "API operacional",
            content: {
              "application/json": {
                schema: successEnvelope({
                  type: "object",
                  properties: {
                    status: { type: "string", example: "ok" },
                    uptime: { type: "number", example: 12.34 },
                    timestamp: { type: "string", format: "date-time" },
                  },
                }),
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      ErrorResponse: {
        type: "object",
        required: ["success", "error"],
        properties: {
          success: { type: "boolean", example: false },
          error: {
            type: "object",
            required: ["code", "message"],
            properties: {
              code: { type: "string", example: "VALIDATION_ERROR" },
              message: { type: "string", example: "Dados inválidos" },
              details: {},
            },
          },
        },
      },
    },
  },
} as const;
