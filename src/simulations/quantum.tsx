import { useState } from "react";
import type { Lang } from "../latex";
import { circuit, sample } from "./helpers/circuit";

export default function Quantum({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const [angle, setAngle] = useState(90);
  const [coupled, setCoupled] = useState(true);
  const [basisX, setBasisX] = useState(false);
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const shots = counts.reduce((a, b) => a + b, 0);
  const probabilities = circuit(angle, coupled, basisX);
  const clear = () => setCounts([0, 0, 0, 0]);
  function measure() {
    const batch = sample(probabilities, 100);
    setCounts((old) => old.map((n, i) => n + batch[i]));
  }
  const bell = coupled && (angle === 90 || angle === 270);
  return (
    <figure id="quantum" className="quantum">
      <div className="fr">
        <strong>
          {es ? "Entrelazamiento cuántico" : "Quantum entanglement"}
        </strong>
        <svg
          viewBox="0 0 400 106"
          role="img"
          aria-label={es ? "Circuito de dos cúbits" : "Two-qubit circuit"}
        >
          <path d="M47 28H345 M47 78H345" stroke="var(--dim)" />
          {[28, 78].map((y) => (
            <g key={y}>
              <text x="24" y={y}>
                |0⟩
              </text>
              <text x="362" y={y}>
                M
              </text>
              {basisX && (
                <>
                  <rect x="265" y={y - 16} width="32" height="32" />
                  <text x="281" y={y}>
                    H
                  </text>
                </>
              )}
            </g>
          ))}
          <rect x="73" y="11" width="96" height="34" />
          <text x="121" y="28">
            Rᵧ({angle}°)
          </text>
          {coupled && (
            <g stroke="var(--ac)" strokeWidth="2">
              <circle cx="213" cy="28" r="4" fill="var(--ac)" />
              <circle cx="213" cy="78" r="13" fill="var(--bg)" />
              <path d="M213 28V91 M200 78H226" />
            </g>
          )}
        </svg>
        <label className="angle">
          θ
          <input
            type="range"
            min="0"
            max="360"
            step="5"
            value={angle}
            aria-label={es ? "Ángulo de rotación" : "Rotation angle"}
            onChange={(e) => {
              setAngle(+e.target.value);
              clear();
            }}
          />
          <output>{angle}°</output>
        </label>
        <div className="options">
          <label>
            <input
              type="checkbox"
              checked={coupled}
              onChange={() => {
                setCoupled(!coupled);
                clear();
              }}
            />{" "}
            CNOT
          </label>
          <label>
            {es ? "Base" : "Basis"}{" "}
            <select
              value={basisX ? "X" : "Z"}
              onChange={(e) => {
                setBasisX(e.target.value === "X");
                clear();
              }}
            >
              <option>Z</option>
              <option>X</option>
            </select>
          </label>
          <button
            onClick={() => {
              setAngle(90);
              setCoupled(true);
              setBasisX(false);
              clear();
            }}
          >
            Bell Φ⁺
          </button>
        </div>
        <div className="hist">
          <span />
          <span />
          <span>{es ? "Teoría" : "Theory"}</span>
          <span>{es ? "Medido" : "Observed"}</span>
        </div>
        {probabilities.map((p, i) => (
          <div className="hist" key={i}>
            <span>|{i.toString(2).padStart(2, "0")}⟩</span>
            <div className="bars">
              <div style={{ width: p * 100 + "%" }} />
              <div
                style={{ width: shots ? (counts[i] / shots) * 100 + "%" : 0 }}
              />
            </div>
            <span>{(p * 100).toFixed(1)}%</span>
            <span>
              {shots ? ((counts[i] / shots) * 100).toFixed(1) + "%" : "—"}
            </span>
          </div>
        ))}
        <div className="options">
          <button onClick={measure}>
            {es ? "Medir 100 veces" : "Run 100 shots"}
          </button>
          <button disabled={!shots} onClick={clear}>
            {es ? "Borrar mediciones" : "Clear results"}
          </button>
          <output>n = {shots}</output>
        </div>
        <div className="explain">
          {bell
            ? angle === 90
              ? "Φ⁺ = (|00⟩ + |11⟩)/√2"
              : "−Φ⁻ = (−|00⟩ + |11⟩)/√2"
            : null}
          <div>
            {es
              ? "Prueba 90° y 270° con CNOT. En Z los resultados coinciden en ambos casos. En X, a 270° siempre son opuestos."
              : "Try 90° and 270° with CNOT. In Z the two bits agree at both angles. In X they always differ at 270°."}
          </div>
        </div>
      </div>
      <figcaption>
        {es
          ? "Circuito ideal de dos cúbits. Cada medición prepara de nuevo el estado. El dorado indica la probabilidad teórica y el blanco, la frecuencia observada."
          : "Ideal two-qubit circuit. Each shot prepares the state anew. Gold shows theoretical probability and white shows observed frequency."}
      </figcaption>
    </figure>
  );
}
