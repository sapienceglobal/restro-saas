module.exports = {
  apps: [
    {
      name: "restro-saas-backend",
      cwd: "./backend",
      script: "server.new.js",
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      watch: false,
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "development",
        PORT: 5050,
      },
      env_production: {
        NODE_ENV: "production",
        PORT: 5050,
      },
    },
    {
      name: "restro-saas-web",
      cwd: "./web",
      script: "./node_modules/next/dist/bin/next",
      args: "start -p 3050",
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      watch: false,
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "development",
        PORT: 3050,
      },
      env_production: {
        NODE_ENV: "production",
        PORT: 3050,
      },
    },
  ],
};
