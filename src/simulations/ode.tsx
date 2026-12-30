import { useState, type PointerEvent } from "react";
import type { Lang } from "./../latex";

const X = (x: number) => 320 + 72 * x;
const Y = (y: number) => 224 - 64 * y;
const ticks = [-3, -2, -1, 0, 1, 2, 3];
const fmt = (n: number) => String(+n.toFixed(4)).replace("-", "−");
const snap = (n: number, limit: number) =>
  Math.max(-limit, Math.min(limit, Math.round(n * 10) / 10));

function curve(x0: number, y0: number) {
  return Array.from({ length: 481 }, (_, i) => {
    const x = i / 60 - 4;
    const y = x - 1 + (y0 - x0 + 1) * Math.exp(x0 - x);
    return (i ? "L" : "M") + X(x).toFixed(2) + " " + Y(y).toFixed(2);
  }).join("");
}

const family = [-4, -2, -1, -0.5, 0, 0.5, 1, 2, 4, 8, 16, 32].map((c) =>
  curve(0, c - 1),
);
const field = Array.from({ length: 15 * 11 }, (_, i) => {
  const x = ((i % 15) - 7) / 2,
    y = (Math.floor(i / 15) - 5) / 2;
  const angle = Math.atan2(-64 * (x - y), 72);
  const dx = 10 * Math.cos(angle),
    dy = 10 * Math.sin(angle);
  return "M" + (X(x) - dx) + " " + (Y(y) - dy) + "l" + 2 * dx + " " + 2 * dy;
}).join("");

export default function Ode({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const [[x, y], setPoint] = useState([0, 1]);
  const [showField, setField] = useState(true);
  const [showFamily, setFamily] = useState(true);
  const c = (y - x + 1) * Math.exp(x);
  const label = "y(" + fmt(x) + ") = " + fmt(y);
  function move(e: PointerEvent<SVGSVGElement>) {
    const matrix = e.currentTarget.getScreenCTM();
    if (!matrix) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(
      matrix.inverse(),
    );
    setPoint([snap((p.x - 320) / 72, 3.8), snap((224 - p.y) / 64, 2.8)]);
  }
  return (
    <figure className="ode" id="ode">
      <div className="fr">
        <div className="equation">y′ = x − y　 ·　 {label}</div>
        <svg
          viewBox="0 0 640 448"
          role="img"
          aria-label={
            es
              ? "Campo de pendientes y solución particular"
              : "Slope field and particular solution"
          }
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            move(e);
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e);
          }}
        >
          <defs>
            <clipPath id="plotArea">
              <rect x="32" y="32" width="576" height="384" />
            </clipPath>
          </defs>
          {ticks.map((t) => (
            <g key={t}>
              <path
                d={`M${X(t)} 32V416 M32 ${Y(t)}H608`}
                stroke={t ? "var(--ln)" : "var(--dim)"}
              />
              <text x={X(t)} y="438">
                {t}
              </text>
              <text x="15" y={Y(t) + 5}>
                {t}
              </text>
            </g>
          ))}
          <text x="624" y="229">
            x
          </text>
          <text x="320" y="20">
            y
          </text>
          <g clipPath="url(#plotArea)" fill="none">
            {showField && (
              <path d={field} stroke="var(--dim)" strokeWidth="1.6" />
            )}
            {showFamily &&
              family.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  stroke="var(--fg)"
                  opacity=".32"
                  strokeDasharray="5 4"
                />
              ))}
            <path d={curve(x, y)} stroke="var(--ac)" strokeWidth="3.5" />
            <circle
              cx={X(x)}
              cy={Y(y)}
              r="8"
              stroke="var(--fg)"
              strokeWidth="2"
              fill="var(--ac)"
            />
          </g>
        </svg>
        <div className="ode-controls">
          <label>
            x₀{" "}
            <input
              type="range"
              min="-3.8"
              max="3.8"
              step="0.1"
              value={x}
              onChange={(e) => setPoint([+e.target.value, y])}
            />{" "}
            {fmt(x)}
          </label>
          <label>
            y₀{" "}
            <input
              type="range"
              min="-2.8"
              max="2.8"
              step="0.1"
              value={y}
              onChange={(e) => setPoint([x, +e.target.value])}
            />{" "}
            {fmt(y)}
          </label>
          <label>
            <input
              type="checkbox"
              checked={showField}
              onChange={() => setField(!showField)}
            />{" "}
            {es ? "Pendientes" : "Slope field"}
          </label>
          <label>
            <input
              type="checkbox"
              checked={showFamily}
              onChange={() => setFamily(!showFamily)}
            />{" "}
            {es ? "Familia de soluciones" : "Solution family"}
          </label>
          <button onClick={() => setPoint([0, 1])}>
            {es ? "Restablecer punto" : "Reset point"}
          </button>
        </div>
        <div className="steps">
          <div>
            {es ? "Solución general" : "General solution"}　 y = x − 1 + Ce⁻ˣ
          </div>
          <div>
            C = (y₀ − x₀ + 1)e<sup>x₀</sup>{" "}
            {x === 0 || +c.toFixed(4) === 0 ? "=" : "≈"} {fmt(c)}
          </div>
          <output>
            y(x) {x === 0 || +c.toFixed(4) === 0 ? "=" : "≈"} x − 1{" "}
            {+c.toFixed(4) !== 0 &&
              (c < 0 ? "− " : "+ ") + fmt(Math.abs(c)) + "e⁻ˣ"}
          </output>
        </div>
      </div>
      <figcaption>
        {es
          ? "Arrastra el punto para fijar la condición inicial. La curva dorada es la única solución que pasa por él. Prueba con y(0) = −1 y observa qué ocurre cuando C se anula."
          : "Drag the point to set the initial condition. The gold curve is the unique solution through it. Try y(0) = −1 and watch what happens when C vanishes."}
      </figcaption>
    </figure>
  );
}
