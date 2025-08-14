import { Logger } from './utils/structured_logger/mod.ts';

export function add(a: number, b: number): number {
    return a + b;
}

// Learn more at https://docs.deno.com/runtime/manual/examples/module_metadata#concepts
if (import.meta.main) {
    const logger = new Logger({
        minLevel: 'info',
        serviceName: 'cron-kev-deno-pipeline',
        env: 'prod',
    });

    logger.info(`Add 2 + 3 = ${add(2, 3)}`);
}
