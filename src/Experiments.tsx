import { useState } from "react";
import type { Lang } from "./latex";
import "./experiments.css";

type Props = { lang: Lang };
const pi = Math.PI;
const points = (n: number, fn: (i: number) => string) =>
  Array.from({ length: n + 1 }, (_, i) => fn(i)).join(" ");

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  change,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  change: (n: number) => void;
}) {
  return (
    <label>
      {label}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => change(e.target.valueAsNumber)}
      />
      <output>{value}</output>
    </label>
  );
}

export function Trapezoids({ lang }: Props) {
  const es = lang === "es";
  const [n, setN] = useState(5);
  const h = pi / n;
  const f = (i: number) => Math.sin(i * h);
  const x = (i: number) => 34 + (532 * i) / n;
  const y = (i: number) => 220 - 176 * f(i);
  const area = Array.from(
    { length: n },
    (_, i) => (h * (f(i) + f(i + 1))) / 2,
  ).reduce((a, b) => a + b, 0);
  return (
    <figure className="experiment">
      <div className="fr">
        <div>
          ∫<sub>0</sub>
          <sup>π</sup> sin(x) dx = 2
        </div>
        <svg
          viewBox="0 0 600 254"
          role="img"
          aria-label={
            es
              ? "Trapecios bajo la curva seno"
              : "Trapezoids under the sine curve"
          }
        >
          <path className="axes" d="M34 18V220H578 M34 44H566" />
          <text x="16" y="50">
            1
          </text>
          <text x="34" y="244">
            0
          </text>
          <text x="300" y="244">
            π/2
          </text>
          <text x="566" y="244">
            π
          </text>
          {Array.from({ length: n }, (_, i) => (
            <path
              key={i}
              className="trap"
              d={`M${x(i)} 220 V${y(i)} L${x(i + 1)} ${y(i + 1)} V220 Z`}
            />
          ))}
          <polyline
            className="exact"
            points={points(
              300,
              (i) => x((n * i) / 300) + "," + y((n * i) / 300),
            )}
          />
          {Array.from({ length: n + 1 }, (_, i) => (
            <circle key={i} cx={x(i)} cy={y(i)} r="3" fill="var(--ac)" />
          ))}
        </svg>
        <Slider
          label={es ? "Intervalos" : "Intervals"}
          value={n}
          min={1}
          max={64}
          change={setN}
        />
        <div className="result">
          Tₙ = {area.toFixed(6)}　 ·　{" "}
          {es ? "Error absoluto" : "Absolute error"} ={" "}
          {Math.abs(2 - area).toFixed(6)}
        </div>
      </div>
      <figcaption>
        {es
          ? "Duplica los intervalos de 4 a 8 y luego a 16. El error se reduce aproximadamente a la cuarta parte en cada paso."
          : "Double the intervals from 4 to 8 and then 16. The error falls to about a quarter at each step."}{" "}
        <a href="#/posts/trapezoidal-integral-rule-using-c++">
          {es ? "Leer el artículo en C++" : "Read the C++ article"} →
        </a>
      </figcaption>
    </figure>
  );
}

export function Fourier({ lang }: Props) {
  const es = lang === "es";
  const [n, setN] = useState(4);
  const wave = points(1200, (i) => {
    const t = (i / 300 - 2) * pi;
    let s = 0;
    for (let k = 1; k < 2 * n; k += 2) s += Math.sin(k * t) / k;
    return 30 + i * 0.45 + "," + (136 - (320 * s) / pi).toFixed(2);
  });
  return (
    <figure className="experiment">
      <div className="fr">
        <div>
          Sₙ(x) = (4/π) ∑<sub>k = 1, 3, …, 2n−1</sub> sin(kx)/k
        </div>
        <svg
          viewBox="0 0 600 278"
          role="img"
          aria-label={
            es
              ? "Aproximación de una onda cuadrada"
              : "Square wave approximation"
          }
        >
          <path className="axes" d="M20 136H580 M300 16V244" />
          <path
            className="exact"
            strokeDasharray="5 5"
            d="M30 56H165V216H300V56H435V216H570"
          />
          <polyline className="approx" points={wave} />
          {["−2π", "−π", "0", "π", "2π"].map((v, i) => (
            <text key={v} x={30 + i * 135} y="266">
              {v}
            </text>
          ))}
        </svg>
        <Slider
          label={es ? "Armónicos impares" : "Odd harmonics"}
          value={n}
          min={1}
          max={40}
          change={setN}
        />
      </div>
      <figcaption>
        {es
          ? "Empieza con un solo seno. Al sumar armónicos, la curva dorada se aproxima a la onda cuadrada. Los picos junto a los saltos se estrechan, pero persisten. Es el fenómeno de Gibbs."
          : "Start with one sine wave. As you add harmonics, the gold curve approaches the square wave. The peaks near each jump narrow but persist. This is the Gibbs phenomenon."}
      </figcaption>
    </figure>
  );
}

export function Logistic({ lang }: Props) {
  const es = lang === "es";
  const [r, setR] = useState(3.2);
  const [initial, setInitial] = useState(0.21);
  const orbit = [initial];
  for (let i = 0; i < 80; i++) orbit.push(r * orbit[i] * (1 - orbit[i]));
  const presets = [2.8, 3.2, 3.5, 3.9];
  return (
    <figure className="experiment">
      <div className="fr">
        <div>xₙ₊₁ = r xₙ (1 − xₙ)</div>
        <svg
          viewBox="0 0 600 264"
          role="img"
          aria-label={
            es
              ? "Evolución de la población normalizada"
              : "Normalized population over time"
          }
        >
          <path className="axes" d="M40 20H568 M40 120H568 M40 20V220H568" />
          {[0, 0.5, 1].map((v) => (
            <text key={v} x="17" y={225 - 200 * v}>
              {v}
            </text>
          ))}
          {[0, 20, 40, 60, 80].map((i) => (
            <text key={i} x={40 + 6.6 * i} y="246">
              {i}
            </text>
          ))}
          <polyline
            className="approx"
            points={points(
              80,
              (i) => 40 + 6.6 * i + "," + (220 - 200 * orbit[i]),
            )}
          />
          {orbit.map((v, i) => (
            <circle
              key={i}
              cx={40 + 6.6 * i}
              cy={220 - 200 * v}
              r="2.4"
              fill="var(--fg)"
            />
          ))}
        </svg>
        <Slider
          label="r"
          value={r}
          min={0}
          max={4}
          step={0.001}
          change={setR}
        />
        <Slider
          label="x₀"
          value={initial}
          min={0.01}
          max={0.99}
          step={0.01}
          change={setInitial}
        />
        <div className="presets">
          {presets.map((v, i) => (
            <button
              key={v}
              aria-pressed={r === v}
              onClick={() => {
                setR(v);
                setInitial(0.21);
              }}
            >
              {
                (es
                  ? ["Equilibrio", "Período 2", "Período 4", "Caos"]
                  : ["Equilibrium", "Period 2", "Period 4", "Chaos"])[i]
              }
            </button>
          ))}
        </div>
      </div>
      <figcaption>
        {es
          ? "Cada punto representa una generación. Selecciona Caos y cambia x₀ de 0.21 a 0.22. Observa cómo una pequeña diferencia inicial altera las generaciones posteriores."
          : "Each point represents one generation. Select Chaos and change x₀ from 0.21 to 0.22. Notice how a small initial difference changes later generations."}
      </figcaption>
    </figure>
  );
}
