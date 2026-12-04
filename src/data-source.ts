import 'dotenv/config';
import { DataSource } from 'typeorm';
import { opcionesBD } from './config/database.js';

// PASO 57: la CLI de TypeORM necesita un DataSource
export default new DataSource(opcionesBD());
