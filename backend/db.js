const { Pool, types } = require('pg');
require('dotenv').config();

// Tell node-postgres to treat DATE types (OID 1082) as raw strings instead of converting to local standard JS Dates.
// This prevents timezone shift bugs where "2026-04-03" becomes "2026-04-02T18:30:00Z" when serialized to JSON
types.setTypeParser(1082, function(stringValue) {
  return stringValue;
});

const poolConfig = process.env.DATABASE_URL 
  ? { 
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false } // Required for external connections to Render DBs
    }
  : {
      user: process.env.DB_USER || 'postgres',
      host: process.env.DB_HOST || 'localhost',
      database: process.env.DB_NAME || 'postgres',
      password: process.env.DB_PASSWORD || 'password',
      port: process.env.DB_PORT || 5432,
    };

const pool = new Pool(poolConfig);

module.exports = pool;
