import React, { useEffect, useRef, useState } from "react";

/* ---------- Config ---------- */
const SITE_TITLE = "Atelier du Mékong";

/* ---------- Assets dynamiques (robustes) ---------- */
// Vite 5: "as: 'url'" -> remplacé par "query: '?url', import: 'default'"
const allImages = import.meta.glob("./assets/*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    query: "?url",
    import: "default",
}) as Record<string, string>;

const PLACEHOLDER =
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='10'/>";

function findByBaseName(name: string): string | undefined {
    const exts = ["jpg", "jpeg", "png", "webp", "avif"];
    for (const e of exts) {
        const key = `./assets/${name}.${e}`;
        if (allImages[key]) return allImages[key];
    }
    return undefined;
}

function pickDistinct(count: number, exclude: Set<string> = new Set()): string[] {
    const out: string[] = [];
    const preferred = ["hero", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
    for (const b of preferred) {
        const u = findByBaseName(b);
        if (u && !exclude.has(u) && !out.includes(u)) out.push(u);
        if (out.length >= count) return out;
    }
    for (const u of Object.values(allImages)) {
        if (!exclude.has(u) && !out.includes(u)) out.push(u);
        if (out.length >= count) return out;
    }
    return out;
}

/* ---------- App ---------- */

export default function App() {
    const heroUrl =
        findByBaseName("hero") ??
        findByBaseName("0") ??
        Object.values(allImages)[0];

    // Sélectionne 4 images pour "L'âme", distinctes du hero
    const exclude = new Set<string>(heroUrl ? [heroUrl] : []);
    const essenceImgs = pickDistinct(4, exclude);
    essenceImgs.forEach((u) => exclude.add(u));

    // 3 images pour l’itinéraire
    const tripImgs = pickDistinct(3, exclude);
    tripImgs.forEach((u) => exclude.add(u));

    // 1 visuel pour la section "Rejoindre"
    const joinImg = pickDistinct(1, exclude)[0];

    return (
        <div style={styles.page}>
            {/* HERO */}
            <section style={styles.hero}>
                <HeroLight src={heroUrl ?? ""} brand={SITE_TITLE.toUpperCase()} />
                <a href="#itineraire" style={styles.heroCta}>
                    Découvrir l’itinéraire
                </a>
            </section>

            {/* L'ÂME DU LAOS — 4 visuels / 4 formes */}
            <section style={styles.section}>
                <div style={styles.container}>
                    <h2 style={styles.h2}>L’âme du Laos</h2>
                    <p style={styles.lead}>
                        Rivières, bois, silences&nbsp;: un pays qui préfère la mesure au
                        bruit, la présence aux effets.
                    </p>

                    <EssenceGrid
                        items={[
                            { img: essenceImgs[0] ?? PLACEHOLDER, caption: "Nature préservée, chemins discrets qui invitent au calme.", shape: "panorama" },
                            { img: essenceImgs[1] ?? PLACEHOLDER, caption: "Un temps qui respire, loin des urgences.", shape: "portrait" },
                            { img: essenceImgs[2] ?? PLACEHOLDER, caption: "Matières et gestes simples qui tiennent dans la main.", shape: "carré" },
                            { img: essenceImgs[3] ?? PLACEHOLDER, caption: "Lumières sobres, justes au moment où il faut.", shape: "paysage" },
                        ]}
                    />
                </div>
            </section>

            {/* ITINÉRAIRE — barre fixe sans dégradés */}
            <CentralTimeline
                id="itineraire"
                stops={[
                    {
                        title: "Luang Prabang — 3 jours",
                        copy:
                            "Temples vivants, marchés feutrés, cascades proches. Un rythme apaisé entre Mékong et rituels.",
                        bullets: ["Temples & offrandes", "Crépuscule sur le Mékong", "Cascades de Kuang Si"],
                        img: tripImgs[0] ?? PLACEHOLDER,
                    },
                    {
                        title: "Vang Vieng — 3 jours",
                        copy:
                            "Karsts et rivières : balades douces, kayak tranquille, grottes et points de vue.",
                        bullets: ["Grottes & karsts", "Nam Song en kayak", "Points de vue"],
                        img: tripImgs[1] ?? PLACEHOLDER,
                    },
                    {
                        title: "Vientiane — 3 jours",
                        copy:
                            "Patrimoine, ateliers, cuisine locale contemporaine. Une capitale au pas mesuré.",
                        bullets: ["Patuxai & temples", "Artisanat", "Dîners contemporains"],
                        img: tripImgs[2] ?? PLACEHOLDER,
                    },
                ]}
            />

            {/* REJOINDRE */}
            <section style={styles.section}>
                <div style={styles.containerNarrow}>
                    <h2 style={styles.h2}>Rejoindre l’aventure</h2>
                    <p style={styles.lead}>
                        Un voyage mesuré&nbsp;: du temps, de l’espace, des matières. Pour
                        celles et ceux qui préfèrent la justesse.
                    </p>
                    <img src={joinImg ?? PLACEHOLDER} alt="Mékong au crépuscule" style={styles.heroImage} />
                    <div style={{ height: 16 }} />
                    <a href="#" style={styles.ctaPrimary}>Rejoindre l’aventure</a>
                </div>
            </section>

            <footer style={styles.footer}>
                © {new Date().getFullYear()} {SITE_TITLE} — Projet de présentation
            </footer>
        </div>
    );
}

/* ---------- HERO (clair, zoom très doux) ---------- */

function HeroLight({ src, brand }: { src: string; brand: string }) {
    const [t, setT] = useState(0);

    useEffect(() => {
        const reduce =
            typeof window !== "undefined" &&
            window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        if (reduce) return;
        let raf = 0;
        let start = performance.now();
        const loop = (now: number) => {
            const dt = now - start;
            start = now;
            setT((p) => (p + dt) % 16000);
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(raf);
    }, []);

    const p = (t % 16000) / 16000;
    const zoom = 1.012 + 0.022 * easeInOut(p);

    return (
        <div style={styles.heroMediaWrap}>
            {src ? (
                <img
                    src={src}
                    alt="Pont — Laos"
                    style={{ ...styles.heroMedia, transform: `scale(${zoom})` }}
                />
            ) : null}
            <div style={styles.heroGradient} />
            <div style={styles.brandWrap}>
                <div style={styles.brand}>{brand}</div>
            </div>
        </div>
    );
}

/* ---------- L’ÂME DU LAOS (4 formes) ---------- */

type EssenceItem = {
    img: string;
    caption: string;
    shape: "panorama" | "portrait" | "carré" | "paysage";
};

function EssenceGrid({ items }: { items: EssenceItem[] }) {
    return (
        <div style={styles.essenceGrid}>
            {items.map((it, i) => (
                <figure
                    key={i}
                    style={{ ...styles.essenceCard, ...shapeStyle(it.shape) }}
                >
                    <img src={it.img} alt={it.caption} style={styles.essenceImg} />
                    <figcaption style={styles.essenceCaption}>{it.caption}</figcaption>
                </figure>
            ))}
        </div>
    );
}

function shapeStyle(shape: EssenceItem["shape"]): React.CSSProperties {
    switch (shape) {
        case "panorama":
            return { gridColumn: "span 12", aspectRatio: "21/9" };
        case "portrait":
            return { gridColumn: "span 4", aspectRatio: "3/4" };
        case "carré":
            return { gridColumn: "span 6", aspectRatio: "1/1" };
        case "paysage":
            return { gridColumn: "span 8", aspectRatio: "16/10" };
    }
}

/* ---------- Itinéraire : barre fixe, sans dégradés ---------- */

type Stop = { title: string; copy: string; bullets: string[]; img: string };

function CentralTimeline({ id, stops }: { id?: string; stops: Stop[] }) {
    const lineRef = useRef<HTMLDivElement | null>(null);
    const sentinelRefs = useRef<HTMLDivElement[]>([]);
    const [active, setActive] = useState(0);
    const [positions, setPositions] = useState<number[]>([]);

    // Inertie du marqueur / progression
    const animYRef = useRef(0);
    const [animY, setAnimY] = useState(0);

    // Parallaxe lissée + focus progressif
    const parallaxRef = useRef<number[]>(stops.map(() => 0));
    const [parallax, setParallax] = useState<number[]>(stops.map(() => 0));
    const activeFloatRef = useRef(0);

    /* Positions des pastilles */
    useEffect(() => {
        const compute = () => {
            const line = lineRef.current;
            if (!line) return;
            const h = line.getBoundingClientRect().height;
            const tMin = 0.1,
                tMax = 0.9;
            const n = Math.max(1, stops.length);
            const arr: number[] = [];
            for (let i = 0; i < n; i++) {
                const t = n === 1 ? 0.5 : tMin + (tMax - tMin) * (i / (n - 1));
                arr.push(t * h);
            }
            setPositions(arr);
            animYRef.current = arr[0] ?? 0;
            setAnimY(animYRef.current);
        };
        compute();
        window.addEventListener("resize", compute);
        return () => window.removeEventListener("resize", compute);
    }, [stops.length]);

    /* Étape active (sentinelle plus proche du centre) */
    useEffect(() => {
        let ticking = false;
        const computeActive = () => {
            const list = sentinelRefs.current;
            if (!list.length) return;
            const center = window.innerHeight / 2;
            let best = 0;
            let bestDist = Infinity;
            for (let i = 0; i < list.length; i++) {
                const el = list[i];
                if (!el) continue;
                const r = el.getBoundingClientRect();
                const y = r.top + r.height * 0.5;
                const d = Math.abs(y - center);
                if (d < bestDist) {
                    bestDist = d;
                    best = i;
                }
            }
            setActive(best);
        };
        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(() => {
                    computeActive();
                    ticking = false;
                });
            }
        };
        requestAnimationFrame(onScroll);
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    /* RAF : inertie, progression, parallaxe lissée, focus progressif */
    useEffect(() => {
        let raf = 0;
        const step = () => {
            // Marqueur → lerp
            const targetY = positions[active] ?? 0;
            const y = animYRef.current + (targetY - animYRef.current) * 0.12;
            animYRef.current = Math.abs(y - targetY) < 0.05 ? targetY : y;
            setAnimY(animYRef.current);

            // Inertie index visuel
            const af =
                activeFloatRef.current + (active - activeFloatRef.current) * 0.12;
            activeFloatRef.current = Math.abs(af - active) < 0.001 ? active : af;

            // Parallaxe lissée
            const center = window.innerHeight / 2;
            const targets = sentinelRefs.current.map((el) => {
                if (!el) return 0;
                const r = el.getBoundingClientRect();
                const mid = r.top + r.height * 0.5;
                const d = mid - center;
                return Math.max(-18, Math.min(18, -d * 0.06));
            });
            const next = targets.map((t, i) => {
                const cur = parallaxRef.current[i] || 0;
                return cur + (t - cur) * 0.12;
            });
            parallaxRef.current = next;
            setParallax(next);

            raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
        return () => cancelAnimationFrame(raf);
    }, [active, positions.length]);

    const progressHeight = Math.max(0, animY);
    const isLeft = (i: number) => i % 2 === 0;

    const jumpTo = (i: number) => {
        const el = sentinelRefs.current[i];
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    };

    return (
        <section id={id} style={styles.timelineSection}>
            {/* Overlay sticky SANS dégradés */}
            <div style={styles.overlaySticky}>
                <div ref={lineRef} style={styles.timelineLine} aria-hidden>
                    {/* Pastilles fixes (cliquables) */}
                    {positions.map((py, i) => (
                        <button
                            key={i}
                            onClick={() => jumpTo(i)}
                            aria-label={`Étape ${i + 1}`}
                            style={{
                                ...styles.stepButton,
                                transform: `translate(-50%, ${py}px)`,
                            }}
                        >
                            <span
                                style={{
                                    ...styles.stepDot,
                                    opacity: active === i ? 1 : 0.78,
                                }}
                            />
                        </button>
                    ))}
                    {/* Progression */}
                    <div style={{ ...styles.progressFill, height: progressHeight }} />
                    {/* Pastille active */}
                    <span
                        style={{ ...styles.activeDot, transform: `translate(-50%, ${animY}px)` }}
                    />
                </div>
            </div>

            {/* Piste de scroll : cartes alternées avec focus & parallaxe lissés */}
            <div style={styles.track}>
                {stops.map((s, i) => {
                    const left = isLeft(i);
                    const dist = Math.abs(i - (activeFloatRef.current || 0));
                    const focus = Math.max(0, 1 - dist);
                    const scale = 0.985 + 0.035 * focus;
                    const shadow =
                        focus > 0.5
                            ? "0 14px 34px rgba(0,0,0,.10), 0 1px 0 rgba(178,151,107,.24) inset"
                            : "0 8px 22px rgba(0,0,0,.06), 0 1px 0 rgba(178,151,107,.16) inset";
                    const pOff = parallax[i] ?? 0;

                    return (
                        <div
                            key={i}
                            ref={(el) => {
                                if (el) sentinelRefs.current[i] = el;
                            }}
                            style={{
                                ...styles.trackItem,
                                ...(left ? styles.itemLeft : styles.itemRight),
                            }}
                        >
                            <article
                                style={{
                                    ...styles.card,
                                    boxShadow: shadow,
                                    transform: `scale(${scale})`,
                                    transition: "transform .5s ease, box-shadow .5s ease",
                                }}
                            >
                                <div style={styles.cardMediaWrap}>
                                    <img
                                        src={s.img}
                                        alt={s.title}
                                        style={{ ...styles.cardImg, transform: `translateY(${pOff}px)` }}
                                    />
                                </div>
                                <div style={styles.cardBody}>
                                    <h3 style={styles.cardTitle}>{s.title}</h3>
                                    <p style={styles.cardCopy}>{s.copy}</p>
                                    <ul style={styles.ul}>
                                        {s.bullets.map((b, idx) => (
                                            <li key={idx} style={styles.li}>
                                                {b}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </article>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

/* ---------- Utils ---------- */
function easeInOut(x: number) {
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/* ---------- Styles ---------- */

const styles: { [k: string]: React.CSSProperties } = {
    page: {
        background: "#F7F6F2",
        color: "#2B2B28",
        fontFamily:
            "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
        lineHeight: 1.55,
    },

    /* Hero */
    hero: { position: "relative", height: "96vh", overflow: "hidden" },
    heroMediaWrap: { position: "absolute", inset: 0 },
    heroMedia: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        transition: "transform 1.2s ease",
        willChange: "transform",
    },
    heroGradient: {
        position: "absolute",
        inset: 0,
        background:
            "linear-gradient(180deg, rgba(247,246,242,0.75) 0%, rgba(247,246,242,0.15) 35%, rgba(247,246,242,0.0) 55%, rgba(247,246,242,0.60) 100%)",
    },
    brandWrap: {
        position: "absolute",
        top: "12vh",
        width: "100%",
        display: "grid",
        placeItems: "center",
        pointerEvents: "none",
    },
    brand: {
        fontFamily: "Playfair Display, Georgia, serif",
        fontWeight: 600,
        fontSize: 32,
        letterSpacing: ".02em",
        color: "#2B2B28",
        background: "rgba(255,255,255,.45)",
        border: "1px solid rgba(178,151,107,.35)",
        padding: "10px 16px",
        borderRadius: 999,
        backdropFilter: "blur(6px)",
    },
    heroCta: {
        position: "absolute",
        left: "50%",
        transform: "translateX(-50%)",
        bottom: 24,
        background: "#B2976B",
        color: "#fff",
        padding: "12px 20px",
        borderRadius: 9999,
        fontWeight: 700,
        textDecoration: "none",
        boxShadow: "0 10px 26px rgba(178,151,107,.25)",
    },

    /* Sections */
    section: { padding: "72px 0" },
    container: { width: "min(1120px, 92%)", margin: "0 auto" },
    containerNarrow: {
        width: "min(860px, 92%)",
        margin: "0 auto",
        textAlign: "center",
    },
    h2: {
        fontFamily: "Playfair Display, Georgia, serif",
        fontWeight: 600,
        fontSize: 30,
        margin: "0 0 12px 0",
        letterSpacing: ".01em",
    },
    lead: { color: "#5E615B", fontSize: 16, margin: "0 0 24px 0" },

    /* Essence */
    essenceGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(12, 1fr)",
        gap: 14,
        alignItems: "start",
    },
    essenceCard: {
        position: "relative",
        borderRadius: 16,
        overflow: "hidden",
        border: "1px solid rgba(178,151,107,.26)",
        background: "#fff",
    },
    essenceImg: { width: "100%", height: "100%", objectFit: "cover" },
    essenceCaption: {
        position: "absolute",
        left: 10,
        bottom: 10,
        fontSize: 13,
        color: "#2B2B28",
        background: "rgba(255,255,255,.72)",
        padding: "8px 12px",
        borderRadius: 999,
        border: "1px solid rgba(178,151,107,.32)",
        backdropFilter: "blur(4px)",
    },

    /* Itinéraire (sans dégradés) */
    timelineSection: { padding: "96px 0" },

    overlaySticky: {
        position: "sticky",
        top: "10vh",
        height: "80vh",
        width: "min(1120px, 92%)",
        margin: "0 auto",
        zIndex: 2,
    },
    timelineLine: {
        position: "absolute",
        top: "5%",
        bottom: "5%",
        left: "50%",
        width: 1,
        transform: "translateX(-0.5px)",
        background: "rgba(178,151,107,.50)",
    },
    stepButton: {
        position: "absolute",
        left: "50%",
        transform: "translate(-50%, 0)",
        background: "transparent",
        border: "none",
        padding: 0,
        cursor: "pointer",
    },
    stepDot: {
        display: "block",
        width: 10,
        height: 10,
        borderRadius: 10,
        background: "#B2976B",
        boxShadow: "0 0 0 6px rgba(178,151,107,.18)",
        transition: "opacity .3s ease",
    },
    progressFill: {
        position: "absolute",
        left: "50%",
        top: 0,
        width: 1,
        transform: "translateX(-0.5px)",
        background: "rgba(178,151,107,.65)",
        transition: "height .35s ease",
    },
    activeDot: {
        position: "absolute",
        left: "50%",
        width: 14,
        height: 14,
        borderRadius: 14,
        background: "#2B2B28",
        border: "2px solid #B2976B",
        boxShadow: "0 0 0 8px rgba(178,151,107,.16)",
        transition: "transform .35s ease",
    },

    track: {
        width: "min(1120px, 92%)",
        margin: "0 auto",
        position: "relative",
    },
    trackItem: {
        position: "relative",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 24,
        margin: "52px 0",
    },
    itemLeft: { gridTemplateAreas: '"card ."' },
    itemRight: { gridTemplateAreas: '". card"' },

    card: {
        gridArea: "card",
        background: "#fff",
        borderRadius: 18,
        border: "1px solid rgba(178,151,107,.28)",
        overflow: "hidden",
        boxShadow:
            "0 8px 22px rgba(0,0,0,.06), 0 1px 0 rgba(178,151,107,.16) inset",
        willChange: "transform, box-shadow",
    },
    cardMediaWrap: {
        aspectRatio: "16/9",
        background: "#faf9f6",
        overflow: "hidden",
    },
    cardImg: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        transition: "transform .4s ease",
        willChange: "transform",
    },
    cardBody: { padding: 18, background: "#fff", color: "#3E403B", lineHeight: 1.6 },
    cardTitle: {
        fontFamily: "Playfair Display, Georgia, serif",
        fontSize: 22,
        margin: "0 0 8px 0",
        color: "#262622",
        letterSpacing: ".01em",
    },
    cardCopy: { color: "#5E615B", fontSize: 15, margin: "0 0 10px 0" },

    ul: { listStyle: "none", padding: 0, margin: 0, color: "#3f403c", fontSize: 14 },
    li: { margin: "6px 0" },

    heroImage: {
        width: "100%",
        height: "auto",
        borderRadius: 18,
        border: "1px solid rgba(178,151,107,.28)",
        background: "#fff",
    },
    ctaPrimary: {
        display: "inline-block",
        marginTop: 8,
        background: "#B2976B",
        color: "#fff",
        padding: "12px 20px",
        borderRadius: 9999,
        fontWeight: 700,
        textDecoration: "none",
        boxShadow: "0 10px 26px rgba(178,151,107,.25)",
    },

    footer: {
        padding: 24,
        textAlign: "center",
        color: "#7a7c76",
        borderTop: "1px solid rgba(178,151,107,.28)",
        background: "#F5F3EE",
    },
};
