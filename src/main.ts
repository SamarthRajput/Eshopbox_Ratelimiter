import { RateLimiter } from "./rateLimiter";

async function main(): Promise<void> {
    // Only allow N requests per second in this rate limiter
    // N is the allowed requests per second
    let N = 5;
    const limiter = new RateLimiter(N);

    // totalRequests means how many requests we want to test.
    let totalRequests = 10;
    for (let i = 1; i <= totalRequests; i++) {
        const allowed = await limiter.allowRequest();
        console.log(`Request ${i}: ${allowed ? "Allowed" : "Blocked"}`);
    }
}

main().catch((error) => {
    console.error("Error:", error);
});