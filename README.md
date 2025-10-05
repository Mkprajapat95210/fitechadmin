# LoanApp Admin Panel

This is the standalone admin panel for the LoanApp application. It is built with React, TypeScript, and Vite, and styled with Tailwind CSS.

## Overview

This admin panel provides functionalities to manage:
- Loan applications (approve/reject)
- Active loans and their repayment status
- Users and their loan history
- Loan categories and products offered in the main app
- Promotional banners

## Getting Started

### Prerequisites

- Node.js and npm (or yarn/pnpm)

### Installation

1.  Navigate to the `admin` directory:
    ```sh
    cd admin
    ```

2.  Install dependencies:
    ```sh
    npm install
    ```

### Running the Development Server

To start the local development server, run:
```sh
npm run dev
```
The admin panel will be available at a local URL provided by Vite (e.g., `http://localhost:5173`).

### Building for Production

To create a production-ready build, run:
```sh
npm run build
```
The output files will be generated in the `admin/dist` directory.
