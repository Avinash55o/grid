export function Grid() {
    return (
        <defs>
            <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
            >
                <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="1"
                />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
        </defs>
    );
}
