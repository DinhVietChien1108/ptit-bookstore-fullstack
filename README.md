# PTIT Bookstore

A React storefront backed by Express and PostgreSQL. Two flows are useful for exploring the code. A reader can ask for programming books through a category matcher, then place an order that saves the order header and its line items in one transaction.

## Run locally

Use Node.js 22+, npm and PostgreSQL 16 with the command-line tools installed. Start with a fresh local database. Adjust the database user if your PostgreSQL installation uses a different role.

```sh
cd backend
npm ci
cp -n .env.example .env
createdb -h localhost -U postgres bookstore
psql -h localhost -U postgres -d bookstore -v ON_ERROR_STOP=1 -f schema.sql
psql -h localhost -U postgres -d bookstore -c \
  "INSERT INTO books (title, author, price, category) VALUES ('Clean Code', 'Robert C. Martin', 320000, 'Lap trinh');"
```

Set these values in `backend/.env` before starting the API. Keep credentials local.

| Setting | Local value |
| --- | --- |
| `PORT` | `5002` to match the [Vite proxy](frontend/vite.config.js) |
| `PGHOST`, `PGPORT` | `localhost`, `5432` |
| `PGUSER`, `PGPASSWORD` | Credentials for your local PostgreSQL role |
| `PGDATABASE` | `bookstore` |
| `JWT_SECRET` | A fresh random value for this instance |

Run `npm start` in `backend/`. In another terminal, start the UI from the repository root.

```sh
cd frontend
npm ci
npm run dev
```

Open the address printed by Vite, usually [localhost:5173](http://localhost:5173). Run `npm run build` in the same directory to check the production build.

## Inspect a recommendation

```sh
curl -fsS http://localhost:5002/api/books
curl -fsS http://localhost:5002/api/chat -H 'Content-Type: application/json' \
  -d '{"message":"code","bookList":[{"title":"Clean Code","category":"Lap trinh"}]}'
```

The reply should include **Clean Code**. The route checks the message for keywords, filters the supplied book list by category and logs the exchange in PostgreSQL. This example runs without a model or an API key. The matching rules can miss synonyms and depend on the spelling of category names.

## Trace an order

1. Register through `POST /api/register` with a name, email and password. Use the returned token as a Bearer token.
2. Send `items` and `total` to `POST /api/orders`. Each item carries a book ID, quantity and price.
3. Compare the returned `orderId` with the records from `GET /api/orders/my`. The [schema](backend/schema.sql) links each line to its parent order.

The current UI has an unfinished checkout route. Use the API for the full order flow. The sample insert above also avoids a module mismatch in [the seed script](backend/src/seed.js), which imports the JSON helper instead of the PostgreSQL pool. Treat this as a local demo and recalculate prices on the server before accepting real orders.
