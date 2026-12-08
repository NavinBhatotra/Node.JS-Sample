import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from "node:url";

const envSetup = () => {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const env = process.env.NODE_ENV || 'development';
    const envPath = path.resolve(__dirname, '..', 'env', `.env.${env}`);
    dotenv.config({ path: envPath });
    console.log(`Environment: ${env}`);
}

export { envSetup };