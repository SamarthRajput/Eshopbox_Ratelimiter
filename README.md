# Eshopbox Backend Test - Rate Limiter

This project implements a simple thread-safe rate limiter in TypeScript.

## Problem Statement

The goal is to allow at most `N` requests per second, even when multiple callers try to access the limiter at the same time.

The method to implement is:

```ts
allowRequest(): boolean
```

It should return:

- `true` if the request can be allowed
- `false` if the request would exceed the limit for the current second

## Project Structure

- `src/rateLimiter.ts` - rate limiter implementation
- `src/main.ts` - sample program to run the limiter
- `src/test.ts` - simple test case
- `package.json` - project configuration
- `tsconfig.json` - TypeScript compiler settings

## Setup

Install dependencies:

```bash
npm install
```

Build the project:

```bash
npm run build
```

Run the sample program:

```bash
npm start
```

Run the test:

```bash
npm test
```

## How It Works

The rate limiter stores:

- the current second
- the number of requests allowed in that second
- a mutex to protect shared state

Whenever `allowRequest()` is called:

1. It checks the current second.
2. If a new second has started, it resets the counter.
3. If the number of requests is still below the limit, it allows the request.
4. Otherwise, it blocks the request.

## Thread Safety

Multiple callers may try to update the counter at the same time.

To prevent race conditions, the critical section is protected using a custom mutex. This ensures that only one caller can read and update the shared values at a time.

Because of this, the limiter never allows more than `N` requests in a single second.

## Example

If the limit is `5` and 10 requests arrive in the same second:

- the first 5 requests return `true`
- the next 5 requests return `false`