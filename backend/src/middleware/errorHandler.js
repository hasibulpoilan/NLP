export const notFoundHandler = (_req, res) => {
  res.status(404).json({ error: "Route not found." });
};

export const errorHandler = (error, _req, res, _next) => {
  res.status(500).json({
    error: "Internal server error.",
    message: error.message
  });
};
