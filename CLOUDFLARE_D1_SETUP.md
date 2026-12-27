# Cloudflare D1 Database Setup Guide (Quantiqora)

`src/lib/serverDb.ts` is already wired to automatically use Cloudflare **D1** whenever a `DB` binding is present in `wrangler.jsonc` (and falls back cleanly to `data/db.json` + in-memory storage locally).

## Step 1: Create the D1 Database in Cloudflare Dashboard
1. Open **Cloudflare Dashboard** → **Storage & Databases** → **D1 SQL Database** → **Create**.
2. Name it **`quantiqora-db`** (Free tier includes 5M reads/day, 100K writes/day, 5 GB storage).
3. Copy the **Database ID** shown after creation.

## Step 2: Run the Initial SQL Migration
1. Open **`quantiqora-db`** → **Console** tab in Cloudflare Dashboard.
2. Paste and execute the contents of `migrations/0001_init.sql`.

## Step 3: Bind `DB` to Your Worker (`app`)
Either in **Cloudflare Dashboard -> Workers & Pages -> `app` -> Settings -> Bindings -> Add -> D1 Database** (Variable name: **`DB`**, Database: **`quantiqora-db`**), OR add to `wrangler.jsonc`:

```jsonc
"d1_databases": [
  {
    "binding": "DB",
    "database_name": "quantiqora-db",
    "database_id": "<YOUR_D1_DATABASE_ID>"
  }
]
```

Once bound, all **PrepWave Special items**, **Direct UPI orders**, **Contact inbox messages**, **Takedowns**, **Admin subject/resource edits**, and **Audit logs** persist permanently across Worker restarts.
