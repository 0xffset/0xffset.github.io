import { use, useState } from "react";
import type { Lang } from "../latex";
import { uSubsAndSups } from "katex/src/unicodeSupOrSub.js";

const PRESETS = {
  "2048-bit": {
    a: "8479994658316772151941616510097127087554541274812435112009425778595495359700244470400642403747058566807127814165396640215844192327900454116257979487432016769329970767046735091249898678088061634796559556704959846424131820416048436501387617211770124292793308079214153179977624440438616958575058361193975686620046439877308339989295604537867493683872778843921771307305602776398786978353866231661453376056771972069776398999013769588936194859344941268223184197231368887060609212875507518936172060702209557124430477137421847130682601666968691651447236917018634902407704797328509461854842432015009878011354022108661461024768",
    p: "30531851861994333252675935111487950694414332763909083514133769861350960895076504687261369815735742549428789138300843082086550059082835141454526618160634109969195486322015775943030060449557090064811940139431735209185996454739163555910726493597222646855506445602953689527405362207926990442391705014604777038685880527537489845359101552442292804398472642356609304810680731556542002301547846635101455995732584071355903010856718680732337369128498655255277003643669031694516851390505923416710601212618443109844041514942401969629158975457079026906304328749039997262960301209158175920051890620947063936347307238412281568760161",
  },
  "5-41": { a: "5", p: "41" },
  "10-13": { a: "10", p: "13" },
  "2-17": { a: "2", p: "17" },
  "7-29": { a: "7", p: "29" },
};

export default function TornelliSharkAlgorithm({ lang }: { lang: Lang }) {
  const es = lang == "es";
  const [inputA, setInputA] = useState(0);
  const [inputB, setInputB] = useState(0);
  const [letCached100Iter, setLetCached100Iter] = useState(null);

  const [currentTrace, setCurrentTrace] = useState(null);
  const [activeIndex, SetActiveIndex] = useState(0);
  const [playIndex, setPlayIndex] = useState(null);
  const [verifyBadge, SetVerifyBadge] = useState("");

  const [errorBox, setErrorBox] = useState("");

  const [stateM, setStateMe] = useState(0);
  const [stateC, setStateC] = useState(0);
  const [stateT, setStateT] = useState(0);
  const [stateR, setStateR] = useState(0);

  return (
    <figure id="tonelli-shanks" className="experiment">
      <div className="fr">
        <div className="ts-head">
          <strong>
            {es
              ? "Simulador del algoritmo de Tonelli–Shanks"
              : "Tonelli–Shanks algorithm simulator"}
          </strong>
          <p className="ts-sub">
            {es ? (
              <>
                Raíz cuadrada modular: encuentra <span className="mono">R</span>{" "}
                tal que <span className="mono">R² ≡ a (mod p)</span> para un
                primo impar <span className="mono">p</span>.
              </>
            ) : (
              <>
                Modular square root solver: find <span className="mono">R</span>{" "}
                such that <span className="mono">R² ≡ a (mod p)</span> for odd
                prime <span className="mono">p</span>.
              </>
            )}
          </p>
        </div>

        <div id="errorBox" className="ts-error" role="alert" hidden />

        <div className="ts-inputs">
          <label className="ts-field" htmlFor="inputA">
            <span>
              {es ? "Residuo" : "Residue"} <span className="mono">a</span>
            </span>
            <textarea
              id="inputA"
              className="num-input mono"
              rows={2}
              spellCheck={false}
            />
          </label>
          <label className="ts-field" htmlFor="inputP">
            <span>
              {es ? "Módulo primo impar" : "Odd prime modulus"}{" "}
              <span className="mono">p</span>
            </span>
            <textarea
              id="inputP"
              className="num-input mono"
              rows={2}
              spellCheck={false}
            />
          </label>
        </div>
        <div className="presets">
          <button>2048-bit</button>
          <button>100-iter</button>
          <button> n=5 p=41</button>
          <button> n=10 p=13</button>
          <button> n=2 p=17</button>
          <button> n=7 p=29</button>
        </div>

        <div className="options presents">
          <button type="button" id="btnReset">
            {es ? "Reiniciar" : "Reset"}
          </button>
          <button type="button" id="btnStep">
            {es ? "Paso" : "Step"}
          </button>
          <button type="button" id="btnPlay">
            {es ? "Reproducir" : "Play"}
          </button>
          <button type="button" id="btnRunAll" className="primary">
            {es ? "Ejecutar todo" : "Run All"}
          </button>
          <button type="button" id="btnCopyR">
            {es ? "Copiar R" : "Copy full R"}
          </button>
        </div>

        <section
          className="state-grid"
          aria-label={
            es ? "Estado actual del algoritmo" : "Current Algorithm State"
          }
        >
          <div className="state-cell">
            <div className="state-label">
              {es ? "M (exponente)" : "M (exponent)"}
            </div>
            <div id="stateM" className="state-value mono">
              —
            </div>
          </div>
          <div className="state-cell">
            <div className="state-label">
              {es ? "c (generador)" : "c (generator)"}
            </div>
            <div id="stateC" className="state-value mono">
              —
            </div>
          </div>
          <div className="state-cell">
            <div className="state-label">
              {es ? "t (error)" : "t (error term)"}
            </div>
            <div id="stateT" className="state-value mono">
              —
            </div>
          </div>
          <div className="state-cell">
            <div className="state-label">
              {es ? "R (raíz)" : "R (root guess)"}
            </div>
            <div id="stateR" className="state-value mono">
              —
            </div>
          </div>
          <div className="state-cell">
            <div className="state-label">a mod p</div>
            <div id="stateAModP" className="state-value mono">
              —
            </div>
          </div>
        </section>
      </div>

      <figcaption>
        {es
          ? "Ejecuta paso a paso o completa el algoritmo de Tonelli–Shanks para residuos cuadráticos módulo p."
          : "Step through or solve Tonelli–Shanks modular square roots for quadratic residues modulo p."}
      </figcaption>
    </figure>
  );
}
