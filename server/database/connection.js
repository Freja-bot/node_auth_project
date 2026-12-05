import 'dotenv/config';
import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync(`../${process.env.DATABASE_NAME || "example"}.db`);
export default db;