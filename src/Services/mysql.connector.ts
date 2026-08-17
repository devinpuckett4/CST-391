import { createPool, Pool } from 'mysql2';

let pool: Pool | null = null;

// Creates the MySQL connection pool when the API starts.
export const initializeMySqlConnector = () => {
    const host = process.env.MY_SQL_DB_HOST || '127.0.0.1';
    const user = process.env.MY_SQL_DB_USER || 'root';
    const password = process.env.MY_SQL_DB_PASSWORD || 'root';
    const database = process.env.MY_SQL_DB_DATABASE || 'music';
    const connectionLimit =
        Number(process.env.MY_SQL_DB_CONNECTION_LIMIT) || 10;
    const port = Number(process.env.MY_SQL_DB_PORT) || 3306;

    pool = createPool({
        connectionLimit,
        host,
        user,
        password,
        database,
        port
    });

    // Tests the connection when the pool is created.
    pool.getConnection((error, connection) => {
        if (error) {
            console.error('MySQL failed to connect:', error.message);
            return;
        }

        console.log('MySQL connection made successfully.');
        connection.release();
    });
};

// Runs SQL queries for the DAO files.
export const execute = <T>(
    query: string,
    params: unknown[] = []
): Promise<T> => {
    return new Promise((resolve, reject) => {
        if (!pool) {
            reject(new Error('MySQL connection pool has not been initialized.'));
            return;
        }

        pool.query(query, params, (error, results) => {
            if (error) {
                reject(error);
                return;
            }

            resolve(results as T);
        });
    });
};