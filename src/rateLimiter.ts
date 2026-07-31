// A shared lock so only one request can update the limiter state at a time
class Mutex {
    private locked: boolean = false;
    private waiting: Array<() => void> = [];

    // Wait until the lock is free, then enter the critical section
    public lock(): Promise<void> {
        return new Promise((resolve: () => void) => {
            if (!this.locked) {
                this.locked = true;
                resolve();
            } else {
                this.waiting.push(resolve);
            }
        });
    }

    // Leave the critical section and wake up the next waiting request
    public unlock(): void {
        if (this.waiting.length > 0) {
            const next: (() => void) | undefined = this.waiting.shift();
            if (next) {
                next();
            }
        } 
        else {
            this.locked = false;
        }
    }
    }

    // This rate limiter allows at most N requests in one second
    export class RateLimiter {
        private readonly limit: number;
        private currentSecond: number;
        private requestCount: number;
        private readonly mutex: Mutex;

        // Save the request limit and prepare the counter for the current second
        constructor(limit: number) {
            if (!Number.isInteger(limit) || limit <= 0) {
                throw new Error("Limit must be a positive integer");
            }

            this.limit = limit;
            this.currentSecond = Math.floor(Date.now() / 1000);
            this.requestCount = 0;
            this.mutex = new Mutex();
        }

    // Allow the request only if the current second has not reached the limit
    // It returns `true` if we are still under the limit for the current second, and `false` if allowing the call would exceed the limit
    public async allowRequest(): Promise<boolean> {
        await this.mutex.lock();

        try {
            const nowSecond: number = Math.floor(Date.now() / 1000);

            // If a new second has started, reset the counter
            if (nowSecond !== this.currentSecond) {
                this.currentSecond = nowSecond;
                this.requestCount = 0;
            }

            // If we are still under the limit, count this request and allow it
            if (this.requestCount < this.limit) {
                this.requestCount++;
                return true;
            }

            // Otherwise reject the request
            return false;
        } 
        finally {
            // Always release the lock so other waiting requests can continue
            this.mutex.unlock();
        }
    }
}