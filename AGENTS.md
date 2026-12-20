# Architecture decisions
- Keep TanStack Start and its file router; this project cannot host ASP.NET, PHP, SQL Server, or MySQL runtimes.
- Use Lovable Cloud Auth, PostgreSQL, and Storage for persistent shop data and accounts so customer information is not stored only in browsers.
- Keep administrator roles in protected user_roles, and enforce access with database policies, never editable profile metadata.
- Public inventory reads use server functions and Query loaders; signed-in writes use the generated client with row-level security and database validation.
