
type CacheEntry<T> = {
    createdAt: number;
    val: T;
}

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;
    
    constructor(interval: number) {
        this.#interval = interval;
        this.#startReapLoop();
    }

    add<T>(key: string, val: T) {
        this.#cache.set(key, { createdAt: Date.now(), val });
    }

    get<T>(key: string): T | undefined {
        if (!this.#cache.has(key)) {
            return undefined;
        }
        return this.#cache.get(key)?.val;
    }

    #startReapLoop() {
        this.#reapIntervalId = setInterval(() => {
            this.#reap();
        }, this.#interval);
    }

    #reap() {
        const now = Date.now();
        for (const [key, val] of this.#cache) {
            if (now - this.#interval > val.createdAt) {
                this.#cache.delete(key);
            }
        }
    }
    
    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }
}
