'use client';

import {useEffect, useRef} from 'react';

const calUser = 'zenaida-duarte-rgkmmm';
type BookingEvent = 'inner-temple' | 'connection-call';
type CalQueue = ((...args: unknown[]) => void) & {q: unknown[][]};
type CalApi = CalQueue & {ns: Record<string, CalQueue>; loaded: boolean};

function queuedApi(): CalQueue {
  const q: unknown[][] = [];
  return Object.assign((...args: unknown[]) => { q.push(args); }, {q});
}

// Cal.com's embed snippet queues one namespace per calendar until embed.js loads.
function getCal(event: BookingEvent) {
  const host = window as Window & {Cal?: CalApi};
  if (!host.Cal) {
    const root = queuedApi();
    const ns: Record<string, CalQueue> = {};
    host.Cal = Object.assign((...args: unknown[]) => {
      const [command, name] = args;
      if (command === 'init' && typeof name === 'string') {
        ns[name] ??= queuedApi();
        ns[name](...args);
        root('initNamespace', name);
      } else {
        root(...args);
      }
    }, {q: root.q, ns, loaded: true});
    const script = document.createElement('script');
    script.src = 'https://app.cal.com/embed/embed.js';
    script.async = true;
    document.head.appendChild(script);
  }
  const cal = host.Cal;
  if (!cal.ns[event]) cal('init', event, {origin: 'https://cal.com'});
  return cal.ns[event];
}

export function CalInlineBooking({event, label}: {event: BookingEvent; label: string}) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const cal = getCal(event);
    cal('inline', {
      elementOrSelector: element,
      calLink: `${calUser}/${event}`,
      config: {layout: 'month_view', theme: 'light', iframeAttrs: {title: label, allow: 'payment'}},
    });
    cal('ui', {
      theme: 'light',
      cssVarsPerTheme: {light: {'cal-brand': '#A62E35', 'cal-brand-text': '#F4E8D2'}},
    });
    return () => element.replaceChildren();
  }, [event, label]);

  return <>
    <div className="inner-temple-calendar" ref={container} />
    <p className="calendar-fallback"><a href={`https://cal.com/${calUser}/${event}`} target="_blank" rel="noopener noreferrer">Open the booking calendar in a new tab</a></p>
  </>;
}
