import { createApp } from './app.js';

const port = Number(process.env.PORT || 3001);
const server = createApp();

server.listen(port, () => {
  console.log(`CoachOps API listening on ${port}`);
});

for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
