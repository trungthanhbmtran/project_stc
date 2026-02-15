#!/bin/bash

# Check if database needs to be created
if [[ ! "$(docker ps -q -f name=database)" ]]; then
  echo "Database not found, creating..."
  npx sequelize-cli db:create
fi

# Migrate database schema (optional)
npx sequelize-cli db:migrate

# Seed data if SEED_DATA is set to true
if [[ "$SEED_DATA" == "true" ]]; then
  echo "Seeding data..."
  npx sequelize-cli db:seed:all
fi

# Start your application
exec "$@"
