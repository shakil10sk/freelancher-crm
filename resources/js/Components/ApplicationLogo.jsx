export default function ApplicationLogo({ className = '', showWordmark = false }) {
    return (
        <span className={`inline-flex items-center gap-2 ${className}`}>
            <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-fuchsia-500 shadow-lg shadow-indigo-500/30">
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-white"
                    aria-hidden="true"
                >
                    <path
                        d="M12 2l2.39 4.84L20 8l-4 3.9.94 5.5L12 14.77 7.06 17.4 8 11.9 4 8l5.61-1.16L12 2z"
                        fill="currentColor"
                    />
                </svg>
            </span>
            {showWordmark && (
                <span className="text-lg font-semibold tracking-tight">
                    FreelanceHub
                </span>
            )}
        </span>
    );
}
