module.exports = {
  development: {
    username: "portfolio",
    password: "portfoliopw",
    database: "portfolio",
    host: "127.0.0.1",
    port: 5433,
    dialect: "postgres",
  },
  production: {
    username: process.env.POSTGRES_USERNAME,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DATABASE,
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    dialect: "postgres",
  },
};
