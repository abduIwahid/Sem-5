import pg from 'pg';
import 'dotenv/config';

const { Pool } = pg;

const pool = process.env.DATABASE_URL
  ? new Pool({ connectionString: process.env.DATABASE_URL })
  : new Pool({
      host: process.env.DB_HOST || process.env.PGHOST || 'localhost',
      port: process.env.DB_PORT || process.env.PGPORT || 5432,
      user: process.env.DB_USER || process.env.PGUSER || 'postgres',
      password: String(process.env.DB_PASSWORD || process.env.PGPASSWORD || ''),
      database: process.env.DB_NAME || process.env.PGDATABASE
    });

export default pool;
