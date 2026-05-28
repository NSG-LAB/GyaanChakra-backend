const env = require("./src/config/env");

module.exports = {
  development: {
    client: "mysql2",
    connection: {
      host: env.DB_HOST || "127.0.0.1",
      user: env.DB_USER || "root",
      password: env.DB_PASSWORD || "",
      database: env.DB_NAME || "gyaanchakra"
    },
    migrations: {
      directory: __dirname + "/migrations"
    }
  },
  test: {
    client: "mysql2",
    connection: {
      host: process.env.TEST_DB_HOST || "127.0.0.1",
      user: process.env.TEST_DB_USER || "root",
      password: process.env.TEST_DB_PASSWORD || "",
      database: process.env.TEST_DB_NAME || "gyaanchakra_test"
    },
    migrations: {
      directory: __dirname + "/migrations"
    }
  }
};
