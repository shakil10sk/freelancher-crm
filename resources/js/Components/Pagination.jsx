import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';

export default function Pagination({ links }) {
    if (!links || links.length <= 3) return null;

    return (
        <nav className="mt-4 flex flex-wrap gap-1">
            {links.map((link, idx) => (
                <Link
                    key={idx}
                    href={link.url || ''}
                    preserveScroll
                    preserveState
                    className={cn(
                        'min-w-[2.25rem] rounded-md border px-3 py-1.5 text-sm transition-colors',
                        link.active
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-input bg-background hover:bg-accent',
                        !link.url && 'cursor-not-allowed opacity-50'
                    )}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                />
            ))}
        </nav>
    );
}
