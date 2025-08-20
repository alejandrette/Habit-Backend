import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import habitRoutes from './routes/habit.routes';
import YAML from 'yamljs';
import swggerUi from 'swagger-ui-express';

dotenv.config();

const app = express();
const swaggerDocumentation = YAML.load('./swagger.yaml');

app.use(cors());
app.use(express.json());

app.use("/api/habits", habitRoutes)
app.use("/api-docs", swggerUi.serve, swggerUi.setup(swaggerDocumentation));

export default app;
