import { Link } from '@inertiajs/react';
import { Node } from '@/Components/brand/Node';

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

function EventItem({ event }: { event: OnThisDayEvent }) {
    return (
        <li className="text-sm leading-relaxed">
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

/** «في مثل هذا اليوم»: the oldest event of the day, the others folded. Nothing on a day without events. */
export default function OnThisDay({ events }: { events: OnThisDayEvent[] }) {
    if (events.length === 0) return null;
    const [firstEvent, ...otherEvents] = events;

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
            <ul role="list">
                <EventItem event={firstEvent} />
            </ul>
            {otherEvents.length > 0 && (
                <details>
                    <summary className="w-fit cursor-pointer rounded-sm py-2.5 text-xs font-semibold text-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        {`المزيد (${otherEvents.length})`}
                    </summary>
                    <ul role="list" className="space-y-3 pt-1">
                        {otherEvents.map((event) => (
                            <EventItem key={`${event.year}-${event.title}`} event={event} />
                        ))}
                    </ul>
                </details>
            )}
        </section>
    );
}
