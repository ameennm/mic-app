# Supabase Setup Guide for "Mic"

This project uses Supabase as its backend (PostgreSQL database + Authentication).

Since you might be running this locally or in a cloud environment, follow these steps to set up the database.

## Option 1: Supabase Cloud (Easier)

1.  **Create a Project**: Go to [supabase.com](https://supabase.com) and create a new project.
2.  **SQL Editor**: Go to the **SQL Editor** in the dashboard.
3.  **Run Migration**: Open the file `supabase/migrations/001_initial_schema.sql` from this repository. Copy its content and paste it into the SQL Editor, then click **Run**.
4.  **Get Credentials**: Go to **Project Settings** -> **API**.
    *   Copy the `Project URL`.
    *   Copy the `anon` public key.
5.  **Environment Variables**: Create a `.env` file in the `mic` root directory (copy `.env.example` if it exists) and add:
    ```
    VITE_SUPABASE_URL=your_project_url
    VITE_SUPABASE_ANON_KEY=your_anon_key
    ```
6.  **Authentication**: Go to **Authentication** -> **Providers** and ensure "Email" is enabled. You may want to disable "Confirm email" for easier testing.

## Option 2: Supabase Local Development (Docker)

1.  **Install CLI**: Ensure you have the Supabase CLI installed.
2.  **Start Supabase**: Run `supabase start` in the root (where `supabase/` folder is).
3.  **Apply Migrations**: The CLI should automatically detect the migration in `supabase/migrations` if configured correctly, or you can run:
    ```bash
    supabase db reset
    ```
4.  **Credentials**: The CLI will output the API URL and Anon Key. Add them to your `.env`.

## Mock Mode (Default in Sandbox)

Currently, the application is configured to use **MSW (Mock Service Worker)** to mock Supabase calls for development in environments without a backend connection.

To switch to the **Real Supabase Backend**:
1.  Open `src/main.jsx`.
2.  Comment out or remove the block that starts the worker:
    ```javascript
    // if (import.meta.env.DEV) {
    //   const { worker } = await import('./mocks/browser')
    //   worker.start()
    // }
    ```
3.  Ensure your `.env` variables are set correctly.
