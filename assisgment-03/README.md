## University Students Dashboard

Start the app from this directory:

```bash
npm run dev
```

Open [http://localhost:3000/Students](http://localhost:3000/Students).

### Component boundaries

- `app/Students/page.tsx` is a **Server Component**. It loads the sample student roster on the server and composes the page.
- `component/student-overview.tsx` is a **Server Component**. It calculates and renders student summary cards without client-side state or event handlers.
- `component/dashboard-shell.tsx` is a **Client Component** because it hosts the interactive counter and accepts server-rendered page content through its `children` slot.
- `component/counter.tsx` is a **Client Component** because incrementing and decrementing its value requires React state and click handlers.
- `component/student-directory.tsx` is a **Client Component** because live filtering and removing rows use state.
- `component/search-input.tsx` and `component/delete-button.tsx` are **Client Components** because they handle input and click events.

The directory starts with sample data. Removing a student updates the current page only; it does not write to a database.

### Database credentials

`lib/db.ts` is marked with `server-only` and reads `MONGODB_URI` from the server environment. Keep the value in a local `.env.local` file or your deployment's server-side environment configuration. Never prefix it with `NEXT_PUBLIC_` or import the database helper from a Client Component. The sample dashboard does not connect to MongoDB.

Run `npm run lint` and `npm run build` to validate the project.
