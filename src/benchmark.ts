class Benchmark {
    public timings: { operation: string; ms: number | string }[] = [];
    constructor(public name: string) {
        this.timings = [];
    }

    async countTime<T>(operation: string, fn: () => Promise<T>) {
        const start = performance.now();
        try {
            return await fn();
        } finally {
            const ms = performance.now() - start;
            this.timings.push({ operation, ms: Math.round(ms) });
        }
    }
}

export default Benchmark;
