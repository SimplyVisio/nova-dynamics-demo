git clone <repo-url>
cd <repo>
npm install
docker compose up -d
npm run generate:types
npm test
npm run lint
npm run typecheck
