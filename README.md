# PolicyPilot: AI-Powered Public Policy Navigator

**PolicyPilot** is a Next.js application designed to demonstrate how multi-agent AI systems can enhance public good and administrative transparency. It provides a suite of tools for citizens to navigate complex government policies, determine benefit eligibility, and access public resources more effectively.

This project is built with a modern tech stack and serves as a powerful starter for building sophisticated, AI-driven web applications.

## ✨ Features

- **Personalized Policy Recommendations:** A chat-based interface where users can describe their situation and receive tailored recommendations for relevant government policies.
- **Benefit Eligibility Checker:** A form-based tool that allows users to determine their eligibility for various government benefits based on their personal circumstances.
- **Policy Document Summarizer:** An AI-powered tool to simplify complex and lengthy government policy documents into easy-to-understand summaries.
- **Unclaimed Funds Finder:** A secure form to help citizens search for unclaimed funds, such as insurance payouts or old bank accounts, for themselves or deceased relatives.
- **Modern, Responsive Dashboard:** An overview of key socio-economic indicators and application statistics.
- **Scalable Architecture:** Built with Next.js App Router, Server Components, and Genkit for robust and performant AI integrations.
- **Themed and Customizable UI:** Styled with Tailwind CSS and ShadCN UI components, with a clear and modern design system.

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **AI Integration:** [Genkit](https://firebase.google.com/docs/genkit)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Forms:** [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)

## 🚀 Getting Started

This project is optimized for development within Firebase Studio, which handles the setup and dependency installation automatically.

### Running the Development Server

To start the development server, run the following command:

```bash
npm run dev
```

This will start the Next.js application in development mode with Turbopack. Open [http://localhost:9002](http://localhost:9002) to view it in your browser.

## 📂 Folder Structure

The project follows a standard Next.js App Router structure:

```
src
├── ai/
│   ├── flows/        # Genkit AI flows for different features
│   └── genkit.ts     # Genkit plugin configuration
├── app/
│   ├── (app)/        # Main application routes with layout
│   └── layout.tsx    # Root layout
├── components/
│   ├── ui/           # ShadCN UI components
│   └── ...           # Shared application components
├── hooks/
│   └── ...           # Custom React hooks
└── lib/
    └── ...           # Utility functions and shared libraries
```

## 📜 Available Scripts

In the project directory, you can run:

- `npm run dev`: Starts the application in development mode.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts a production server.
- `npm run lint`: Lints the project files using Next.js' built-in ESLint configuration.
- `npm run typecheck`: Runs TypeScript to check for type errors.
