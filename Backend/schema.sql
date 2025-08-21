CREATE TABLE IF NOT EXISTS recipes (
id SERIAL PRIMARY KEY,
cuisine VARCHAR(255),
title VARCHAR(255),
rating FLOAT,
prep_time INT,
cook_time INT,
total_time INT,
description TEXT,
nutrients JSONB,
serves VARCHAR(50)
);
CREATE INDEX IF NOT EXISTS idx_recipes_rating ON recipes (rating DESC);
CREATE INDEX IF NOT EXISTS idx_recipes_title ON recipes (title);
CREATE INDEX IF NOT EXISTS idx_recipes_cuisine ON recipes (cuisine);
CREATE INDEX IF NOT EXISTS idx_recipes_total_time ON recipes (total_time);