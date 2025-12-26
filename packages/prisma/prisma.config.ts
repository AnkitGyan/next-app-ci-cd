import 'dotenv/config'
import dotenv from "dotenv";
import { defineConfig, env } from 'prisma/config';
import path from "path";
import { fileURLToPath } from "url";

// Resolve root directory correctly
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load ROOT .env explicitly
dotenv.config({
  path: path.resolve(__dirname, "../../.env"),
});

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: process.env.DATABASE_URL,
  },
});