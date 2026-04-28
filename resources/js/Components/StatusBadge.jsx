import { Badge } from '@/Components/ui/badge';

const STATUS_MAP = {
    active: { variant: 'success', label: 'Active' },
    archived: { variant: 'muted', label: 'Archived' },
    planning: { variant: 'muted', label: 'Planning' },
    in_progress: { variant: 'info', label: 'In Progress' },
    completed: { variant: 'success', label: 'Completed' },
    on_hold: { variant: 'warning', label: 'On Hold' },
    draft: { variant: 'muted', label: 'Draft' },
    sent: { variant: 'info', label: 'Sent' },
    paid: { variant: 'success', label: 'Paid' },
    overdue: { variant: 'destructive', label: 'Overdue' },
};

export default function StatusBadge({ status }) {
    const config = STATUS_MAP[status] || { variant: 'default', label: status };
    return <Badge variant={config.variant}>{config.label}</Badge>;
}
