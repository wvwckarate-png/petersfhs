// Interactive labs for PHYS 101, one per unit.
import React, { useEffect, useRef, useState } from "react";
import { Lab, Slider, Pick, Out, Plot, curve, useLab, fix } from "./kit";

const NAVY = "#002855", GOLD = "#EAAA00", RED = "#C0392B", GREEN = "#2C7A3F", BLUE = "#2F6FC4", INK = "#1d2733", GREY = "#7a8797";
const G = 9.8, D = Math.PI / 180;
const say = (t) => <div className="clab-say" aria-live="polite">{t}</div>;
const near = (a, b, e) => Math.abs(a - b) <= e;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function Arrow({ x, y, dx, dy, c, t, tx = 0, ty = 0, w = 4, dash, anchor = "middle" }) {
  const n = Math.hypot(dx, dy); if (n < 3) return null;
  const u = dx / n, v = dy / n, h = Math.min(11, n * 0.6), X = x + dx, Y = y + dy;
  return <g><line x1={x} y1={y} x2={X - u * h * 0.8} y2={Y - v * h * 0.8} stroke={c} strokeWidth={w} strokeDasharray={dash} />
    <path d={`M${X} ${Y}L${X - u * h - v * h * 0.55} ${Y - v * h + u * h * 0.55}L${X - u * h + v * h * 0.55} ${Y - v * h - u * h * 0.55}Z`} fill={c} />
    {t && <text x={X + u * 14 + tx} y={Y + v * 14 + 5 + ty} textAnchor={anchor} fontSize="14" fontWeight="800" fill={c}>{t}</text>}</g>;
}

/** A clock that runs from 0 to `end` seconds; go() starts it over. */
function useRun(end, speed = 1) {
  const [t, setT] = useState(null), raf = useRef(0);
  const stop = () => { cancelAnimationFrame(raf.current); };
  useEffect(() => stop, []);
  const go = (last = end) => { stop(); const t0 = performance.now(); const f = (n) => { const v = Math.min(last, ((n - t0) / 1000) * speed); setT(v); if (v < last) raf.current = requestAnimationFrame(f); }; raf.current = requestAnimationFrame(f); };
  return [t, go, () => { stop(); setT(null); }];
}
const Go = ({ on, children }) => <div className="clab-r"><button type="button" className="go" onClick={on}>{children}</button></div>;

/* 1. Components */
function Triangle() {
  const [s, set] = useLab("triangle", { L: 6, a: 30 });
  const x = s.L * Math.cos(s.a * D), y = s.L * Math.sin(s.a * D), k = 14.5, X = 180 + x * k, Y = 170 - y * k;
  return (
    <Lab id="triangle" title="Shadow maker" intro="Any slanted arrow casts two shadows: one along x and one along y. Change the arrow and watch the shadows." missions={[
      ["Make the two shadows equal and positive.", s.L > 0 && s.a === 45],
      ["Build the famous 3-4-5 triangle: x = 4.0 and y = 3.0.", near(x, 4, 0.05) && near(y, 3, 0.05)],
      ["Point the arrow so that x is negative and y is positive.", x < -0.1 && y > 0.1],
      ["Keep the length at 10 and make the y shadow exactly half of it.", s.L === 10 && near(y, 5, 0.01)],
    ]}>
      <div className="clab-g">
        <div>
          <Slider label="Length of the arrow" show={`${fix(s.L, 1)}`} value={s.L} min={1} max={10} step={0.5} on={(L) => set({ L })} />
          <Slider label="Angle from +x" show={`${s.a}°`} value={s.a} min={0} max={360} step={1} on={(a) => set({ a })} />
          <Out items={[["x = L cos θ", fix(x)], ["y = L sin θ", fix(y)], ["√(x² + y²)", fix(s.L)]]} />
          {say(near(s.a % 90, 0, 0.1) ? "Pointing straight along an axis, it has only one shadow. The other is zero." : x < 0 && y > 0 ? "Up and to the left: x is negative, y is positive. Your calculator's tan⁻¹ would miss this one." : x < 0 ? "Down and to the left: both are negative." : y < 0 ? "Down and to the right: only y is negative." : s.a < 45 ? "Closer to the x-axis, so cos wins and the x shadow is longer." : s.a === 45 ? "At 45° it's a tie." : "Closer to the y-axis, so sin wins and the y shadow is longer.")}
        </div>
        <svg viewBox="0 0 360 340" role="img" aria-label={`Arrow with x component ${fix(x)} and y component ${fix(y)}`}>
          {Array.from({ length: 21 }, (_, i) => i - 10).map((i) => <g key={i} stroke={i ? "#E9EEF5" : GREY} strokeWidth={i ? 1 : 1.8}><line x1={180 + i * k} x2={180 + i * k} y1={25} y2={315} /><line y1={170 + i * k} y2={170 + i * k} x1={35} x2={325} /></g>)}
          <text x="340" y="175" fontSize="15" fontWeight="800" fill={INK}>x</text><text x="180" y="18" textAnchor="middle" fontSize="15" fontWeight="800" fill={INK}>y</text>
          <line x1={X} y1={170} x2={X} y2={Y} stroke={GREY} strokeDasharray="5 4" /><line x1={180} y1={Y} x2={X} y2={Y} stroke={GREY} strokeDasharray="5 4" />
          <Arrow x={180} y={170} dx={x * k} dy={0} c={RED} w={6} /><Arrow x={180} y={170} dx={0} dy={-y * k} c={GREEN} w={6} /><Arrow x={180} y={170} dx={x * k} dy={-y * k} c={NAVY} w={4.5} />
          <text x="40" y="335" fontSize="14.5" fontWeight="800" fill={RED}>x shadow</text><text x="318" y="335" textAnchor="end" fontSize="14.5" fontWeight="800" fill={GREEN}>y shadow</text>
        </svg>
      </div>
    </Lab>
  );
}

/* 2. Position and velocity graphs */
function Motion() {
  const [s, set] = useLab("motion", { v: 6, a: 0, t: 0 }), [t, go, clear] = useRun(8, 1.6);
  const T = t ?? s.t, v = (q) => s.v + s.a * q, x = (q) => s.v * q + 0.5 * s.a * q * q, now = v(T), P = (p) => { clear(); set(p); };
  const road = 380 / 2 + clamp(x(T), -60, 60) * 2.75, turn = s.a ? -s.v / s.a : -1;
  return (
    <Lab id="motion" title="Drive the graphs" intro="Set a starting velocity and an acceleration, then drive. The red dots ride along the graphs while the car moves." missions={[
      ["Make the car turn around partway through the 8 seconds.", turn > 0 && turn < 8],
      ["Make it back up faster and faster the whole time. (Negative acceleration, and definitely not slowing down.)", s.v < 0 && s.a < 0],
      ["Make the position graph a straight line that slopes downward.", s.a === 0 && s.v < 0],
      ["Make the velocity exactly zero at t = 4 s, then notice where the car is at t = 8 s.", s.a !== 0 && turn === 4],
    ]}>
      <div className="clab-g">
        <Slider label="Starting velocity" show={`${fix(s.v, 0)} m/s`} value={s.v} min={-10} max={10} step={1} on={(q) => P({ v: q })} />
        <Slider label="Acceleration" show={`${fix(s.a, 1)} m/s²`} value={s.a} min={-3} max={3} step={0.5} on={(q) => P({ a: q })} />
      </div>
      <svg viewBox="0 0 380 66" role="img" aria-label={`Car at ${fix(x(T), 1)} meters`} style={{ marginBottom: 10 }}>
        <line x1="4" x2="376" y1="42" y2="42" stroke={INK} strokeWidth="3" />{[-60, -30, 0, 30, 60].map((m) => <g key={m}><line x1={190 + m * 2.75} x2={190 + m * 2.75} y1="42" y2="48" stroke={INK} strokeWidth="2" /><text x={190 + m * 2.75} y="62" textAnchor="middle" fontSize="12.5" fill={INK}>{fix(m, 0)}{m ? "" : " m"}</text></g>)}
        <g transform={`translate(${road} 0)`}><rect x="-17" y="22" width="34" height="13" rx="4" fill={BLUE} /><path d="M-10 22L-6 13H7L11 22Z" fill={BLUE} /><circle cx="-9" cy="36" r="5" fill={INK} /><circle cx="9" cy="36" r="5" fill={INK} /></g>
        <Arrow x={road} y={7} dx={clamp(now * 3.5, -90, 90)} dy={0} c={RED} w={3.5} />
      </svg>
      <div className="clab-r"><button type="button" className="go" onClick={() => go()}>{t != null && t < 8 ? "Start over" : "Drive"}</button></div>
      <Slider label="Or drag the clock" show={`${fix(T, 1)} s`} value={T} min={0} max={8} step={0.1} on={(q) => P({ t: q })} />
      <Out items={[["Position", `${fix(x(T), 1)} m`], ["Velocity", `${fix(now, 1)} m/s`], ["Right now it's", near(now, 0, 0.05) ? "stopped" : s.a === 0 ? "steady" : now * s.a > 0 ? "speeding up" : "slowing down"]]} />
      <div className="clab-g">
        <Plot w={360} h={230} x={[0, 8]} y={[-80, 80]} xt={[0, 2, 4, 6, 8]} yt={[-80, -40, 0, 40, 80]} fy={(q) => fix(q, 0)} xl="time (s)" yl="position (m)" title="Slope here = velocity">{(X, Y) => <><path d={curve((q) => (Math.abs(x(q)) > 80 ? NaN : x(q)), 0, 8, X, Y)} fill="none" stroke={BLUE} strokeWidth="3.5" />{Math.abs(x(T)) <= 80 && <circle cx={X(T)} cy={Y(x(T))} r="6" fill={RED} />}</>}</Plot>
        <Plot w={360} h={230} x={[0, 8]} y={[-35, 35]} xt={[0, 2, 4, 6, 8]} yt={[-30, -15, 0, 15, 30]} fy={(q) => fix(q, 0)} xl="time (s)" yl="velocity (m/s)" title="Shaded area = displacement">{(X, Y) => <><path d={`M${X(0)} ${Y(0)}${curve(v, 0, Math.max(T, 0.01), X, Y).replace("M", "L")}L${X(T)} ${Y(0)}Z`} fill={GOLD} opacity=".55" /><line x1={X(0)} x2={X(8)} y1={Y(0)} y2={Y(0)} stroke={GREY} /><path d={curve(v, 0, 8, X, Y)} fill="none" stroke={GREEN} strokeWidth="3.5" /><circle cx={X(T)} cy={Y(now)} r="6" fill={RED} /></>}</Plot>
      </div>
    </Lab>
  );
}

/* 3. Projectile */
function Projectile() {
  const [s, set] = useLab("projectile", { v: 20, a: 60, h: 0, shots: [], seen: {} });
  const vx = s.v * Math.cos(s.a * D), vy = s.v * Math.sin(s.a * D), T = (vy + Math.sqrt(vy * vy + 2 * G * s.h)) / G, R = vx * T, [t, go, clear] = useRun(T, 1.4);
  const P = (p) => { clear(); set(p); };
  const fire = () => {
    set((o) => {
      const seen = { ...o.seen }, prev = o.shots;
      if (o.h === 0 && prev.some((q) => q.h === 0 && q.v === o.v && q.a !== o.a && near(q.a + o.a, 90, 0.1) && o.a !== 45)) seen.twins = 1;
      if (o.h === 0 && o.a === 45 && prev.some((q) => q.h === 0 && q.v === o.v && q.a < 45) && prev.some((q) => q.h === 0 && q.v === o.v && q.a > 45)) seen.best = 1;
      if (o.a === 0 && o.h > 0 && prev.some((q) => q.a === 0 && q.h === o.h && q.v !== o.v)) seen.flat = 1;
      return { seen, shots: [...prev.slice(-4), { v: o.v, a: o.a, h: o.h, R, T }] };
    });
    go(T);
  };
  const path = (q, X, Y, end = q.T) => curve((x) => { const u = x / Math.max(q.v * Math.cos(q.a * D), 1e-6); return q.h + q.v * Math.sin(q.a * D) * u - 4.9 * u * u; }, 0, Math.max(0.01, q.v * Math.cos(q.a * D) * end), X, Y);
  const tt = t ?? 0, px = vx * tt, py = Math.max(0, s.h + vy * tt - 4.9 * tt * tt), last = s.shots[s.shots.length - 1];
  return (
    <Lab id="projectile" title="Launch day" intro="Pick a speed, an angle and a cliff height, then launch. Your last few shots stay on the graph so that you can compare them." missions={[
      ["On level ground, find two different angles that land in the same place (same speed).", !!s.seen.twins],
      ["Prove that 45° goes farthest on level ground: launch once below it, once above it, then at 45°.", !!s.seen.best],
      ["From a cliff at 0°, launch at two different speeds. Compare the times in the air.", !!s.seen.flat],
    ]}>
      <div className="clab-g">
        <div>
          <Slider label="Launch speed" show={`${s.v} m/s`} value={s.v} min={5} max={25} step={1} on={(v) => P({ v })} />
          <Slider label="Launch angle" show={`${s.a}°`} value={s.a} min={0} max={85} step={5} on={(a) => P({ a })} />
          <Slider label="Cliff height" show={`${s.h} m`} value={s.h} min={0} max={20} step={5} on={(h) => P({ h })} />
          <Go on={fire}>Launch</Go>
          <Out items={[["Sideways v₀", `${fix(vx, 1)} m/s`], ["Upward v₀", `${fix(vy, 1)} m/s`], ["Last time in air", last ? `${fix(last.T)} s` : "–"], ["Last distance", last ? `${fix(last.R, 1)} m` : "–"]]} />
          {say(!last ? "The red arrow is the horizontal velocity. The green one is the vertical velocity. Watch which one changes." : last.a === 0 && last.h > 0 ? `It fell for ${fix(last.T)} s, exactly as long as something you just dropped. The speed only decides how far it gets.` : last.a === 0 ? "Launched flat from ground level: it's already there. Try an angle or a cliff." : "The red arrow never changed. The green one shrank, went through zero at the top, and grew downward.")}
        </div>
        <Plot w={420} h={330} x={[0, 80]} y={[0, 56]} xt={[0, 20, 40, 60, 80]} yt={[0, 10, 20, 30, 40, 50]} xl="distance (m)" yl="height (m)">{(X, Y) => <>
          {s.h > 0 && <rect x={X(0) - 9} y={Y(s.h)} width="10" height={Y(0) - Y(s.h)} fill="#B9A98A" />}
          {s.shots.map((q, i) => <path key={i} d={path(q, X, Y, i === s.shots.length - 1 && t != null && q.v === s.v && q.a === s.a && q.h === s.h ? tt : q.T)} fill="none" stroke={i === s.shots.length - 1 ? BLUE : "#A9B8CC"} strokeWidth={i === s.shots.length - 1 ? 3.5 : 2} />)}
          <Arrow x={X(px)} y={Y(py)} dx={vx * 2.6} dy={0} c={RED} w={3.5} /><Arrow x={X(px)} y={Y(py)} dx={0} dy={-(vy - G * tt) * 2.6} c={GREEN} w={3.5} />
          <circle cx={X(px)} cy={Y(py)} r="7" fill={GOLD} stroke={INK} strokeWidth="1.5" />
        </>}</Plot>
      </div>
    </Lab>
  );
}

/* 4. Block on a ramp */
function Incline() {
  const [s, set] = useLab("incline", { q: 20, mu: 0.5, m: 10, seen: {} });
  const calc = (o) => { const N = o.m * G * Math.cos(o.q * D), pull = o.m * G * Math.sin(o.q * D), max = o.mu * N, slip = pull > max + 1e-9, f = slip ? 0.7 * max : pull; return { N, pull, max, slip, f, a: slip ? (pull - f) / o.m : 0 }; };
  const c = calc(s), put = (p) => set((o) => { const n = { ...o, ...p }, A = calc(o), B = calc(n), seen = { ...o.seen }; if (n.m !== o.m && A.slip && B.slip && near(A.a, B.a, 1e-9)) seen.mass = 1; return { ...p, seen }; });
  const k = 1.05, deg = -s.q, sc = (F) => (F / (s.m * G)) * 95 * k;
  return (
    <Lab id="incline" title="Will it slide?" intro="Tilt the ramp. Static friction matches the pull until it can't. After that, the block slides and the weaker kinetic friction takes over (here, 70% of the largest static friction)." missions={[
      ["With μₛ = 0.50, find the smallest whole angle at which it slides.", s.mu === 0.5 && s.q === 27],
      ["While it's sliding, change the mass. Check that the acceleration doesn't move.", !!s.seen.mass],
      ["Remove all of the friction and get an acceleration of 4.9 m/s².", s.mu === 0 && s.q === 30],
      ["Keep the block parked on a slope of at least 40°.", s.q >= 40 && !c.slip],
    ]}>
      <div className="clab-g">
        <div>
          <Slider label="Angle of the ramp" show={`${s.q}°`} value={s.q} min={0} max={50} step={1} on={(q) => put({ q })} />
          <Slider label="Grip, μₛ" show={fix(s.mu)} value={s.mu} min={0} max={1} step={0.05} on={(mu) => put({ mu: +mu.toFixed(2) })} />
          <Slider label="Mass" show={`${s.m} kg`} value={s.m} min={2} max={30} step={2} on={(m) => put({ m })} />
          <Out items={[["Pull, mg sin θ", `${fix(c.pull, 1)} N`], ["Largest static f", `${fix(c.max, 1)} N`], ["Friction now", `${fix(c.f, 1)} N`], ["Acceleration", `${fix(c.a)} m/s²`]]} />
          {say(s.q === 0 ? "Flat ramp: nothing is pulling it along, so friction has nothing to do." : !c.slip ? `Parked. Friction isn't at its maximum. It's exactly ${fix(c.f, 1)} N, because that's all it needs.` : s.mu === 0 ? "No friction at all, so a = g sin θ." : "Sliding! The mass is in the pull and in the friction, so it cancels.")}
        </div>
        <svg viewBox="0 0 380 330" role="img" aria-label={`Block on a ${s.q} degree ramp, ${c.slip ? "sliding" : "not sliding"}`}>
          <g transform={`rotate(${deg} 40 290)`}>
            <rect x="40" y="288" width="330" height="7" fill={INK} />
            <rect x="196" y="244" width="56" height="44" rx="4" fill={c.slip ? "#F6C8B8" : "#CFE0F6"} stroke={INK} strokeWidth="2" />
            <Arrow x={224} y={244} dx={0} dy={-sc(c.N)} c={GREEN} /><Arrow x={252} y={280} dx={sc(c.f)} dy={0} c={GOLD} w={5} /><Arrow x={196} y={262} dx={-sc(c.pull)} dy={0} c={RED} w={5} />
          </g>
          <line x1="40" x2="370" y1="292" y2="292" stroke={GREY} strokeWidth="2" />
          {(() => { const r = 184, h = 22, a = s.q * D, cx = 40 + r * Math.cos(a) - h * Math.sin(a), cy = 290 - r * Math.sin(a) - h * Math.cos(a); return <Arrow x={cx} y={cy} dx={0} dy={95} c={BLUE} t="mg" tx={20} ty={-14} />; })()}
          {[["normal force", GREEN], ["pull down the ramp", RED], ["friction", "#A87900"]].map(([t, col], i) => <text key={t} x="8" y={22 + i * 20} fontSize="14.5" fontWeight="800" fill={col}>{t}</text>)}
          <text x="372" y="322" textAnchor="end" fontSize="17" fontWeight="800" fill={c.slip ? RED : GREEN}>{c.slip ? "sliding" : "not moving"}</text>
        </svg>
      </div>
    </Lab>
  );
}

/* 5. Coaster energy */
function Coaster() {
  const [s, set] = useLab("coaster", { H: 30, h: 20, loss: 0, m: 500, x: 0, seen: {} }), [t, go, clear] = useRun(1, 0.22);
  const y = (x, o = s) => (x < 0.45 ? (o.H * (1 + Math.cos((Math.PI * x) / 0.45))) / 2 : x < 0.8 ? (o.h * (1 - Math.cos((2 * Math.PI * (x - 0.45)) / 0.35))) / 2 : 0);
  const heat = (x, o = s) => (o.H * o.loss * x * x) / 100, ke = (x, o = s) => o.H - heat(x, o) - y(x, o);
  const end = (o) => { for (let x = 0.01; x <= 1; x += 0.005) if (ke(x, o) <= 0) return x; return 1; };
  const stop = end(s), x = Math.min(t ?? s.x, stop), K = Math.max(0, ke(x)), v = Math.sqrt(2 * G * K), top = ke(0.625), over = stop === 1, P = (p) => { clear(); set({ ...p, x: p.x ?? 0 }); };
  const X = (q) => 14 + q * 392, Y = (q) => 200 - q * 4.1, E = (q) => fix((s.m * G * q) / 1000, 0);
  const track = Array.from({ length: 121 }, (_, i) => i / 120).map((q, i) => `${i ? "L" : "M"}${X(q).toFixed(1)} ${Y(y(q)).toFixed(1)}`).join("");
  return (
    <Lab id="coaster" title="Coaster accountant" intro="The car is let go from rest. The bars track where every joule is. Friction turns some of them into heat, and those don't come back." missions={[
      ["With no friction, get over the second hill at less than 5 m/s at the top.", s.loss === 0 && over && top > 0 && Math.sqrt(2 * G * top) < 5],
      ["Change only the mass and check the speed in the valley (put the car there both times).", !!s.seen.mass],
      ["Make the car fail to clear a second hill that's lower than the first.", s.h < s.H && !over],
      ["With at least 20% friction, get it over a hill of 15 m or more.", s.loss >= 20 && s.h >= 15 && over],
    ]}>
      <svg viewBox="0 0 420 216" role="img" aria-label={`Coaster car at height ${fix(y(x), 1)} meters going ${fix(v, 1)} meters per second`}>
        <line x1={X(0)} x2={X(1)} y1={Y(s.H)} y2={Y(s.H)} stroke={GOLD} strokeWidth="2" strokeDasharray="6 5" /><text x={X(1)} y={Y(s.H) - 6} textAnchor="end" fontSize="13" fontWeight="700" fill="#8A6500">starting height</text>
        <path d={`${track}L${X(1)} 210L${X(0)} 210Z`} fill="#EFEBDD" /><path d={track} fill="none" stroke={INK} strokeWidth="4" />
        <circle cx={X(x)} cy={Y(y(x)) - 9} r="9" fill={RED} stroke={INK} strokeWidth="2" />
      </svg>
      <div className="clab-r"><button type="button" className="go" onClick={() => { set({ x: 1 }); go(stop); }}>Let it go</button><button type="button" onClick={() => set((o) => { clear(); const seen = { ...o.seen }; if (o.loss === 0 && o.last && o.last.m !== o.m && o.last.H === o.H) seen.mass = 1; return { x: 0.45, last: { m: o.m, H: o.H }, seen }; })}>Put it in the valley</button></div>
      <div className="clab-g">
        <div>
          <Slider label="First hill" show={`${s.H} m`} value={s.H} min={10} max={45} step={1} on={(H) => P({ H })} />
          <Slider label="Second hill" show={`${s.h} m`} value={s.h} min={5} max={45} step={1} on={(h) => P({ h })} />
          <Slider label="Lost to friction by the end" show={`${s.loss}%`} value={s.loss} min={0} max={60} step={5} on={(loss) => P({ loss })} />
          <Slider label="Mass of the car" show={`${s.m} kg`} value={s.m} min={250} max={1000} step={250} on={(m) => { clear(); set({ m, x }); }} />
        </div>
        <div>
          {[["Height (mgh)", y(x), BLUE], ["Motion (½mv²)", K, GREEN], ["Heat", s.H - y(x) - K, RED]].map(([n, q, c]) => <div key={n} style={{ marginBottom: 9, fontWeight: 700, fontSize: 14.5 }}><div style={{ display: "flex", justifyContent: "space-between" }}><span>{n}</span><b style={{ color: c }}>{E(q)} kJ</b></div><div style={{ height: 14, background: "#EEF2F8", borderRadius: 7, overflow: "hidden" }}><div style={{ height: "100%", width: `${clamp((100 * q) / s.H, 0, 100)}%`, background: c }} /></div></div>)}
          <Out items={[["Total", `${E(s.H)} kJ`], ["Speed", `${fix(v, 1)} m/s`], ["Height", `${fix(y(x), 1)} m`]]} />
          {say(t != null && x >= stop - 0.001 && !over ? "Stuck. It ran out of energy before the top, so it would roll back." : over ? "It can clear the second hill. Mass changes every bar, but never the speed." : "This one won't make it over. Lower the second hill, raise the first, or cut the friction.")}
        </div>
      </div>
    </Lab>
  );
}

/* 6. Collisions */
function Collide() {
  const [s, set] = useLab("collide", { m: 2, M: 3, v: 4, V: 0, e: 1 }), [t, go, clear] = useRun(4, 1);
  const P = (p) => { clear(); set(p); }, tot = s.m + s.M, p = s.m * s.v + s.M * s.V;
  const hit = s.v > s.V, a = hit ? (p - s.M * s.e * (s.v - s.V)) / tot : s.v, b = hit ? (p + s.m * s.e * (s.v - s.V)) / tot : s.V;
  const K0 = 0.5 * s.m * s.v ** 2 + 0.5 * s.M * s.V ** 2, K1 = 0.5 * s.m * a ** 2 + 0.5 * s.M * b ** 2;
  const w1 = 30 + s.m * 5, w2 = 30 + s.M * 5, tc = 1.5, T = t ?? 0, k = 17, at = (u, w) => (T < tc ? u * (T - tc) : w * (T - tc)) * k, X1 = 210 - w1 + at(s.v, a), X2 = 210 + at(s.V, b), after = T >= tc;
  return (
    <Lab id="collide" title="Crash lab" intro="Two carts on a frictionless track. Choose masses, velocities and how bouncy they are. Before you press Crash, guess who goes where." missions={[
      ["Make the first cart stop dead and hand all of its motion to the second.", hit && s.e === 1 && s.m === s.M && s.V === 0 && s.v > 0],
      ["Make the first cart bounce backward off a cart that was sitting still.", hit && s.V === 0 && s.v > 0 && a < -0.01],
      ["Make a crash that destroys 100% of the kinetic energy.", hit && K0 > 0 && K1 < 1e-9],
      ["Knock a cart at rest up to more than 1.6 times the speed of the cart that hit it.", hit && s.V === 0 && s.v > 0 && b > 1.6 * s.v],
    ]}>
      <Pick label="Type of collision" value={s.e} on={(e) => P({ e })} options={[[1, "Elastic (perfect bounce)"], [0.5, "In between"], [0, "They stick"]]} />
      <svg viewBox="0 0 420 116" role="img" aria-label="Two carts on a track">
        <line x1="0" x2="420" y1="96" y2="96" stroke={INK} strokeWidth="3" />
        {[[X1, w1, s.m, BLUE, after ? a : s.v], [X2, w2, s.M, RED, after ? b : s.V]].map(([x, w, m, c, v], i) => <g key={i}><rect x={x} y={86 - 24 - m * 1.6} width={w} height={24 + m * 1.6} rx="4" fill={c} /><circle cx={x + 10} cy="90" r="6" fill={INK} /><circle cx={x + w - 10} cy="90" r="6" fill={INK} /><text x={x + w / 2} y="76" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">{m} kg</text><Arrow x={x + w / 2} y={22 + i * 12} dx={v * 11} dy={0} c={c} /></g>)}
        <text x="210" y="112" textAnchor="middle" fontSize="13" fontWeight="700" fill={GREY}>{t == null ? "ready" : after ? "after" : "before"}</text>
      </svg>
      <Go on={() => go()}>Crash</Go>
      <div className="clab-g">
        <div><Slider label="Blue cart, mass" show={`${s.m} kg`} value={s.m} min={1} max={10} step={1} on={(m) => P({ m })} /><Slider label="Blue cart, velocity" show={`${fix(s.v, 0)} m/s`} value={s.v} min={0} max={6} step={1} on={(v) => P({ v })} /></div>
        <div><Slider label="Red cart, mass" show={`${s.M} kg`} value={s.M} min={1} max={10} step={1} on={(M) => P({ M })} /><Slider label="Red cart, velocity" show={`${fix(s.V, 0)} m/s`} value={s.V} min={-6} max={3} step={1} on={(V) => P({ V })} /></div>
      </div>
      <Out items={[["Blue after", `${fix(a)} m/s`], ["Red after", `${fix(b)} m/s`], ["Momentum before", `${fix(p, 1)}`], ["Momentum after", `${fix(s.m * a + s.M * b, 1)}`], ["KE before", `${fix(K0, 1)} J`], ["KE after", `${fix(K1, 1)} J`]]} />
      {say(!hit ? "The blue cart isn't catching up, so nothing happens. Give it more speed than the red one." : s.e === 1 ? "Elastic: both rows match, momentum and kinetic energy." : `Momentum matches to the last digit. ${K0 ? fix((100 * (K0 - K1)) / K0, 0) : 0}% of the kinetic energy went into heat, noise and dents.`)}
    </Lab>
  );
}

/* 7. Car on a curve */
const ROAD = { dry: ["Dry", 0.85, "#5b6673"], wet: ["Wet", 0.5, "#46658a"], ice: ["Ice", 0.1, "#a9cbe6"] };
function CurveLab() {
  const [s, set] = useLab("curve", { v: 14, r: 45, k: "dry", seen: {} }), [t, go, clear] = useRun(3.2, 1);
  const mu = ROAD[s.k][1], M = 1200, need = (M * s.v ** 2) / s.r, max = mu * M * G, ok = need <= max, lim = Math.sqrt(mu * G * s.r);
  const P = (p) => { clear(); set((o) => { const n = { ...o, ...p }, seen = { ...o.seen, [`${n.r}|${n.v}`]: 1, [`${o.r}|${o.v}`]: 1 }; return { ...p, seen }; }); };
  const dbl = Object.keys(s.seen).some((k) => { const [r, v] = k.split("|"); return s.seen[`${r}|${2 * v}`]; });
  const R = 90 + s.r * 0.75, cx = 40, cy = 300, u = clamp((t ?? 0) / 3.2, 0, 1), th0 = 6, slip = 40;
  const pos = (q) => { const travel = q * 84; if (ok || travel < slip) { const a = (th0 + travel) * D; return [cx + R * Math.cos(a), cy - R * Math.sin(a), a]; } const a = (th0 + slip) * D, d = (travel - slip) * D * R * 1.15; return [cx + R * Math.cos(a) - d * Math.sin(a), cy - R * Math.sin(a) - d * Math.cos(a), a]; };
  const [x, y, a] = pos(t == null ? 0.25 : u), ux = Math.cos(a), uy = -Math.sin(a), f = Math.min(need, max);
  return (
    <Lab id="curve" title="Hold the road" intro="Seen from above: a 1200 kg car on a flat curve. The tires can supply only so much friction. Ask for more and the car does what Newton said it would." missions={[
      ["On ice with a radius of 45 m, find the fastest half-step of speed that still holds.", s.k === "ice" && s.r === 45 && ok && lim - s.v < 0.5],
      ["Try some speed, then exactly double it on the same curve. Compare the force needed.", dbl],
      ["Hold a wet curve at 25 m/s or more.", s.k === "wet" && s.v >= 25 && ok],
    ]}>
      <Pick label="Road surface" value={s.k} on={(k) => P({ k })} options={Object.entries(ROAD).map(([k, v]) => [k, `${v[0]} (μₛ ${v[1]})`])} />
      <div className="clab-g">
        <div>
          <Slider label="Speed" show={`${fix(s.v, 1)} m/s (${Math.round(s.v * 2.237)} mph)`} value={s.v} min={3} max={36} step={0.5} on={(v) => P({ v })} />
          <Slider label="Radius of the curve" show={`${s.r} m`} value={s.r} min={20} max={170} step={5} on={(r) => P({ r })} />
          <Go on={() => go()}>Drive the curve</Go>
          <Out items={[["Force needed, mv²/r", `${fix(need, 0)} N`], ["Most friction, μₛmg", `${fix(max, 0)} N`], ["Limit, √(μₛgr)", `${fix(lim, 1)} m/s`]]} />
          {say(ok ? `Friction supplies the ${fix(need, 0)} N, pointing at the center. It's static friction, because the tires grip.` : "It needs more than the tires can give. Watch it leave: not outward, just straighter than the road.")}
        </div>
        <svg viewBox="0 0 340 320" role="img" aria-label={ok ? "Car follows the curve" : "Car slides off the curve"}>
          <defs><clipPath id="cl-curve"><rect width="340" height="320" rx="12" /></clipPath></defs>
          <g clipPath="url(#cl-curve)"><rect width="340" height="320" fill="#E4EFDC" /><circle cx={cx} cy={cy} r={R} fill="none" stroke={ROAD[s.k][2]} strokeWidth="38" /><circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="10 9" />
            <circle cx={cx} cy={cy} r="5" fill={INK} /><text x={cx + 10} y={cy - 8} fontSize="13.5" fontWeight="800" fill={INK}>center</text>
            <Arrow x={x} y={y} dx={-ux * clamp(f / 130, 14, 78)} dy={-uy * clamp(f / 130, 14, 78)} c={RED} w={4.5} /><Arrow x={x} y={y} dx={-Math.sin(a) * (22 + s.v * 1.5)} dy={-Math.cos(a) * (22 + s.v * 1.5)} c={BLUE} w={4} />
            <g transform={`translate(${x} ${y}) rotate(${-a / D})`}><rect x="-9" y="-16" width="18" height="32" rx="5" fill={GOLD} stroke={INK} strokeWidth="1.8" /><rect x="-6" y="-9" width="12" height="8" rx="2" fill="#fff" /></g>
            <text x="330" y="22" textAnchor="end" fontSize="13.5" fontWeight="800" fill={BLUE}>velocity</text><text x="330" y="40" textAnchor="end" fontSize="13.5" fontWeight="800" fill={RED}>friction</text></g>
        </svg>
      </div>
    </Lab>
  );
}

/* 8. Seesaw */
function Seesaw() {
  const [s, set] = useLab("seesaw", { m: 30, d: 2, M: 50, D: 2 });
  const A = s.m * G * s.d, B = s.M * G * s.D, net = A - B, bal = near(A, B, 0.01), tilt = bal ? 0 : clamp(-net / 60, -11, 11) || 0, k = 58;
  const tl = bal ? 0 : Math.sign(tilt) * Math.max(3, Math.abs(tilt));
  const kid = (side, m, d, c) => { const h = 22 + m * 0.42, w = 18 + m * 0.2; return <g transform={`translate(${200 + side * d * k} 150)`}><rect x={-w / 2} y={-h - 5} width={w} height={h} rx="7" fill={c} stroke={INK} strokeWidth="2" /><circle cx="0" cy={-h - 15} r="11" fill="#F2D5B5" stroke={INK} strokeWidth="2" /><text x="0" y={-h / 2 + 1} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#fff">{m}</text></g>; };
  return (
    <Lab id="seesaw" title="Seesaw negotiator" intro="Two riders, one seesaw. What matters is force × distance from the pivot, so a small rider can win against a big one." missions={[
      ["Balance two riders with different masses.", bal && s.m !== s.M],
      ["Balance a rider against one who is at least 3 times as heavy.", bal && Math.max(s.m, s.M) >= 3 * Math.min(s.m, s.M)],
      ["Make the lighter rider's side go down.", (net > 0.01 && s.m < s.M) || (net < -0.01 && s.M < s.m)],
    ]}>
      <svg viewBox="0 0 400 220" role="img" aria-label={bal ? "Seesaw is balanced" : net > 0 ? "Left side is down" : "Right side is down"}>
        <path d="M200 157L176 206H224Z" fill="#D9DDE3" stroke={INK} strokeWidth="2" /><line x1="10" x2="390" y1="207" y2="207" stroke={INK} strokeWidth="3" />
        <g transform={`rotate(${tl} 200 156)`} style={{ transition: "transform .3s" }}><rect x="14" y="146" width="372" height="10" rx="4" fill="#C9A66B" stroke={INK} strokeWidth="1.8" />{[-3, -2, -1, 1, 2, 3].map((q) => <line key={q} x1={200 + q * k} x2={200 + q * k} y1="147" y2="155" stroke={INK} />)}{kid(-1, s.m, s.d, BLUE)}{kid(1, s.M, s.D, RED)}</g>
        {bal && <text x="200" y="30" textAnchor="middle" fontSize="18" fontWeight="800" fill={GREEN}>balanced</text>}
      </svg>
      <div className="clab-g">
        <div><Slider label="Left rider, mass" show={`${s.m} kg`} value={s.m} min={10} max={90} step={5} on={(m) => set({ m })} /><Slider label="Left rider, distance" show={`${fix(s.d, 1)} m`} value={s.d} min={0.5} max={3} step={0.1} on={(d) => set({ d: +d.toFixed(1) })} /></div>
        <div><Slider label="Right rider, mass" show={`${s.M} kg`} value={s.M} min={10} max={90} step={5} on={(M) => set({ M })} /><Slider label="Right rider, distance" show={`${fix(s.D, 1)} m`} value={s.D} min={0.5} max={3} step={0.1} on={(q) => set({ D: +q.toFixed(1) })} /></div>
      </div>
      <Out items={[["Left torque (+)", `${fix(A, 0)} N·m`], ["Right torque (−)", `${fix(B, 0)} N·m`], ["Net torque", bal ? "0" : `${fix(net, 0)} N·m`]]} />
      {say(bal ? `Balanced: ${s.m} × ${fix(s.d, 1)} = ${s.M} × ${fix(s.D, 1)}. The g cancels, so you can use the masses.` : `${net > 0 ? "Left" : "Right"} side wins. To balance it, make mass × distance match: ${fix(s.m * s.d, 0)} on the left and ${fix(s.M * s.D, 0)} on the right.`)}
    </Lab>
  );
}

/* 9. Spring and pendulum */
const PLANET = { earth: ["Earth", 9.8], moon: ["Moon", 1.62], jupiter: ["Jupiter", 24.8] };
function Oscillator() {
  const [s, set] = useLab("oscillator", { k: "spring", A: 0.6, m: 1, K: 20, L: 1, p: "earth", seen: {} }), [clock, go, clear] = useRun(600, 1);
  const per = (o) => (o.k === "spring" ? 2 * Math.PI * Math.sqrt(o.m / o.K) : 2 * Math.PI * Math.sqrt(o.L / PLANET[o.p][1])), T = per(s), t = clock ?? 0, u = Math.cos((2 * Math.PI * t) / T), running = clock != null;
  const put = (p) => set((o) => { const seen = { ...o.seen }; if (p.A && p.A !== o.A) seen.amp = 1; if (p.p === "moon") seen.moon = o.k === "pend" ? 1 : seen.moon; return { ...p, seen }; });
  const spr = s.k === "spring", len = 120 + 90 * s.A * u, th = 0.3 * s.A * u, Lp = 60 + 95 * Math.sqrt(s.L / 2);
  const coil = Array.from({ length: 21 }, (_, i) => `${i ? "L" : "M"}${110 + (i === 0 || i === 20 ? 0 : i % 2 ? 13 : -13)} ${16 + (i * (len - 16)) / 20}`).join("");
  return (
    <Lab id="oscillator" title="Keep the beat" intro="Start the clock and change one thing at a time. Look for what the period ignores." missions={[
      ["Change how far you pull it. Check that the period doesn't move.", !!s.seen.amp],
      ["Tune the spring to a period between 0.98 and 1.02 s.", spr && T >= 0.98 && T <= 1.02],
      ["Build a pendulum on Earth with a period of 2.0 s.", !spr && s.p === "earth" && near(T, 2, 0.05)],
      ["Take a pendulum to the Moon.", !!s.seen.moon],
    ]}>
      <div className="clab-r"><button type="button" aria-pressed={spr} onClick={() => put({ k: "spring" })}>Spring</button><button type="button" aria-pressed={!spr} onClick={() => put({ k: "pend" })}>Pendulum</button><button type="button" className="go" onClick={() => (running ? clear() : go(600))}>{running ? "Stop" : "Start"}</button></div>
      <div className="clab-g">
        <div>
          <Slider label="How far you pull it (amplitude)" show={spr ? `${fix(s.A * 10, 0)} cm` : `${fix(0.3 * s.A / D, 0)}°`} value={s.A} min={0.2} max={1} step={0.1} on={(A) => put({ A: +A.toFixed(1) })} />
          {spr ? <><Slider label="Mass" show={`${fix(s.m)} kg`} value={s.m} min={0.25} max={4} step={0.25} on={(m) => put({ m })} /><Slider label="Spring stiffness, k" show={`${s.K} N/m`} value={s.K} min={5} max={80} step={1} on={(K) => put({ K })} /></>
            : <><Slider label="Length" show={`${fix(s.L)} m`} value={s.L} min={0.1} max={2} step={0.05} on={(L) => put({ L: +L.toFixed(2) })} /><Pick label="Place" value={s.p} on={(p) => put({ p })} options={Object.entries(PLANET).map(([k, v]) => [k, v[0]])} /></>}
          <Out items={[["Period", `${fix(T)} s`], ["Frequency", `${fix(1 / T)} Hz`], ["Cycles so far", running ? fix(Math.floor(t / T), 0) : "–"]]} />
          {say(spr ? "T = 2π√(m/k). More mass is slower. More stiffness is faster. The pull isn't in the formula at all." : "T = 2π√(L/g). There's no mass slider, because it wouldn't do anything.")}
        </div>
        <svg viewBox="0 0 360 260" role="img" aria-label={spr ? "Mass bouncing on a spring, with its position graph" : "Swinging pendulum, with its position graph"}>
          <rect x="50" y="6" width="120" height="9" fill={GREY} />
          {spr ? <><path d={coil} fill="none" stroke={INK} strokeWidth="2.5" /><rect x={110 - 14 - s.m * 3} y={len} width={28 + s.m * 6} height={24 + s.m * 3} rx="4" fill={BLUE} stroke={INK} strokeWidth="2" /></> : <><line x1="110" y1="15" x2={110 + Lp * Math.sin(th)} y2={15 + Lp * Math.cos(th)} stroke={INK} strokeWidth="2.5" /><circle cx={110 + Lp * Math.sin(th)} cy={15 + Lp * Math.cos(th)} r="15" fill={RED} stroke={INK} strokeWidth="2" /></>}
          <text x="275" y="22" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={INK}>last 4 seconds</text><line x1="200" x2="350" y1="120" y2="120" stroke="#C9D3E2" />
          <path d={Array.from({ length: 121 }, (_, i) => { const q = t - 4 + (i * 4) / 120; return `${i ? "L" : "M"}${200 + i * 1.25} ${(120 - 74 * s.A * (q < 0 ? 1 : Math.cos((2 * Math.PI * q) / T))).toFixed(1)}`; }).join("")} fill="none" stroke={spr ? BLUE : RED} strokeWidth="3" /><circle cx="350" cy={120 - 74 * s.A * u} r="5" fill={GOLD} stroke={INK} />
        </svg>
      </div>
    </Lab>
  );
}

/* 10. Float or sink */
const FLUID = { oil: ["Olive oil", 920, "#F3E3A3"], water: ["Fresh water", 1000, "#CFE3F7"], sea: ["Seawater", 1025, "#B8D6EE"], hg: ["Mercury", 13600, "#C9CDD3"] };
const KNOWN = [[240, "cork"], [650, "oak"], [920, "ice"], [1010, "a person, lungs mostly empty"], [2700, "aluminum"]];
function Float() {
  const [s, set] = useLab("float", { rho: 650, f: "water", V: 5 });
  const [, rf, col] = FLUID[s.f], frac = Math.min(1, s.rho / rf), sink = s.rho > rf, hover = s.rho === rf, W = (s.rho * s.V * G) / 1000, B = (rf * s.V * frac * G) / 1000, size = 46 + s.V * 5, top = 96;
  const y = sink ? 262 - size : hover ? 150 : top - size * (1 - frac), Fk = 78 / Math.max(W, 1), like = KNOWN.find(([r]) => near(r, s.rho, 20));
  return (
    <Lab id="float" title="Sink or swim" intro="Set the density of a block and choose what to drop it in. The volume is up to you, but watch whether it matters." missions={[
      ["Make a block float exactly half under in fresh water.", s.f === "water" && s.rho === 500],
      ["Make a block that sinks in fresh water, then find a fluid in which the same block floats high (less than 25% under).", s.rho > 1000 && !sink && frac < 0.25],
      ["Make a block that floats in seawater, but would sink in fresh water.", s.f === "sea" && s.rho > 1000 && s.rho <= 1025],
      ["Get a buoyant force of more than 90 N on a block that sinks.", sink && B > 90],
    ]}>
      <Pick label="Fluid" value={s.f} on={(f) => set({ f })} options={Object.entries(FLUID).map(([k, v]) => [k, v[0]])} />
      <div className="clab-g">
        <div>
          <Slider label="Density of the block" show={`${s.rho} kg/m³`} value={s.rho} min={100} max={3000} step={10} on={(rho) => set({ rho })} />
          <Slider label="Volume of the block" show={`${s.V} L`} value={s.V} min={1} max={10} step={1} on={(V) => set({ V })} />
          <Out items={[["Fluid density", `${rf}`], ["Under the surface", `${fix(frac * 100, 0)}%`], ["Weight", `${fix(W, 1)} N`], ["Buoyant force", `${fix(B, 1)} N`]]} />
          {say(`${like ? `That's about the density of ${like[1]}. ` : ""}${sink ? `It sinks: the most the fluid can push is ${fix(B, 1)} N, and the block weighs ${fix(W, 1)} N.` : hover ? "Equal densities. It hovers wherever you leave it." : `It floats, and settles where the two forces match. Fraction under = ${s.rho} ÷ ${rf}. The volume doesn't change that.`}`)}
        </div>
        <svg viewBox="0 0 360 290" role="img" aria-label={sink ? "Block on the bottom" : `Block floating with ${fix(frac * 100, 0)} percent under`}>
          <rect x="30" y={top} width="300" height="168" fill={col} />
          <rect x={180 - size / 2} y={y} width={size} height={size} rx="5" fill="#D8A25E" stroke={INK} strokeWidth="2.2" style={{ transition: "y .35s" }} />
          <rect x="30" y={top} width="300" height="168" fill={col} opacity=".42" />
          <path d="M30 60V264H330V60" fill="none" stroke={INK} strokeWidth="3.5" />
          <Arrow x={150} y={y + size / 2} dx={0} dy={-Fk * B} c={BLUE} w={5} /><Arrow x={210} y={y + size / 2} dx={0} dy={Math.min(78, 282 - y - size / 2)} c={RED} w={5} />
          <text x="40" y="24" fontSize="14.5" fontWeight="800" fill={BLUE}>buoyant force</text><text x="322" y="24" textAnchor="end" fontSize="14.5" fontWeight="800" fill={RED}>weight</text>
        </svg>
      </div>
    </Lab>
  );
}

/* 11. Mixing hot and cold */
const HOT = { water: ["Hot water", 4186, "#E57A5B", 95], al: ["Aluminum", 900, "#C4CBD4", 200], fe: ["Iron", 448, "#7d7772", 200], pb: ["Lead", 128, "#566070", 200] };
function Mix() {
  const [s, set] = useLab("mix", { k: "fe", m: 0.5, T: 90, M: 0.5, C: 20, seen: {} });
  const calc = (o) => { const c = HOT[o.k][1]; return (o.m * c * o.T + o.M * 4186 * o.C) / (o.m * c + o.M * 4186); };
  const F = calc(s), [n, c, col, hi] = HOT[s.k], Q = (s.m * c * (s.T - F)) / 1000;
  const put = (p) => set((o) => { const nx = { ...o, ...p }; if (nx.T > HOT[nx.k][3]) nx.T = HOT[nx.k][3]; const same = `${nx.m}|${nx.T}|${nx.M}|${nx.C}`, was = `${o.m}|${o.T}|${o.M}|${o.C}`, seen = { ...o.seen, [`${o.k}|${was}`]: 1, [`${nx.k}|${same}`]: 1 }; return { ...nx, seen }; });
  const cmp = Object.keys(s.seen).some((k) => k.startsWith("al|") && s.seen[`pb${k.slice(2)}`]);
  const H = (T) => 236 - (T / 200) * 206;
  return (
    <Lab id="mix" title="Hot meets cold" intro="Drop something hot in cool water in an insulated cup. Heat lost equals heat gained, so guess the final temperature before you look." missions={[
      ["Mix hot and cold water so that the result is the exact average of the two.", s.k === "water" && s.m === s.M && s.T > s.C],
      ["Swap aluminum for lead without touching anything else. See which one warms the water more.", cmp],
      ["Use metal at 200 °C, at least 0.5 kg of it, and still warm the water by less than 3 °C.", s.k !== "water" && s.T === 200 && s.m >= 0.5 && F - s.C < 3],
      ["Make a bath at 36 to 38 °C using hot water.", s.k === "water" && F >= 36 && F <= 38],
    ]}>
      <Pick label="Hot object" value={s.k} on={(k) => put({ k })} options={Object.entries(HOT).map(([k, v]) => [k, v[0]])} />
      <div className="clab-g">
        <div>
          <Slider label={`${n}: mass`} show={`${fix(s.m, 1)} kg`} value={s.m} min={0.1} max={2} step={0.1} on={(m) => put({ m: +m.toFixed(1) })} />
          <Slider label={`${n}: temperature`} show={`${s.T} °C`} value={s.T} min={40} max={hi} step={5} on={(T) => put({ T })} />
          <Slider label="Cool water: mass" show={`${fix(s.M, 1)} kg`} value={s.M} min={0.1} max={2} step={0.1} on={(M) => put({ M: +M.toFixed(1) })} />
          <Slider label="Cool water: temperature" show={`${s.C} °C`} value={s.C} min={5} max={35} step={5} on={(C) => put({ C })} />
        </div>
        <svg viewBox="0 0 340 262" role="img" aria-label={`Hot at ${s.T}, cold at ${s.C}, final temperature ${fix(F, 1)} degrees Celsius`}>
          {[0, 50, 100, 150, 200].map((T) => <g key={T}><line x1="46" x2="330" y1={H(T)} y2={H(T)} stroke="#E4EAF2" /><text x="40" y={H(T) + 5} textAnchor="end" fontSize="13" fill="#4d5b6c">{T}</text></g>)}
          <text x="46" y="16" fontSize="13" fontWeight="700" fill={INK}>°C</text>
          {[[66, s.T, col, n], [156, F, GOLD, "together"], [246, s.C, "#7DB3EE", "cool water"]].map(([x, T, c2, l]) => <g key={x}><rect x={x} y={H(T)} width="70" height={236 - H(T)} rx="4" fill={c2} /><text x={x + 35} y={H(T) - 7} textAnchor="middle" fontSize="15" fontWeight="800" fill={INK}>{fix(T, 1)}</text><text x={x + 35} y="255" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={INK}>{l}</text></g>)}
        </svg>
      </div>
      <Out items={[["Final temperature", `${fix(F, 1)} °C`], ["Heat that moved", `${fix(Q, 1)} kJ`], ["Hot side changed", `${fix(s.T - F, 1)} °C`], ["Water changed", `${fix(F - s.C, 1)} °C`]]} />
      {say(s.k === "water" ? (s.m === s.M ? "Same substance and same mass: straight average." : "Same substance, so the bigger mass pulls the answer toward itself.") : `The same ${fix(Q, 1)} kJ left the metal and entered the water. The metal's temperature moved much more, because its specific heat is only ${c}.${s.T > 100 ? " (Real metal this hot would boil off a little water. We're ignoring that.)" : ""}`)}
    </Lab>
  );
}

export const LABS = { triangle: Triangle, motion: Motion, projectile: Projectile, incline: Incline, coaster: Coaster, collide: Collide, curve: CurveLab, seesaw: Seesaw, oscillator: Oscillator, float: Float, mix: Mix };
export { Arrow, useRun, Go, say, near, clamp };
