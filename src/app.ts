import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';

import albumsRouter from './albums/albums.routes';
import artistsRouter from './artists/artists.routes';
import { logger } from './middleware/logger.middleware';
import { initializeMySqlConnector } from './Services/mysql.connector';

dotenv.config();

initializeMySqlConnector();

const app = express();

const port = Number(process.env.PORT) || 5000;

app.use(logger);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());

app.use('/', [albumsRouter, artistsRouter]);

app.listen(port, () => {
    console.log(`MusicAPI listening at http://localhost:${port}`);
});