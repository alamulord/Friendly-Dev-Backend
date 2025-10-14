export default ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 'https://your-domain.com'),
  app: {
    keys: env.array('APP_KEYS'),
  },
});
