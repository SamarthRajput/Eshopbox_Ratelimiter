import { RateLimiter } from "./rateLimiter";

async function runTest(): Promise<void> {
    let N = 5; 
    const limiter = new RateLimiter(N);

    let allowedCount = 0;
    let blockedCount = 0;
    let totalRequests = 10;
    for (let i = 1; i <= totalRequests; i++) {
        const allowed = await limiter.allowRequest();

            // If allowed is true, then increase the allowedCount counter by 1
        if (allowed) {
            allowedCount++;
            // If allowed is false, then increase the blockedCount counter by 1
        } else {
            blockedCount++;
        }
    }

    console.log("Allowed:", allowedCount);
    console.log("Blocked:", blockedCount);

    if (allowedCount > N) {
        throw new Error("Test failed: allowed more than limit");
    }
    console.log("Test passed");
}

runTest().catch((error) => {
    console.error("Error:", error);
});