# Vulnerable Node.js Project for Snyk Testing

This is a simple, single-file Node.js project designed to demonstrate security vulnerabilities in third-party dependencies. It is intended for testing Snyk scanning capabilities.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the application:
   ```bash
   npm start
   ```

## Testing with Snyk

To scan this project using Snyk:

1. Install Snyk CLI globally:
   ```bash
   npm install -g snyk
   ```

2. Authenticate with Snyk:
   ```bash
   snyk auth
   ```

3. Run a test:
   ```bash
   snyk test
   ```
