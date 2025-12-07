---
description: Add a new database table to the SQLite database
---

# Add Database Table

This workflow guides you through adding a new table to the SQLite database.

## Steps

1. **Update schema** in `src/database/index.ts` inside `initSchema()`:

```typescript
const initSchema = () => {
  db.exec(`
    -- Existing tables...
    
    CREATE TABLE IF NOT EXISTS new_table (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      -- add columns here
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );
    
    CREATE INDEX IF NOT EXISTS idx_new_table_user ON new_table(user_id);
  `);
};
```

2. **Add TypeScript types** in `src/types/index.ts`:

```typescript
export interface NewTable {
  id: number;
  userId: number;
  // other fields
  createdAt: string;
}
```

3. **Create database operations** in `src/database/index.ts`:

```typescript
export const newTableDb = {
  create(data: Omit<NewTable, 'id' | 'createdAt'>): NewTable {
    const stmt = db.prepare(`
      INSERT INTO new_table (user_id, ...)
      VALUES (?, ...)
    `);
    const info = stmt.run(data.userId, ...);
    return this.findById(info.lastInsertRowid as number)!;
  },

  findById(id: number): NewTable | undefined {
    return db.prepare('SELECT * FROM new_table WHERE id = ?').get(id) as NewTable | undefined;
  },

  findByUserId(userId: number): NewTable[] {
    return db.prepare('SELECT * FROM new_table WHERE user_id = ?').all(userId) as NewTable[];
  },
};
```

4. **Delete old database** to apply schema changes (development only):

```bash
rm -f /home/james/.gemini/antigravity/playground/emerald-filament/gym-planner-bot/data/gym_planner.db
```

// turbo 5. **Restart the bot** to recreate database with new schema:

```bash
cd /home/james/.gemini/antigravity/playground/emerald-filament/gym-planner-bot && npm run dev
```

## Best Practices

- Always use foreign keys for relationships
- Create indexes for frequently queried columns
- Use TEXT for dates (ISO 8601 format)
- Use INTEGER for booleans (0/1)
- Add `created_at` and `updated_at` columns
