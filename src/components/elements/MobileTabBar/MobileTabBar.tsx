'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { usePathname } from 'next/navigation';
import { useT } from '@/components/app/LangProvider';
import { stripLang } from '@/lib/i18n';

/**
 * Mobile-only bottom navigation: a frosted-glass bar whose active tab is a
 * "bead" of glass with a lime ring. On a tab change the bead sinks into the
 * bar, travels under the glass and resurfaces at the new tab.
 * Plain SVG + CSS (no WebGL). Hidden from `md` up, where the top header is used.
 */

const TABS = [
    {
        to: '/',
        uk: 'Головна',
        en: 'Home',
        d: 'M5 10.5 12 4l7 6.5V20H5z M10 20v-5h4v5',
    },
    {
        to: '/services',
        uk: 'Послуги',
        en: 'Services',
        d: 'M12 3l8 4.5v9L12 21l-8-4.5v-9z M4 7.5l8 4.5 8-4.5 M12 12v9',
    },
    {
        to: '/cases',
        uk: 'Кейси',
        en: 'Cases',
        d: 'M7 3h7l4 4v14H7z M14 3v4h4 M9.5 14l2 2 3.5-4',
    },
    {
        to: '/contacts',
        uk: 'Контакти',
        en: 'Contacts',
        d: 'M6 4h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A14 14 0 0 1 4 6a2 2 0 0 1 2-2z',
    },
] as const;

function indexFor(pathname: string): number {
    const p = stripLang(pathname) || '/';
    if (p === '/') return 0;
    if (p.startsWith('/services')) return 1;
    if (p.startsWith('/cases')) return 2;
    if (p.startsWith('/contacts')) return 3;
    return -1;
}

// Geometry in px; the SVG is as wide as the bar, so it scales with the screen.
const T = 36; // top edge of the bar
const B = 90; // bottom edge of the bar
const R = 24; // corner radius
const W = 30; // half-width of the bead's base
const HMAX = 24; // how far the bead stands above the bar
const IY = 63; // icon centre line
const LIFT = 20; // how far the active icon rides up
const BOX_H = 100;

const OFF: [number, number, number, number] = [255, 255, 255, 0.82];
const ON: [number, number, number, number] = [213, 232, 45, 1];

type Move = {
    from: number;
    to: number;
    ts: number;
    dur: number;
    kind: 'travel' | 'rise' | 'sink';
};
type State = { x: number; rise: number; sx: number };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const eIO = (u: number) => {
    u = clamp(u);
    return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
};
const mix = (a: number[], b: number[], t: number) =>
    `rgba(${Math.round(a[0] + (b[0] - a[0]) * t)},${Math.round(a[1] + (b[1] - a[1]) * t)},${Math.round(
        a[2] + (b[2] - a[2]) * t,
    )},${(a[3] + (b[3] - a[3]) * t).toFixed(3)})`;

export function MobileTabBar() {
    const t = useT();
    const pathname = usePathname() ?? '/';
    const active = indexFor(pathname);

    const boxRef = useRef<HTMLDivElement>(null);
    const glassRef = useRef<HTMLDivElement>(null);
    const rimRef = useRef<SVGPathElement>(null);
    const beadRef = useRef<SVGPathElement>(null);
    const ringRef = useRef<SVGPathElement>(null);
    const iconRefs = useRef<(HTMLSpanElement | null)[]>([]);
    const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);

    const widthRef = useRef(360);
    const stRef = useRef<State>({ x: 0, rise: active >= 0 ? 1 : 0, sx: 1 });
    const targetRef = useRef(active);
    const moveRef = useRef<Move | null>(null);
    const pendingRef = useRef<number | null>(null);
    const rafRef = useRef(0);
    const reduceRef = useRef(false);

    const [hidden, setHidden] = useState(false);

    const centers = useCallback((w: number) => {
        const first = R + W;
        const step = (w - 2 * (R + W)) / (TABS.length - 1);
        return TABS.map((_, i) => first + step * i);
    }, []);

    const draw = useCallback(() => {
        const w = widthRef.current;
        const xs = centers(w);
        const st = stRef.current;
        const rise = clamp(st.rise);
        const cx = st.x;
        const bw = W * st.sx;
        const H = HMAX * rise;
        const l = Math.max(cx - bw, R);
        const r = Math.min(cx + bw, w - R);
        const dl = cx - l;
        const dr = r - cx;
        const bump =
            `C${l + dl * 0.58},${T} ${cx - dl * 0.42},${T - H} ${cx},${T - H} ` +
            `C${cx + dr * 0.42},${T - H} ${r - dr * 0.58},${T} ${r},${T}`;
        const d =
            `M0,${T + R} A${R},${R} 0 0 1 ${R},${T} L${l},${T} ${bump} L${w - R},${T} ` +
            `A${R},${R} 0 0 1 ${w},${T + R} L${w},${B - R} A${R},${R} 0 0 1 ${w - R},${B} ` +
            `L${R},${B} A${R},${R} 0 0 1 0,${B - R} Z`;
        const g = glassRef.current;
        if (g) {
            g.style.clipPath = `path("${d}")`;
            g.style.setProperty('-webkit-clip-path', `path("${d}")`);
        }
        rimRef.current?.setAttribute('d', d);
        const beadD = `M${l},${T} ${bump} Z`;
        beadRef.current?.setAttribute('d', beadD);
        ringRef.current?.setAttribute('d', `M${l},${T} ${bump}`);
        const ringOpacity = clamp((rise - 0.25) / 0.5);
        ringRef.current?.setAttribute('opacity', ringOpacity.toFixed(3));
        beadRef.current?.setAttribute('opacity', ringOpacity.toFixed(3));

        xs.forEach((xi, i) => {
            const a = Math.pow(clamp(1 - Math.abs(st.x - xi) / 46), 1.5) * rise;
            const ic = iconRefs.current[i];
            if (ic) {
                ic.style.left = `${xi - 12}px`;
                ic.style.top = `${IY - 12 - LIFT * a}px`;
                ic.style.transform = `scale(${(1 + 0.1 * a).toFixed(3)})`;
                ic.style.color = mix(OFF, ON, clamp(a * 1.3));
            }
            const lb = labelRefs.current[i];
            if (lb) {
                const la = Math.pow(clamp((a - 0.55) / 0.45), 1.5);
                lb.style.left = `${xi - 40}px`;
                lb.style.top = `${IY + 8 + 6 * (1 - la)}px`;
                lb.style.opacity = la.toFixed(3);
            }
        });
    }, [centers]);

    const tick = useCallback(
        (now: number) => {
            const mv = moveRef.current;
            if (!mv) return;
            const xs = centers(widthRef.current);
            const k = (now - mv.ts) / mv.dur;
            const st = stRef.current;
            if (k >= 1) {
                moveRef.current = null;
                stRef.current = {
                    x: xs[Math.max(mv.kind === 'sink' ? mv.from : mv.to, 0)],
                    rise: mv.kind === 'sink' ? 0 : 1,
                    sx: 1,
                };
                draw();
                const p = pendingRef.current;
                pendingRef.current = null;
                if (p !== null && p !== targetRef.current) go(p);
                return;
            }
            const kk = clamp(k);
            if (mv.kind === 'travel') {
                const u = eIO(kk);
                const dive = Math.sin(Math.PI * Math.min(1, kk * 1.08));
                st.x = xs[mv.from] + (xs[mv.to] - xs[mv.from]) * u;
                st.rise = 1 - 0.9 * Math.pow(dive, 0.7);
                st.sx = 1 + 0.55 * Math.sin(Math.PI * kk) * (Math.abs(mv.to - mv.from) > 1 ? 1.25 : 1);
            } else if (mv.kind === 'rise') {
                st.x = xs[mv.to];
                st.rise = eIO(kk);
                st.sx = 1;
            } else {
                st.x = xs[mv.from];
                st.rise = 1 - eIO(kk);
                st.sx = 1;
            }
            draw();
            rafRef.current = requestAnimationFrame(tick);
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [centers, draw],
    );

    const go = useCallback(
        (to: number) => {
            const from = targetRef.current;
            if (to === from && !moveRef.current) return;
            if (moveRef.current) {
                pendingRef.current = to;
                return;
            }
            const xs = centers(widthRef.current);
            if (reduceRef.current) {
                targetRef.current = to;
                stRef.current = { x: xs[Math.max(to, 0)], rise: to >= 0 ? 1 : 0, sx: 1 };
                draw();
                return;
            }
            targetRef.current = to;
            if (from < 0 && to < 0) return;
            let kind: Move['kind'] = 'travel';
            let dur = Math.abs(to - from) > 1 ? 900 : 700;
            if (from < 0) {
                kind = 'rise';
                dur = 520;
            } else if (to < 0) {
                kind = 'sink';
                dur = 420;
            }
            moveRef.current = { from, to, ts: performance.now(), dur, kind };
            rafRef.current = requestAnimationFrame(tick);
        },
        [centers, draw, tick],
    );

    // Measure the bar and place everything
    useEffect(() => {
        try {
            reduceRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        } catch {
            reduceRef.current = false;
        }
        const box = boxRef.current;
        if (!box) return;
        const measure = () => {
            widthRef.current = box.clientWidth || 360;
            const xs = centers(widthRef.current);
            if (!moveRef.current) {
                const i = targetRef.current;
                stRef.current = { x: xs[Math.max(i, 0)], rise: i >= 0 ? 1 : 0, sx: 1 };
            }
            draw();
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(box);
        return () => {
            ro.disconnect();
            cancelAnimationFrame(rafRef.current);
        };
    }, [centers, draw]);

    // Follow the route (back/forward, links elsewhere on the page)
    useEffect(() => {
        go(active);
    }, [active, go]);

    // Hide while scrolling down, show on scroll up; hide while a field is focused
    useEffect(() => {
        let last = window.scrollY;
        let typing = false;
        let scrolledAway = false;
        const apply = () => setHidden(typing || scrolledAway);
        const onScroll = () => {
            const y = window.scrollY;
            const delta = y - last;
            last = y;
            if (y < 56) scrolledAway = false;
            else if (delta > 8) scrolledAway = true;
            else if (delta < -8) scrolledAway = false;
            apply();
        };
        const isField = (el: EventTarget | null) =>
            el instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName);
        const onIn = (e: FocusEvent) => {
            if (isField(e.target)) {
                typing = true;
                apply();
            }
        };
        const onOut = () => {
            typing = false;
            apply();
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        document.addEventListener('focusin', onIn);
        document.addEventListener('focusout', onOut);
        return () => {
            window.removeEventListener('scroll', onScroll);
            document.removeEventListener('focusin', onIn);
            document.removeEventListener('focusout', onOut);
        };
    }, []);

    const w0 = widthRef.current;
    const xs0 = centers(w0);

    return (
        <div
            className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-2 transition-transform duration-300 ease-out motion-reduce:transition-none md:hidden"
            style={{
                paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 6px)',
                transform: hidden ? 'translateY(130%)' : 'translateY(0)',
            }}
        >
            <nav
                ref={boxRef}
                aria-label={t('Нижня навігація', 'Bottom navigation')}
                className="pointer-events-auto relative w-full"
                style={{ height: BOX_H }}
            >
                <div ref={glassRef} className="tabbar-glass absolute inset-0" aria-hidden />
                <svg
                    className="absolute inset-0 h-full w-full overflow-visible"
                    aria-hidden
                    focusable="false"
                >
                    <path ref={beadRef} fill="rgba(44,53,140,0.28)" />
                    <path ref={rimRef} fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
                    <path
                        ref={ringRef}
                        fill="none"
                        stroke="#d5e82d"
                        strokeWidth="2"
                        strokeLinecap="round"
                    />
                </svg>

                {TABS.map((tab, i) => (
                    <span key={tab.to}>
                        <span
                            ref={(el) => {
                                iconRefs.current[i] = el;
                            }}
                            className="pointer-events-none absolute block size-6"
                            style={{ left: xs0[i] - 12, top: IY - 12, color: 'rgba(255,255,255,0.82)' }}
                            aria-hidden
                        >
                            <svg
                                viewBox="0 0 24 24"
                                width="24"
                                height="24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d={tab.d} />
                            </svg>
                        </span>
                        <span
                            ref={(el) => {
                                labelRefs.current[i] = el;
                            }}
                            className="pointer-events-none absolute block w-20 text-center text-[11px] font-medium leading-[14px]"
                            style={{ left: xs0[i] - 40, top: active === i ? IY + 8 : IY + 14, opacity: active === i ? 1 : 0, color: '#d5e82d' }}
                            aria-hidden
                        >
                            {t(tab.uk, tab.en)}
                        </span>
                        <Link
                            to={tab.to}
                            aria-label={t(tab.uk, tab.en)}
                            aria-current={active === i ? 'page' : undefined}
                            onClick={() => go(i)}
                            className="absolute block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-onlan-lime"
                            style={{
                                left: xs0[i] - 36,
                                top: 30,
                                width: 72,
                                height: 66,
                                WebkitTapHighlightColor: 'transparent',
                            }}
                        />
                    </span>
                ))}
            </nav>
        </div>
    );
}
