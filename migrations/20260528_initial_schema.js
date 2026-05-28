/**
 * Initial schema migration for GyaanChakra
 */
exports.up = async function (knex) {
  await knex.schema.createTable("users", (table) => {
    table.increments("id");
    table.string("name", 100).notNullable();
    table.string("email", 120).notNullable().unique();
    table.string("password_hash", 255).notNullable();
    table.string("role", 32).defaultTo("student");
    table.timestamp("created_at").defaultTo(knex.fn.now());
  });

  await knex.schema.createTable("categories", (table) => {
    table.increments("id");
    table.string("name", 80).notNullable().unique();
    table.text("description");
  });

  await knex.schema.createTable("quizzes", (table) => {
    table.increments("id");
    table.string("title", 150).notNullable();
    table.text("description");
    table.integer("category_id").unsigned().references("id").inTable("categories").onDelete("SET NULL");
    table.string("difficulty", 30);
    table.integer("created_by").unsigned().references("id").inTable("users").onDelete("SET NULL");
    table.timestamp("created_at").defaultTo(knex.fn.now());
  });

  await knex.schema.createTable("questions", (table) => {
    table.increments("id");
    table.integer("quiz_id").unsigned().notNullable().references("id").inTable("quizzes").onDelete("CASCADE");
    table.text("prompt").notNullable();
    table.json("options").notNullable();
    table.string("correct_option", 80).notNullable();
    table.text("explanation");
  });

  await knex.schema.createTable("quiz_results", (table) => {
    table.increments("id");
    table.integer("user_id").unsigned().notNullable().references("id").inTable("users").onDelete("CASCADE");
    table.integer("quiz_id").unsigned().notNullable().references("id").inTable("quizzes").onDelete("CASCADE");
    table.integer("score").notNullable();
    table.integer("time_taken");
    table.timestamp("created_at").defaultTo(knex.fn.now());
  });

  await knex.schema.createTable("achievements", (table) => {
    table.increments("id");
    table.string("title", 120).notNullable();
    table.text("description");
    table.integer("xp_reward").defaultTo(0);
  });

  await knex.schema.createTable("leaderboard", (table) => {
    table.increments("id");
    table.integer("user_id").unsigned().notNullable().references("id").inTable("users").onDelete("CASCADE");
    table.integer("rank_position").notNullable();
    table.integer("xp_total").notNullable();
    table.timestamp("updated_at").defaultTo(knex.fn.now());
  });

  await knex.schema.createTable("coding_challenges", (table) => {
    table.increments("id");
    table.string("title", 150).notNullable();
    table.text("description");
    table.string("difficulty", 30);
    table.string("language", 30);
    table.text("starter_code");
    table.text("solution_code");
    table.timestamp("created_at").defaultTo(knex.fn.now());
  });

  await knex.schema.createTable("multiplayer_rooms", (table) => {
    table.increments("id");
    table.string("room_code", 20).notNullable().unique();
    table.string("mode", 40).notNullable();
    table.string("status", 30).defaultTo("open");
    table.integer("created_by").unsigned().references("id").inTable("users").onDelete("SET NULL");
    table.timestamp("created_at").defaultTo(knex.fn.now());
  });

  await knex.schema.createTable("notifications", (table) => {
    table.increments("id");
    table.integer("user_id").unsigned().notNullable().references("id").inTable("users").onDelete("CASCADE");
    table.text("message").notNullable();
    table.boolean("is_read").defaultTo(false);
    table.timestamp("created_at").defaultTo(knex.fn.now());
  });

  await knex.schema.createTable("progress_tracking", (table) => {
    table.increments("id");
    table.integer("user_id").unsigned().notNullable().references("id").inTable("users").onDelete("CASCADE");
    table.string("module", 80).notNullable();
    table.integer("progress_percent").defaultTo(0);
    table.timestamp("last_activity").defaultTo(knex.fn.now());
  });

  await knex.schema.createTable("ai_generated_content", (table) => {
    table.increments("id");
    table.string("title", 160).notNullable();
    table.text("content").notNullable();
    table.string("module", 80);
    table.integer("created_by").unsigned().references("id").inTable("users").onDelete("SET NULL");
    table.timestamp("created_at").defaultTo(knex.fn.now());
  });

  await knex.schema.createTable("refresh_tokens", (table) => {
    table.increments("id");
    table.integer("user_id").unsigned().notNullable().references("id").inTable("users").onDelete("CASCADE");
    table.string("token", 512).notNullable().unique();
    table.boolean("revoked").defaultTo(false);
    table.dateTime("expires_at");
    table.timestamp("created_at").defaultTo(knex.fn.now());
  });
};

exports.down = async function (knex) {
  await knex.schema.dropTableIfExists("refresh_tokens");
  await knex.schema.dropTableIfExists("ai_generated_content");
  await knex.schema.dropTableIfExists("progress_tracking");
  await knex.schema.dropTableIfExists("notifications");
  await knex.schema.dropTableIfExists("multiplayer_rooms");
  await knex.schema.dropTableIfExists("coding_challenges");
  await knex.schema.dropTableIfExists("leaderboard");
  await knex.schema.dropTableIfExists("achievements");
  await knex.schema.dropTableIfExists("quiz_results");
  await knex.schema.dropTableIfExists("questions");
  await knex.schema.dropTableIfExists("quizzes");
  await knex.schema.dropTableIfExists("categories");
  await knex.schema.dropTableIfExists("users");
};
