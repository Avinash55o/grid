const USERNAME_POOL = [
    'Architect',
    'Debugger',
    'Compiler',
    'Kernel',
    'CacheCow',
    'ByteKnight',
    'NullPointer',
    'StackOverflower',
    'GarbageCollector',
    'MutexMage',
    'EventLoopGuru',
    'AsyncWizard',
    'PacketPirate',
    'GitGoblin',
    'LambdaLurker',
];

export function generateId(length = 8): string {
    const safeLength = Math.max(length, 6);
    return crypto.randomUUID().replace(/-/g, '').slice(0, safeLength);
}

export function getRandomUniqueUsername(
    existingUsernames: Set<string>
): string {
    const available = USERNAME_POOL.filter(
        name => !existingUsernames.has(name)
    );

    if (available.length === 0) {
        throw new Error('No usernames left in pool');
    }

    return available[Math.floor(Math.random() * available.length)];
}