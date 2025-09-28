sleep 15
pnpx sequelize-cli --config config.js --env production db:migrate
pnpm start:prod
