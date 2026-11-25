import { NestFactory } from "@nestjs/core";
import { ConfigService } from "@nestjs/config";
import { AppModule } from "./app.module.js";

const app = await NestFactory.create(AppModule);

app.enableCors(); // same as app.use(cors()) in Express

const config = app.get(ConfigService);
const PORT = config.get<string>("PORT") ?? 5000;

await app.listen(PORT);

console.log(`Auth service is running on port ${PORT}`);
