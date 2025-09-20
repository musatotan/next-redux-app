# Next Redux App

Create a new Next.js application with Redux Toolkit, TypeScript, and domain-driven architecture.

## Usage

You can create a new project using npx:

```bash
npx next-redux-app my-app
```

Or you can specify a project name as an argument:

```bash
npx next-redux-app
```

## What it does

This CLI tool will:

1. **Ask you for project details:**

   - Project name
   - Project description
   - Author name
   - Author email
   - GitHub username

2. **Clone the Next.js Redux template** from [musatotan/next-redux-template](https://github.com/musatotan/next-redux-template)

3. **Customize the project** with your information:

   - Update package.json with your details
   - Update README.md with your project information
   - Set up proper git repository URLs

4. **Initialize a fresh git repository**

5. **Optionally install dependencies**

## Features

The generated project includes:

- **Next.js 15** with App Router
- **Redux Toolkit** with TypeScript support
- **Domain-driven architecture** with dynamic reducer registration
- **Hot reducer replacement** for development
- **Tailwind CSS 4** for styling
- **ESLint** configuration
- **TypeScript** ready
- **Client-side state management** with typed hooks

## Requirements

- Node.js 18 or later
- npm or yarn

## Template Source

This tool uses the excellent Next.js Redux template created by [musatotan](https://github.com/musatotan/next-redux-template).

## License

MIT License
