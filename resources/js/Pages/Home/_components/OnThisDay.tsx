import { useState } from 'react';
import { Link } from '@inertiajs/react';
import { Node } from '@/Components/brand/Node';
import { Button } from '@/Components/ui/button';

export interface OnThisDayEvent {
    year: number;
    title: string;
    body: string;
    /** The page on this site that tells more, for the martyrs. */
    href: string | null;
    sources: Array<{ name: string; url: string }>;
}

const linkClass =
    'rounded-sm underline underline-offset-4 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

function EventItem({ event, hidden }: { event: OnThisDayEvent; hidden: boolean }) {
    return (
        <li hidden={hidden} className="text-sm leading-relaxed">
            <h3 className="font-semibold text-foreground">
                <span className="tabular-nums text-primary">{event.year}</span>
                <span aria-hidden="true"> · </span>
                {event.href ? <Link href={event.href} className={linkClass}>{event.title}</Link> : event.title}
            </h3>
            <p className="text-foreground">{event.body}</p>
            <p className="flex flex-wrap gap-x-3 text-xs text-muted-foreground">
                <span>المصادر:</span>
                {event.sources.map((source) => (
                    <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {source.name}
                    </a>
                ))}
            </p>
        </li>
    );
}

/** «في مثل هذا اليوم»: the oldest event of the day, the others behind a button below the list. Nothing on a day without events. */
export default function OnThisDay({ events }: { events: OnThisDayEvent[] }) {
    const [expanded, setExpanded] = useState(false);
    if (events.length === 0) return null;

    return (
        <section
            aria-labelledby="home-on-this-day"
            className="mb-5 rounded-lg border border-border/60 bg-muted/20 px-3.5 py-2.5"
        >
            <h2
                id="home-on-this-day"
                className="mb-1 flex items-center gap-1.5 font-display text-sm font-bold tracking-tight text-foreground"
            >
                <Node size="xs" />
                في مثل هذا اليوم
            </h2>
            <ul id="home-on-this-day-list" role="list" className="flex flex-col gap-3">
                {events.map((event, index) => (
                    <EventItem key={`${event.year}-${event.title}`} event={event} hidden={!expanded && index > 0} />
                ))}
            </ul>
            {events.length > 1 && (
                <Button
                    type="button"
                    variant="link"
                    size="sm"
                    className="-ms-3 mt-1 text-xs"
                    aria-expanded={expanded}
                    aria-controls="home-on-this-day-list"
                    onClick={() => setExpanded(!expanded)}
                >
                    {expanded ? 'إخفاء' : `عرض المزيد (${events.length - 1})`}
                </Button>
            )}
        </section>
    );
}
