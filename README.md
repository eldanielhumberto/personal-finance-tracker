# Personal Finance Tracker (PFT)

<p align="center">

<img src="./assets/landing-screenshot .png" alt="landing-screenshot" />

</p>

<p>PFT is an application that helps you manage your money more effectively, featuring a minimalist, easy-to-use interface.  
Organize your expenses and income to maintain good financial health.</p>

> **Note:** The current UI/UX design was created with the assistance of AI tools as an initial prototype and is subject to future refinements.

## Installation & Setup

1. **Clone the repository:**

   ```bash
   $ git clone [https://github.com/eldanielhumberto/personal-finance-tracker.git](https://github.com/eldanielhumberto/personal-finance-tracker.git)
   $ cd personal-finance-tracker
   ```

2. **Install dependencies:**

   ```bash
   $ pnpm install 

   # Note: you need to have Docker installed, as Supabase is used locally.
   ```

3. **Initialize the database:**

   ```bash
   $ pnpm db:start
   ```

4. **Configure environment variables:**

   ```env
   NEXT_PUBLIC_SUPABASE_URL=supabase_api_project_url
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=authentication_key_publishable
   ```

5. **Run in development mode:**

   ```bash
   pnpm dev
   ```

## Contributing

Contributions are welcome. Please follow these steps:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feat/new-feature`).
3. Commit your changes using clear, descriptive messages (`git commit -m "feat: add new feature"`).
4. Push to your branch (`git push origin feat/new-feature`).
5. Open a Pull Request describing the changes and why they are needed.
