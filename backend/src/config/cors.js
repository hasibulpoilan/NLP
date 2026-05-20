import cors from "cors";

const corsOptions = cors({
  origin: process.env.CORS_ORIGIN || "http://localhost:3000",
  methods: ["GET", "POST"],
  credentials: true
});

export default corsOptions;
