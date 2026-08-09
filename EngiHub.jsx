import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Grid3x3, Waves, TestTube, Leaf, Code2, Sigma, Youtube, Menu, X, Search,
  Clock, Layers, Terminal, Zap, ChevronRight, ChevronDown, CheckCircle2,
  Circle, Play, ArrowRight, BookOpen, GraduationCap, PenSquare, ListChecks,
  FileText, Crosshair, Mic, MicOff, Volume2, VolumeX, Bookmark, BookmarkCheck,
  Moon, Sun, Command, Flame, Trophy, XCircle, Timer, RotateCcw, HelpCircle,
  Sparkles, Boxes, ArrowUpDown
} from "lucide-react";
import {
  ResponsiveContainer, LineChart, Line, ComposedChart, Bar, BarChart,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from "recharts";

/* ============================================================
   DESIGN TOKENS — "Drafting Table" system
   Blueprint navy + graph-paper light surface, IBM Plex family,
   registration-mark (crosshair) motif borrowed from engineering
   drawings, trace-color accents per subject like PCB layers.
   ============================================================ */
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

    .eh-root {
      --ink: #0B2545;
      --ink-2: #12345E;
      --paper: #F3F6FA;
      --paper-2: #E7EDF4;
      --line: #C7D3E0;
      --cyan: #4FB9CC;
      --amber: #E8940C;
      --green: #2FAE72;
      --graphite: #16212E;
      --muted: #5B6B80;
      --white: #FFFFFF;
      font-family: 'IBM Plex Sans', ui-sans-serif, system-ui, sans-serif;
      color: var(--graphite);
      background: var(--paper);
      min-height: 100%;
      position: relative;
    }
    .eh-root[data-theme="dark"] {
      --paper: #0D1520;
      --paper-2: #16202D;
      --line: #263447;
      --graphite: #E7EDF4;
      --muted: #8FA0B5;
      --white: #131E2B;
    }
    .eh-root[data-theme="dark"] .eh-card { background: var(--white); border-color: var(--line); }
    .eh-root[data-theme="dark"] .eh-blueprint-bg { background-color: #060B12; }

    .eh-display { font-family: 'Space Grotesk', ui-sans-serif, sans-serif; }
    .eh-mono { font-family: 'IBM Plex Mono', ui-monospace, monospace; }

    @keyframes eh-bar {
      0%, 100% { transform: scaleY(0.25); }
      50% { transform: scaleY(1); }
    }
    .eh-voice-bar { animation: eh-bar 0.9s ease-in-out infinite; transform-origin: center; }
    @keyframes eh-pulse-ring {
      0% { box-shadow: 0 0 0 0 rgba(232,148,12,0.45); }
      100% { box-shadow: 0 0 0 16px rgba(232,148,12,0); }
    }
    .eh-pulse { animation: eh-pulse-ring 1.6s ease-out infinite; }
    @keyframes eh-modal-in {
      from { opacity: 0; transform: translateY(-8px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .eh-modal-in { animation: eh-modal-in 0.15s ease-out; }

    .eh-grid-bg {
      background-image:
        linear-gradient(var(--line) 1px, transparent 1px),
        linear-gradient(90deg, var(--line) 1px, transparent 1px);
      background-size: 24px 24px;
      background-position: -1px -1px;
    }
    .eh-blueprint-bg {
      background-color: var(--ink);
      background-image:
        linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px),
        linear-gradient(rgba(255,255,255,0.13) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.13) 1px, transparent 1px);
      background-size: 16px 16px, 16px 16px, 80px 80px, 80px 80px;
      background-position: -1px -1px;
    }
    .eh-reg-mark { position: relative; }
    .eh-reg-mark::before, .eh-reg-mark::after {
      content: ''; position: absolute; width: 10px; height: 10px;
      pointer-events: none;
    }
    .eh-reg-mark::before {
      top: -5px; left: -5px;
      border-top: 1.5px solid currentColor; border-left: 1.5px solid currentColor;
      opacity: 0.55;
    }
    .eh-reg-mark::after {
      bottom: -5px; right: -5px;
      border-bottom: 1.5px solid currentColor; border-right: 1.5px solid currentColor;
      opacity: 0.55;
    }
    .eh-card {
      background: var(--white);
      border: 1px solid var(--line);
      border-radius: 4px;
    }
    .eh-dash { border: 1.5px dashed var(--line); }
    .eh-focus:focus-visible {
      outline: 2px solid var(--amber);
      outline-offset: 2px;
    }
    .eh-scrollbar::-webkit-scrollbar { height: 8px; width: 8px; }
    .eh-scrollbar::-webkit-scrollbar-thumb { background: var(--line); border-radius: 4px; }

    @keyframes eh-draw { to { stroke-dashoffset: 0; } }
    .eh-draw-path { animation: eh-draw 1.8s ease forwards; }

    @media (prefers-reduced-motion: reduce) {
      .eh-draw-path { animation: none; stroke-dashoffset: 0 !important; }
      * { transition: none !important; }
    }

    .eh-tab {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 12px;
      letter-spacing: 0.04em;
    }
  `}</style>
);

/* ============================================================
   DATA
   ============================================================ */
const TRACE = {
  cyan:   { fg: "#1E7C8C", bg: "#E6F5F7", ring: "#4FB9CC" },
  amber:  { fg: "#9C6300", bg: "#FCF1DC", ring: "#E8940C" },
  green:  { fg: "#1F7A50", bg: "#E4F6EC", ring: "#2FAE72" },
  violet: { fg: "#5B3A9C", bg: "#EFE7FA", ring: "#8B67D6" },
  rose:   { fg: "#9C3A56", bg: "#FBE7ED", ring: "#D6678B" },
  navy:   { fg: "#0B2545", bg: "#E7EDF4", ring: "#12345E" },
  teal:   { fg: "#0F766E", bg: "#DFF4F1", ring: "#16A394" },
};

const SUBJECTS = [
  {
    id: "matrix",
    name: "Matrix Algebra and Calculus",
    tagline: "Linear systems, eigenstructure, and calculus in several variables",
    icon: Grid3x3,
    trace: "cyan",
    widget: "matrix",
    units: [
      { title: "Matrices & Linear Systems", hours: 7, topics: ["Rank via echelon form", "Solving AX = B", "Inverse by Gauss-Jordan", "Eigenvalues & eigenvectors", "Cayley-Hamilton theorem"] },
      { title: "Single Variable Calculus", hours: 6, topics: ["Rolle's theorem", "Lagrange's & Cauchy's mean value theorems", "Taylor's & Maclaurin's series", "L'Hôpital's rule"] },
      { title: "Multivariable Calculus", hours: 6, topics: ["Partial differentiation", "Total derivatives", "Jacobians", "Maxima & minima", "Lagrange multipliers"] },
      { title: "Multiple Integrals & Applications", hours: 6, topics: ["Double & triple integrals", "Change of order of integration", "Polar / cylindrical / spherical transforms", "Area & volume"] },
      { title: "Vector Calculus", hours: 6, topics: ["Gradient, divergence, curl", "Solenoidal & irrotational fields", "Green's theorem", "Gauss divergence theorem", "Stokes' theorem"] },
    ],
    notes: [
      { h: "Rank of a matrix (echelon form)", aliases: ["rank", "echelon form", "row echelon"], body: "Reduce A to row-echelon form using elementary row operations; the rank is the number of non-zero rows. Rank tells you how many independent equations a linear system actually has.",
        numericals: [
          { problem: "Find the rank of A = [[1,2,3],[2,4,6],[3,6,10]].", solution: "R2 → R2 − 2R1 gives [0,0,0]; R3 → R3 − 3R1 gives [0,0,1]. Two non-zero rows remain after reordering, so rank(A) = 2." },
        ],
        examQuestions: [
          "Define the rank of a matrix and explain why it is invariant under elementary row operations.",
          "Find the rank of a given 3×3 matrix by reducing it to echelon form. (5 marks, common in Unit-1 exams)",
        ] },
      { h: "Solving AX = B & Gauss-Jordan inverse", aliases: ["gauss-jordan", "system of linear equations", "ax=b"], body: "Augment [A | I] and row-reduce until the left block becomes I — the right block is then A⁻¹. If A is invertible, X = A⁻¹B gives the unique solution to the system." },
      { h: "Eigenvalues & eigenvectors", aliases: ["eigenvalue", "eigenvector"], body: "λ is an eigenvalue of A if det(A − λI) = 0, and the corresponding non-zero vector v solving (A − λI)v = 0 is its eigenvector. They reveal the directions a linear map only stretches, never rotates.",
        numericals: [
          { problem: "Find the eigenvalues of A = [[2,0],[0,3]].", solution: "A is diagonal, so det(A − λI) = (2−λ)(3−λ) = 0 directly gives λ = 2 and λ = 3 — the diagonal entries themselves." },
        ],
        examQuestions: [
          "State and prove the Cayley-Hamilton theorem's use in finding A⁻¹ once eigenvalues are known.",
          "Find the eigenvalues and eigenvectors of a given 2×2 or 3×3 matrix. (Very frequently asked, 10 marks)",
        ] },
      { h: "Cayley-Hamilton theorem", aliases: ["cayley hamilton"], body: "Every square matrix satisfies its own characteristic equation — substituting A for λ in det(A − λI) = 0 gives the zero matrix. This lets you compute A⁻¹ and higher powers of A without repeated multiplication." },
      { h: "Mean value theorems", aliases: ["rolle's theorem", "lagrange's mean value theorem", "cauchy's mean value theorem"], body: "Rolle's theorem: if f(a) = f(b), some c in (a,b) has f′(c) = 0. Lagrange's generalises this to f′(c) = (f(b)−f(a))/(b−a) — the instantaneous rate matches the average rate somewhere in between." },
      { h: "Taylor's & Maclaurin's series", aliases: ["taylor series", "maclaurin series"], body: "f(x) = f(a) + f′(a)(x−a) + f″(a)(x−a)²/2! + …. Maclaurin's series is just the special case centred at a = 0, used to approximate functions near a point using polynomials." },
      { h: "Jacobians & Lagrange multipliers", aliases: ["jacobian", "lagrange multiplier"], body: "The Jacobian matrix collects all first-order partial derivatives and its determinant gives the local area/volume scaling when changing coordinates. Lagrange multipliers find extrema of f(x,y) subject to a constraint g(x,y)=0 by solving ∇f = λ∇g." },
      { h: "Vector calculus: div, curl & the big three theorems", aliases: ["divergence", "curl", "gradient", "green's theorem", "stokes theorem", "gauss divergence theorem"], body: "div F measures outward flux density, curl F measures local rotation, and a field is irrotational when curl F = 0. Green's theorem, Stokes' theorem, and the Gauss divergence theorem each convert an integral over a region's boundary into one over its interior, or vice versa." },
    ],
    videoCategories: ["5-min recap", "Full lecture", "Solved numericals"],
  },
  {
    id: "physics",
    name: "Applied Physics",
    tagline: "Quantum behaviour, semiconductors, optics, and electromagnetism",
    icon: Waves,
    trace: "violet",
    widget: "physics",
    units: [
      { title: "Quantum Mechanics", hours: 6, topics: ["de Broglie hypothesis", "Wave-particle duality", "Heisenberg uncertainty principle", "Time-independent Schrödinger equation", "Particle in a 1D box"] },
      { title: "Semiconductor Physics", hours: 6, topics: ["Intrinsic vs extrinsic semiconductors", "Fermi level variation", "Hall effect & Hall coefficient", "P-N junction diode I-V characteristics"] },
      { title: "Lasers & Fiber Optics", hours: 5, topics: ["Einstein's A & B coefficients", "Population inversion", "Ruby & He-Ne laser", "Numerical aperture"] },
      { title: "Wave Optics", hours: 5, topics: ["Thin-film interference", "Newton's rings", "Fraunhofer diffraction", "Brewster's law"] },
      { title: "Electromagnetism & Dielectrics", hours: 6, topics: ["Maxwell's equations", "EM wave equation in free space", "Dielectric polarization", "Clausius-Mossotti equation"] },
    ],
    notes: [
      { h: "de Broglie wavelength & wave-particle duality", aliases: ["de broglie", "wave particle duality"], body: "λ = h/p = h/(mv) — every moving particle has an associated matter wave. The effect is significant for electrons but utterly negligible for anything you can hold in your hand." },
      { h: "Heisenberg uncertainty principle", aliases: ["heisenberg uncertainty principle", "uncertainty principle"], body: "Δx·Δp ≥ h/4π — you cannot simultaneously know a particle's exact position and momentum. It's a fundamental limit of nature, not a flaw in measuring instruments." },
      { h: "Particle in a 1D box", aliases: ["particle in a box"], body: "Solving the time-independent Schrödinger equation with infinite walls gives quantised energy levels Eₙ = n²h²/(8mL²). It's the simplest model showing why confined quantum systems have discrete, not continuous, energy." },
      { h: "Hall effect", aliases: ["hall effect", "hall coefficient"], body: "When a current-carrying conductor sits in a perpendicular magnetic field, charge carriers deflect sideways, building up a transverse Hall voltage. The Hall coefficient Rₕ = 1/(nq) lets you find carrier density and determine whether a semiconductor is n-type or p-type." },
      { h: "P-N junction diode", aliases: ["p-n junction", "pn junction diode"], body: "A p-n junction conducts easily under forward bias (depletion region shrinks) and blocks current under reverse bias (depletion region widens), giving the diode's characteristic asymmetric I-V curve." },
      { h: "Laser action & population inversion", aliases: ["population inversion", "laser", "einstein coefficients"], body: "Lasing requires population inversion — more atoms in the excited state than the ground state — so stimulated emission (governed by Einstein's B coefficient) dominates over absorption. Ruby lasers use optical pumping into a three-level system; He-Ne lasers use a four-level gas-discharge system." },
      { h: "Optical fiber numerical aperture", aliases: ["numerical aperture", "optical fiber"], body: "NA = √(n₁² − n₂²), where n₁ and n₂ are the core and cladding refractive indices. A larger NA accepts light over a wider cone angle, but usually at the cost of higher modal dispersion." },
      { h: "Maxwell's equations", aliases: ["maxwell's equations", "maxwells equations"], body: "Four equations — Gauss's law for E, Gauss's law for B, Faraday's law, and the Ampère-Maxwell law — unify electricity, magnetism, and optics, and predict that light itself is an electromagnetic wave travelling at c = 1/√(μ₀ε₀)." },
    ],
    videoCategories: ["5-min recap", "Full lecture", "Solved numericals"],
  },
  {
    id: "chemistry",
    name: "Computational Chemistry",
    tagline: "Molecular structure, spectroscopy, electrochemistry, and materials",
    icon: TestTube,
    trace: "green",
    widget: "chemistry",
    units: [
      { title: "Molecular Structure & Quantum Chemistry", hours: 6, topics: ["Molecular orbital theory", "Homonuclear diatomics (N₂, O₂)", "Heteronuclear diatomics (CO)", "Schrödinger equation applications"] },
      { title: "Spectroscopy & Interactions", hours: 5, topics: ["Beer-Lambert law", "UV-Vis spectroscopy", "IR vibrational modes", "NMR fundamentals"] },
      { title: "Electrochemistry & Energy Storage", hours: 6, topics: ["Nernst equation", "Conductometric & potentiometric titrations", "Li-ion & lead-acid batteries", "Fuel cells", "Corrosion"] },
      { title: "Computational Materials & Nanomaterials", hours: 5, topics: ["Carbon nanotubes", "Graphene", "Quantum dots", "12 principles of green chemistry"] },
      { title: "Water Technology & Polymers", hours: 5, topics: ["Hardness of water", "Ion-exchange process", "Thermoplastics vs thermosets", "Conducting polymers"] },
    ],
    notes: [
      { h: "Molecular orbital theory (bond order)", aliases: ["molecular orbital theory", "mot", "bond order"], body: "Atomic orbitals combine into bonding (lower energy) and antibonding (higher energy) molecular orbitals. Bond order = ½(bonding electrons − antibonding electrons); MOT correctly predicts O₂ is paramagnetic, which simple Lewis structures miss." },
      { h: "Beer-Lambert law", aliases: ["beer-lambert law", "beer lambert"], body: "A = εcl — absorbance is proportional to molar absorptivity, concentration, and path length. It's the working equation behind every UV-Vis concentration measurement." },
      { h: "IR & NMR spectroscopy basics", aliases: ["ir spectroscopy", "nmr spectroscopy", "infra-red"], body: "IR spectroscopy probes bond vibrations — each functional group absorbs at a characteristic frequency. NMR spectroscopy probes nuclear spin states in a magnetic field, revealing the chemical environment of hydrogen or carbon atoms in a molecule." },
      { h: "Nernst equation", aliases: ["nernst equation"], body: "E = E° − (RT/nF)ln Q — it corrects the standard electrode potential for non-standard concentrations, letting you predict a cell's actual voltage under real conditions." },
      { h: "Batteries & fuel cells", aliases: ["lithium-ion battery", "lead-acid battery", "fuel cell"], body: "Li-ion batteries shuttle Li⁺ between intercalation electrodes for high energy density; lead-acid cells rely on a reversible Pb/PbO₂/H₂SO₄ reaction. Fuel cells convert chemical energy (typically H₂ + O₂) directly to electricity without combustion, at much higher efficiency than heat engines." },
      { h: "Green chemistry & nanomaterials", aliases: ["green chemistry", "carbon nanotubes", "graphene", "quantum dots"], body: "Green chemistry's 12 principles push toward safer solvents, atom-economical synthesis, and waste prevention by design. Nanomaterials like carbon nanotubes, graphene, and quantum dots derive extreme strength, conductivity, or tunable optical properties from their nanoscale confinement." },
      { h: "Hardness of water", aliases: ["hardness of water", "ion-exchange"], body: "Water hardness comes from dissolved Ca²⁺ and Mg²⁺ ions, usually expressed in ppm as CaCO₃ equivalent. Ion-exchange resins swap these hardness ions for Na⁺ or H⁺, softening the water for industrial or domestic use." },
      { h: "Thermoplastics vs thermosetting polymers", aliases: ["thermoplastic", "thermosetting", "conducting polymers"], body: "Thermoplastics soften on heating and can be remoulded (e.g. polyethylene); thermosets cross-link irreversibly on curing and char rather than melt (e.g. epoxy). Conducting polymers like polyacetylene conduct electricity through a conjugated backbone, unusual for organic materials." },
    ],
    videoCategories: ["5-min recap", "Full lecture", "Solved numericals"],
  },
  {
    id: "biology",
    name: "Biology for Engineers",
    tagline: "Cells, genetics, bioinformatics, and bio-inspired design",
    icon: Leaf,
    trace: "rose",
    widget: "biology",
    units: [
      { title: "Biomolecules & Cellular Architecture", hours: 5, topics: ["Prokaryotic vs eukaryotic cells", "Proteins, carbohydrates, lipids", "DNA & RNA structure", "Chirality in biological systems"] },
      { title: "Bio-Energetics & Enzymes", hours: 5, topics: ["Enzyme kinetics", "Michaelis-Menten equation", "Lock-and-key vs induced fit", "ATP synthesis"] },
      { title: "Genetics & Molecular Biology", hours: 6, topics: ["Central dogma: replication, transcription, translation", "Recombinant DNA technology", "CRISPR-Cas9 basics"] },
      { title: "Bio-Informatics", hours: 5, topics: ["Biological databases: NCBI, UniProt, PDB", "Needleman-Wunsch & Smith-Waterman alignment", "BLAST tool mechanics"] },
      { title: "Bio-Inspired Engineering & Bionics", hours: 5, topics: ["Biomimicry: gecko tape, lotus effect", "Biosensors", "Neural networks inspired by the brain"] },
    ],
    notes: [
      { h: "Prokaryotic vs eukaryotic cells", aliases: ["prokaryotic cell", "eukaryotic cell"], body: "Prokaryotic cells (bacteria) have no membrane-bound nucleus and minimal internal compartmentalisation; eukaryotic cells have a true nucleus plus organelles like mitochondria and the ER. This structural gap is one of biology's deepest divides." },
      { h: "Michaelis-Menten enzyme kinetics", aliases: ["michaelis-menten", "enzyme kinetics"], body: "v = Vmax[S] / (Km + [S]) — reaction velocity rises with substrate concentration and saturates at Vmax. Km is the substrate concentration at half-maximal velocity, and a low Km signals high enzyme-substrate affinity." },
      { h: "Central dogma: replication, transcription, translation", aliases: ["central dogma", "dna replication", "transcription", "translation"], body: "DNA replicates itself before cell division, is transcribed into messenger RNA, and that mRNA is translated into protein by ribosomes. This one-way flow of information (with reverse transcription as a known exception) underlies nearly all molecular biology." },
      { h: "CRISPR-Cas9 basics", aliases: ["crispr", "crispr-cas9"], body: "A guide RNA directs the Cas9 enzyme to a specific DNA sequence, where it cuts both strands; the cell's own repair machinery then allows gene disruption or precise editing. It's turned genome editing from a specialist technique into a routine lab tool." },
      { h: "Sequence alignment & BLAST", aliases: ["needleman-wunsch", "smith-waterman", "blast", "sequence alignment"], body: "Needleman-Wunsch finds the best global alignment between two full sequences using dynamic programming; Smith-Waterman does the same for the best local (partial) match. BLAST speeds this up heuristically to search entire genome databases in seconds instead of hours." },
      { h: "Biomimicry: gecko tape & the lotus effect", aliases: ["biomimicry", "gecko tape", "lotus effect"], body: "Gecko feet grip surfaces through millions of microscopic van der Waals contacts — the inspiration behind dry, reusable adhesive tape. The lotus effect (self-cleaning, water-repelling leaf surfaces from nanoscale bumps) inspired water-resistant coatings and fabrics." },
      { h: "Biosensors", aliases: ["biosensor"], body: "A biosensor pairs a biological recognition element (enzyme, antibody, DNA strand) with a transducer that converts the binding event into a measurable electrical or optical signal — the glucose meter is the most familiar everyday example." },
      { h: "ATP & bioenergetics", aliases: ["atp synthesis", "bioenergetics"], body: "ATP synthase uses a proton gradient across the mitochondrial membrane to drive ATP production, turning the cell's 'energy currency' into a rotary-motor problem. Almost every energy-requiring process in the cell ultimately draws on ATP hydrolysis." },
    ],
    videoCategories: ["5-min recap", "Full lecture", "Case studies"],
  },
  {
    id: "python",
    name: "Python Programming",
    tagline: "Syntax, data structures, and the scientific stack",
    icon: Code2,
    trace: "amber",
    widget: "python",
    units: [
      { title: "Basics & Control Flow", hours: 6, topics: ["Variables & dynamic typing", "Operators", "if / elif / else", "for / while loops", "break / continue / range"] },
      { title: "Data Structures in Python", hours: 6, topics: ["Lists, tuples, sets, dictionaries", "Slicing", "List & dictionary comprehensions"] },
      { title: "Functions & File Handling", hours: 5, topics: ["Function definitions", "Lambda expressions", "*args / **kwargs", "LEGB scope rule", "Reading/writing text & CSV files"] },
      { title: "Error Handling & OOP", hours: 6, topics: ["try / except / finally", "Custom exceptions", "Classes & objects", "__init__ constructor", "Inheritance & encapsulation"] },
      { title: "Scientific Libraries", hours: 5, topics: ["NumPy array operations", "Pandas DataFrames", "Matplotlib / Seaborn plots"] },
    ],
    notes: [
      { h: "Dynamic typing & control flow", aliases: ["dynamic typing"], body: "Python variables aren't declared with a fixed type — a name can point to an int, then a string, then a list, since the type lives with the object, not the variable. Control flow (if/elif/else, for, while) relies entirely on indentation instead of braces." },
      { h: "List & dictionary comprehensions", aliases: ["list comprehension", "dictionary comprehension"], body: "[expr for item in iterable if condition] builds a list in one line; {k: v for k, v in pairs} does the same for dictionaries. They're faster and more idiomatic than an equivalent for-loop with .append()." },
      { h: "Functions, *args/**kwargs & LEGB scope", aliases: ["args kwargs", "legb", "lambda"], body: "*args collects extra positional arguments into a tuple, **kwargs collects extra keyword arguments into a dict. Name lookup follows LEGB order — Local, Enclosing, Global, Built-in — the first matching scope wins." },
      { h: "Exception handling", aliases: ["try except", "exception handling", "custom exceptions"], body: "try / except / else / finally isolates risky code, lets you catch specific exception types, and guarantees cleanup runs regardless of outcome. Custom exceptions subclass Exception to give your own errors meaningful names." },
      { h: "OOP: classes, inheritance & encapsulation", aliases: ["classes", "inheritance", "encapsulation", "__init__"], body: "__init__ is the constructor that runs when a class is instantiated; inheritance lets a subclass reuse and override a parent's behaviour. Encapsulation (via naming conventions like _protected or __private) bundles data and the methods that operate on it." },
      { h: "File & CSV handling", aliases: ["file handling", "csv"], body: "with open('file.txt') as f: automatically closes the file even if an error occurs. The csv module's reader/writer, or pandas' read_csv, handle the comma-splitting and quoting edge cases you'd otherwise get wrong by hand." },
      { h: "NumPy array operations", aliases: ["numpy"], body: "NumPy arrays are fixed-type and contiguous in memory, so vectorised operations (a + b, a * 2) run in compiled C loops instead of slow Python loops — often 10-100× faster than an equivalent list-based implementation." },
      { h: "Pandas DataFrames", aliases: ["pandas", "dataframe"], body: "A DataFrame is a labelled 2D table built on NumPy, with fast column selection (df['col']), filtering (df[df.x > 5]), and group-by aggregation — the standard tool for tabular data analysis in Python." },
    ],
    videoCategories: ["5-min recap", "Full lecture", "Solved numericals"],
  },
  {
    id: "stats",
    name: "Statistics and Probability",
    tagline: "Making sense of data, uncertainty, and inference",
    icon: Sigma,
    trace: "navy",
    widget: "stats",
    units: [
      { title: "Descriptive Statistics", hours: 5, topics: ["Mean, median, mode", "Variance & standard deviation", "Skewness & kurtosis", "Box plots"] },
      { title: "Probability Theory", hours: 6, topics: ["Sample space", "Axioms of probability", "Conditional probability", "Bayes' theorem", "Independent events"] },
      { title: "Random Variables & Distributions", hours: 6, topics: ["Discrete vs continuous random variables", "PMF, PDF, CDF", "Binomial", "Poisson", "Normal distribution"] },
      { title: "Hypothesis Testing", hours: 6, topics: ["Central limit theorem", "Null & alternative hypotheses", "Type I & II errors", "Z-test, t-test, chi-square test"] },
      { title: "Correlation & Regression", hours: 5, topics: ["Karl Pearson correlation", "Spearman rank correlation", "Simple linear regression", "Least squares", "R² score"] },
    ],
    notes: [
      { h: "Mean, variance, skewness & kurtosis", aliases: ["skewness", "kurtosis", "standard deviation"], body: "Skewness measures asymmetry — positive skew means a longer right tail. Kurtosis measures how heavy the distribution's tails are compared to a normal curve; both go beyond mean and standard deviation to describe a distribution's shape." },
      { h: "Bayes' theorem", aliases: ["bayes theorem", "bayes' theorem", "conditional probability"], body: "P(A|B) = P(B|A)·P(A) / P(B) — it lets you update the probability of A once you observe evidence B. It's the mathematical backbone of spam filters, medical test interpretation, and most modern machine learning classifiers." },
      { h: "Binomial, Poisson & normal distributions", aliases: ["binomial distribution", "poisson distribution", "normal distribution", "pmf", "pdf", "cdf"], body: "The binomial distribution models the count of successes in n independent yes/no trials; the Poisson distribution models rare events over a fixed interval. The normal distribution, defined by mean and standard deviation, is the bell curve that the Central Limit Theorem keeps producing." },
      { h: "Central limit theorem", aliases: ["central limit theorem", "clt"], body: "The sampling distribution of the mean approaches a normal distribution as sample size grows, regardless of the population's original shape. This is what justifies using normal-based confidence intervals and tests on almost any large-enough sample." },
      { h: "Hypothesis testing & Type I/II errors", aliases: ["hypothesis testing", "type i error", "type ii error", "null hypothesis"], body: "A Type I error rejects a true null hypothesis (false positive); a Type II error fails to reject a false null (false negative). The significance level α you choose directly controls how often you're willing to make a Type I error." },
      { h: "Z-test, t-test & chi-square test", aliases: ["z-test", "t-test", "chi-square test"], body: "Use a z-test when the population standard deviation is known and n is large; use a t-test when it isn't and the sample is small. The chi-square test checks whether observed categorical frequencies differ significantly from what's expected." },
      { h: "Correlation: Pearson & Spearman", aliases: ["pearson correlation", "spearman rank correlation", "correlation"], body: "Pearson's r measures the strength of a linear relationship between two continuous variables. Spearman's rank correlation instead correlates the ranks of the data, so it captures monotonic (not necessarily linear) relationships and is robust to outliers." },
      { h: "Linear regression & least squares", aliases: ["linear regression", "least squares", "r squared", "r² score"], body: "Simple linear regression fits y = a + bx by minimising the sum of squared residuals (least squares). R² reports the fraction of variance in y explained by the model — closer to 1 means a tighter fit." },
    ],
    videoCategories: ["5-min recap", "Full lecture", "Solved numericals"],
  },
  {
    id: "dsa",
    name: "Data Structures and Algorithms",
    tagline: "Language-agnostic structures, complexity, and problem-solving patterns",
    icon: Boxes,
    trace: "teal",
    widget: "dsa",
    units: [
      { title: "Algorithm Analysis & Asymptotic Notation", hours: 5, topics: ["Big-O, Big-Ω, Big-Θ notation", "Time & space complexity", "Recursion & recurrence relations", "Master theorem"] },
      { title: "Linear Data Structures", hours: 6, topics: ["Abstract data types (ADTs)", "Array operations", "Stack ADT", "Queue, circular queue & deque", "Infix / postfix / prefix conversion"] },
      { title: "Linked Data Structures", hours: 5, topics: ["Singly linked list", "Doubly linked list", "Circular linked list", "Linked stacks & queues"] },
      { title: "Trees & Graphs", hours: 7, topics: ["Binary trees & BST operations", "AVL trees", "Tree traversals", "Graph representations", "BFS & DFS", "Minimum spanning trees"] },
      { title: "Searching, Sorting & Algorithmic Paradigms", hours: 6, topics: ["Linear & binary search", "Hashing & collision resolution", "Bubble / insertion / selection / merge / quick sort", "Divide & conquer", "Greedy algorithms", "Intro to dynamic programming"] },
    ],
    notes: [
      { h: "Big-O, Big-Ω & Big-Θ notation", aliases: ["big-o notation", "big o", "asymptotic notation", "time complexity", "space complexity"], body: "Big-O describes an algorithm's worst-case growth rate, Big-Ω its best case, and Big-Θ a tight bound when upper and lower match. O(1) is constant, O(log n) barely grows, O(n) is linear, and O(2ⁿ) explodes — the notation lets you compare algorithms independent of hardware." },
      { h: "Recursion, recurrence relations & the Master theorem", aliases: ["recursion", "recurrence relation", "master theorem"], body: "A recursive algorithm's running time is described by a recurrence like T(n) = 2T(n/2) + O(n). The Master theorem gives a direct formula for solving common recurrences of the form T(n) = aT(n/b) + f(n) without expanding them by hand." },
      { h: "Stacks & queues", aliases: ["stack", "queue", "lifo", "fifo", "infix postfix", "circular queue"], body: "A stack is LIFO (last in, first out) — push and pop both happen at the same end, which is why it naturally reverses order and evaluates postfix expressions. A queue is FIFO (first in, first out); a circular queue reuses freed front space so it doesn't waste array slots the way a naive queue does." },
      { h: "Linked lists", aliases: ["linked list", "singly linked list", "doubly linked list", "circular linked list"], body: "A singly linked list stores data plus a pointer to the next node, giving O(1) insertion at the head but O(n) random access. A doubly linked list adds a previous pointer for O(1) backward traversal; a circular list links the tail back to the head." },
      { h: "Binary search trees & traversals", aliases: ["binary search tree", "bst", "avl tree", "tree traversal", "inorder", "preorder", "postorder"], body: "In a BST, every left subtree holds smaller values and every right subtree holds larger ones, giving O(log n) search when balanced. An inorder traversal of a BST visits nodes in sorted order; an AVL tree self-balances via rotations so that O(log n) height is guaranteed even in the worst case." },
      { h: "Graph traversal: BFS & DFS", aliases: ["bfs", "dfs", "breadth-first search", "depth-first search", "graph representation"], body: "BFS explores level by level using a queue, finding the shortest path in an unweighted graph. DFS explores as deep as possible before backtracking, using a stack (or recursion) — useful for cycle detection and topological sorting." },
      { h: "Minimum spanning trees", aliases: ["minimum spanning tree", "kruskal", "prim"], body: "A minimum spanning tree connects all vertices with the least total edge weight and no cycles. Kruskal's algorithm greedily adds the cheapest edge that doesn't form a cycle; Prim's algorithm grows a single tree outward, always adding the cheapest edge that connects to it." },
      { h: "Sorting & searching complexity", aliases: ["bubble sort", "insertion sort", "selection sort", "merge sort", "quick sort", "binary search", "hashing", "dynamic programming", "greedy algorithm", "divide and conquer"], body: "Bubble, insertion, and selection sort all run in O(n²) but merge sort and quick sort average O(n log n) via divide-and-conquer. Binary search needs a sorted array to achieve O(log n); hashing aims for O(1) average lookup but must resolve collisions; dynamic programming speeds up problems with overlapping subproblems by caching results." },
    ],
    videoCategories: ["5-min recap", "Full lecture", "Solved numericals"],
  },
];

/* ============================================================
   QUIZ BANK — 5 questions per subject
   ============================================================ */
const QUIZZES = {
  matrix: [
    { q: "For A = [[2,1],[1,2]], what is det(A)?", options: ["1", "3", "4", "5"], answer: 1, explain: "det = (2×2) − (1×1) = 4 − 1 = 3." },
    { q: "If det(A) = 0, the matrix A is:", options: ["Invertible", "Singular", "Orthogonal", "Symmetric"], answer: 1, explain: "A zero determinant means no inverse exists — A is singular." },
    { q: "True or false: eigenvalues of a triangular matrix are its diagonal entries.", options: ["True", "False"], answer: 0, explain: "For triangular matrices, det(A − λI) simplifies directly to the product of (diagonal − λ) terms." },
    { q: "d/dx[x³] equals:", options: ["x²", "3x²", "3x³", "x³/3"], answer: 1, explain: "Power rule: d/dx[xⁿ] = n·xⁿ⁻¹, so d/dx[x³] = 3x²." },
    { q: "∫₀¹ 2x dx equals:", options: ["0", "1", "2", "4"], answer: 1, explain: "∫2x dx = x², evaluated from 0 to 1 gives 1² − 0² = 1." },
  ],
  physics: [
    { q: "In SHM, y(t) = A sin(ωt). What is ω called?", options: ["Amplitude", "Angular frequency", "Phase", "Wavelength"], answer: 1, explain: "ω = 2πf is the angular frequency, controlling how fast the phase advances." },
    { q: "Wave speed v relates to f and λ as:", options: ["v = f + λ", "v = f/λ", "v = fλ", "v = λ/f"], answer: 2, explain: "v = fλ — speed equals frequency times wavelength." },
    { q: "True or false: a pendulum's period depends on its bob's mass.", options: ["True", "False"], answer: 1, explain: "T = 2π√(L/g) — mass cancels out and doesn't appear in the formula." },
    { q: "The photoelectric effect provided evidence that light behaves as:", options: ["Pure wave", "Pure particle", "Quantised packets (photons)", "Standing wave only"], answer: 2, explain: "Einstein explained it using discrete energy packets — photons — not a continuous wave." },
    { q: "Doubling a pendulum's length changes its period by a factor of:", options: ["2", "4", "√2", "0.5"], answer: 2, explain: "T ∝ √L, so doubling L multiplies T by √2." },
  ],
  chemistry: [
    { q: "Molarity is defined as:", options: ["mass/volume", "moles/volume(L)", "moles/mass", "volume/moles"], answer: 1, explain: "M = n (moles of solute) ÷ V (litres of solution)." },
    { q: "In M₁V₁ = M₂V₂, what quantity is conserved?", options: ["Volume", "Mass", "Moles of solute", "Density"], answer: 2, explain: "Dilution only adds solvent — the moles of solute stay the same before and after." },
    { q: "A reaction is spontaneous at constant T, P when:", options: ["ΔG > 0", "ΔG = 0", "ΔG < 0", "ΔH = 0"], answer: 2, explain: "Negative Gibbs free energy change (ΔG < 0) signals a spontaneous process." },
    { q: "True or false: molality changes with temperature.", options: ["True", "False"], answer: 1, explain: "Molality is mass-based (mol/kg solvent), so it's temperature-independent, unlike molarity." },
    { q: "Avogadro's number is approximately:", options: ["6.022 × 10²³", "3.14 × 10²³", "9.8 × 10²³", "1.6 × 10⁻¹⁹"], answer: 0, explain: "6.022 × 10²³ entities per mole — the bridge between atomic and macroscopic scales." },
  ],
  biology: [
    { q: "The central dogma of molecular biology describes flow from:", options: ["Protein → RNA → DNA", "DNA → RNA → Protein", "RNA → Protein → DNA", "DNA → Protein → RNA"], answer: 1, explain: "Genetic information flows DNA → RNA (transcription) → Protein (translation)." },
    { q: "In logistic growth, as N approaches K, growth rate:", options: ["Increases", "Stays constant", "Approaches zero", "Becomes negative always"], answer: 2, explain: "Near carrying capacity K, resource limits slow growth toward zero." },
    { q: "True or false: exponential growth assumes unlimited resources.", options: ["True", "False"], answer: 0, explain: "N(t) = N₀e^(rt) has no upper bound, which only holds while resources aren't limiting." },
    { q: "Velcro is a classic example of:", options: ["Genetic engineering", "Biomimicry", "Electrophoresis", "Cell signalling"], answer: 1, explain: "Velcro was inspired by the hook structure of burrs — a textbook biomimicry example." },
    { q: "A biosensor primarily converts:", options: ["Light to sound", "A biological response to an electrical/optical signal", "Heat to mass", "Voltage to mass"], answer: 1, explain: "Biosensors transduce a biological/chemical event into a measurable electrical or optical signal." },
  ],
  python: [
    { q: "What does `[x*x for x in range(4)]` evaluate to?", options: ["[0,1,4,9]", "[1,4,9,16]", "[0,1,2,3]", "Error"], answer: 0, explain: "range(4) gives 0,1,2,3 — squaring each gives [0, 1, 4, 9]." },
    { q: "Code-output: what does `print(10 // 3)` print?", options: ["3.33", "3", "4", "1"], answer: 1, explain: "// is floor division in Python — 10 // 3 = 3." },
    { q: "Which keyword defines a function in Python?", options: ["func", "define", "def", "function"], answer: 2, explain: "`def` starts a function definition, e.g. `def greet():`." },
    { q: "True or false: `try/finally` guarantees the finally block always runs.", options: ["True", "False"], answer: 0, explain: "finally executes whether or not an exception was raised — ideal for cleanup." },
    { q: "What does `__init__` do in a Python class?", options: ["Deletes an object", "Initialises a new instance", "Imports a module", "Compares two objects"], answer: 1, explain: "__init__ is the constructor, run automatically when a new object is created." },
  ],
  stats: [
    { q: "Which measure is most affected by outliers?", options: ["Median", "Mode", "Mean", "None of these"], answer: 2, explain: "The mean uses every value directly, so extreme outliers pull it strongly." },
    { q: "Bayes' theorem is used to:", options: ["Compute variance", "Update probability given new evidence", "Find the mode", "Draw histograms"], answer: 1, explain: "P(A|B) = P(B|A)P(A)/P(B) updates belief in A after observing B." },
    { q: "True or false: the Central Limit Theorem requires the population itself to be normal.", options: ["True", "False"], answer: 1, explain: "CLT holds for the sampling distribution of the mean regardless of the population's original shape, given large enough n." },
    { q: "A small p-value (e.g. 0.01) suggests:", options: ["Strong evidence for the null", "Strong evidence against the null", "No relationship at all", "The sample is biased"], answer: 1, explain: "Small p-values indicate the observed data would be unlikely if the null hypothesis were true." },
    { q: "Standard deviation is the square root of:", options: ["The mean", "The range", "The variance", "The median"], answer: 2, explain: "σ = √variance — it returns the spread to the original units of the data." },
  ],
  dsa: [
    { q: "What is the time complexity of binary search on a sorted array of n elements?", options: ["O(n)", "O(log n)", "O(n log n)", "O(n²)"], answer: 1, explain: "Binary search halves the search space each step, giving O(log n) comparisons." },
    { q: "A stack follows which ordering principle?", options: ["FIFO", "LIFO", "Priority-based", "Random"], answer: 1, explain: "Stack = Last In, First Out — the most recently pushed element is popped first." },
    { q: "Code-output: for a BST with inorder traversal, the output sequence is always:", options: ["Reverse sorted", "Sorted ascending", "Level order", "Random"], answer: 1, explain: "Inorder traversal (left, root, right) visits BST nodes in sorted ascending order by definition." },
    { q: "True or false: merge sort has O(n log n) time complexity in the worst case.", options: ["True", "False"], answer: 0, explain: "Merge sort always splits and merges in O(n log n), regardless of input order — unlike quicksort's O(n²) worst case." },
    { q: "Which traversal is best suited to find the shortest path in an unweighted graph?", options: ["DFS", "BFS", "Inorder traversal", "Postorder traversal"], answer: 1, explain: "BFS explores level by level, so the first time it reaches a node is guaranteed to be via the shortest path (in hops)." },
  ],
};

/* ============================================================
   SMALL SHARED PRIMITIVES
   ============================================================ */
function SectionLabel({ children }) {
  return (
    <div className="eh-mono flex items-center gap-2 text-[11px] tracking-widest uppercase text-[var(--muted)] mb-2">
      <span className="w-4 h-px bg-[var(--muted)]" />
      {children}
    </div>
  );
}

function Slider({ label, value, min, max, step, onChange, unit }) {
  return (
    <label className="block mb-4">
      <div className="flex justify-between items-baseline mb-1">
        <span className="text-sm font-medium text-[var(--graphite)]">{label}</span>
        <span className="eh-mono text-xs text-[var(--muted)]">{value}{unit}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full accent-[var(--amber)] eh-focus"
      />
    </label>
  );
}

function NumberField({ label, value, onChange, step = "any" }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-[var(--muted)] uppercase tracking-wide eh-mono">{label}</span>
      <input
        type="number"
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="eh-mono mt-1 w-full border border-[var(--line)] rounded px-2 py-1.5 text-sm eh-focus focus:border-[var(--cyan)]"
      />
    </label>
  );
}

function StatTile({ label, value }) {
  return (
    <div className="eh-card px-3 py-2">
      <div className="eh-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">{label}</div>
      <div className="eh-display text-lg font-semibold text-[var(--ink)]">{value}</div>
    </div>
  );
}

/* ============================================================
   WIDGET: MATRIX SOLVER
   ============================================================ */
function MatrixWidget({ trace }) {
  const t = TRACE[trace];
  const [size, setSize] = useState(2);
  const [m, setM] = useState([
    [4, 2, 0],
    [1, 3, 1],
    [0, 1, 2],
  ]);

  const update = (r, c, v) => {
    const next = m.map((row) => row.slice());
    next[r][c] = v === "" ? 0 : parseFloat(v);
    setM(next);
  };

  const A = m.slice(0, size).map((row) => row.slice(0, size));

  const det2 = (mat) => mat[0][0] * mat[1][1] - mat[0][1] * mat[1][0];
  const minor = (mat, r, c) =>
    mat.filter((_, i) => i !== r).map((row) => row.filter((_, j) => j !== c));
  const det3 = (mat) =>
    mat[0][0] * det2(minor(mat, 0, 0)) -
    mat[0][1] * det2(minor(mat, 0, 1)) +
    mat[0][2] * det2(minor(mat, 0, 2));

  const det = size === 2 ? det2(A) : det3(A);

  const inverse = useMemo(() => {
    if (Math.abs(det) < 1e-9) return null;
    if (size === 2) {
      const [[a, b], [c, d]] = A;
      return [
        [d / det, -b / det],
        [-c / det, a / det],
      ];
    }
    const cof = A.map((row, i) =>
      row.map((_, j) => {
        const sign = (i + j) % 2 === 0 ? 1 : -1;
        return sign * det2(minor(A, i, j));
      })
    );
    const adj = cof[0].map((_, j) => cof.map((row) => row[j]));
    return adj.map((row) => row.map((v) => v / det));
  }, [m, size, det]);

  const trace_ = A.reduce((s, row, i) => s + row[i], 0);
  const eigen2 = useMemo(() => {
    if (size !== 2) return null;
    const disc = trace_ * trace_ - 4 * det;
    if (disc >= 0) {
      const s = Math.sqrt(disc);
      return [((trace_ + s) / 2).toFixed(3), ((trace_ - s) / 2).toFixed(3)];
    }
    const s = Math.sqrt(-disc);
    return [
      `${(trace_ / 2).toFixed(2)} + ${(s / 2).toFixed(2)}i`,
      `${(trace_ / 2).toFixed(2)} − ${(s / 2).toFixed(2)}i`,
    ];
  }, [m, size]);

  const fmt = (v) => (Number.isFinite(v) ? (Math.abs(v) < 1e-9 ? "0" : v.toFixed(3).replace(/\.?0+$/, "")) : "—");

  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <span className="text-sm font-medium">Matrix size</span>
        {[2, 3].map((s) => (
          <button
            key={s}
            onClick={() => setSize(s)}
            className={`eh-mono text-xs px-3 py-1.5 rounded border eh-focus ${
              size === s ? "text-white" : "border-[var(--line)] text-[var(--muted)]"
            }`}
            style={size === s ? { background: t.ring, borderColor: t.ring } : {}}
          >
            {s}×{s}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <SectionLabel>Matrix A</SectionLabel>
          <div
            className="inline-grid gap-1.5 eh-card p-3"
            style={{ gridTemplateColumns: `repeat(${size}, 56px)` }}
          >
            {A.map((row, r) =>
              row.map((val, c) => (
                <input
                  key={`${r}-${c}`}
                  type="number"
                  value={val}
                  onChange={(e) => update(r, c, e.target.value)}
                  className="eh-mono text-center text-sm border border-[var(--line)] rounded py-1.5 eh-focus focus:border-[var(--cyan)]"
                />
              ))
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <StatTile label="Determinant" value={fmt(det)} />
            <StatTile label="Trace" value={fmt(trace_)} />
          </div>
        </div>

        <div>
          <SectionLabel>Results</SectionLabel>
          <div className="eh-card p-3 mb-3">
            <div className="eh-mono text-[10px] uppercase tracking-wider text-[var(--muted)] mb-2">Inverse (A⁻¹)</div>
            {inverse ? (
              <div
                className="inline-grid gap-1"
                style={{ gridTemplateColumns: `repeat(${size}, minmax(0,1fr))` }}
              >
                {inverse.map((row, r) =>
                  row.map((v, c) => (
                    <div key={`${r}-${c}`} className="eh-mono text-sm text-center px-2 py-1 bg-[var(--paper)] rounded">
                      {fmt(v)}
                    </div>
                  ))
                )}
              </div>
            ) : (
              <p className="text-sm text-[var(--muted)]">Singular matrix — determinant is 0, so no inverse exists.</p>
            )}
          </div>

          {size === 2 && (
            <div className="eh-card p-3">
              <div className="eh-mono text-[10px] uppercase tracking-wider text-[var(--muted)] mb-2">Eigenvalues (λ² − tr·λ + det = 0)</div>
              <div className="flex gap-3">
                {eigen2.map((e, i) => (
                  <span key={i} className="eh-mono text-sm px-2 py-1 rounded" style={{ background: t.bg, color: t.fg }}>
                    λ{i + 1} = {e}
                  </span>
                ))}
              </div>
            </div>
          )}
          {size === 3 && (
            <p className="text-xs text-[var(--muted)] mt-3">
              3×3 eigenvalues need root-finding on a cubic characteristic polynomial — covered numerically in Unit 3
              (QR algorithm). This solver handles determinant and inverse for 3×3.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   WIDGET: PHYSICS — wave visualizer + pendulum calculator
   ============================================================ */
function PhysicsWidget({ trace }) {
  const t = TRACE[trace];
  const [mode, setMode] = useState("wave");
  const [amp, setAmp] = useState(40);
  const [freq, setFreq] = useState(1);
  const [wavelength, setWavelength] = useState(120);
  const [phase, setPhase] = useState(0);
  const [tNow, setTNow] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (mode !== "wave") return;
    let start = performance.now();
    const loop = (now) => {
      setTNow((now - start) / 1000);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [mode]);

  const W = 560, H = 200, mid = H / 2;
  const k = (2 * Math.PI) / wavelength;
  const omega = 2 * Math.PI * freq;
  const points = useMemo(() => {
    const pts = [];
    for (let x = 0; x <= W; x += 4) {
      const y = mid - amp * Math.sin(k * x - omega * tNow + (phase * Math.PI) / 180);
      pts.push(`${x},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  }, [amp, k, omega, tNow, phase]);

  const [length, setLength] = useState(1);
  const [g, setG] = useState(9.8);
  const period = 2 * Math.PI * Math.sqrt(length / g);

  return (
    <div>
      <div className="flex gap-2 mb-5">
        {[["wave", "Wave visualizer"], ["pendulum", "Pendulum calculator"]].map(([id, label]) => (
          <button
            key={id}
            onClick={() => setMode(id)}
            className={`eh-mono text-xs px-3 py-1.5 rounded border eh-focus ${mode === id ? "text-white" : "border-[var(--line)] text-[var(--muted)]"}`}
            style={mode === id ? { background: t.ring, borderColor: t.ring } : {}}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === "wave" ? (
        <div className="grid md:grid-cols-[1fr_240px] gap-6">
          <div className="eh-card p-3 overflow-hidden">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
              <line x1="0" y1={mid} x2={W} y2={mid} stroke="var(--line)" strokeWidth="1" />
              <polyline points={points} fill="none" stroke={t.ring} strokeWidth="2.5" strokeLinejoin="round" />
            </svg>
            <p className="eh-mono text-xs text-[var(--muted)] mt-2">
              y(x,t) = A·sin(kx − ωt + φ) · A={amp} · f={freq}Hz · λ={wavelength}
            </p>
          </div>
          <div>
            <Slider label="Amplitude (A)" value={amp} min={5} max={90} step={1} onChange={setAmp} unit=" px" />
            <Slider label="Frequency (f)" value={freq} min={0.1} max={3} step={0.1} onChange={setFreq} unit=" Hz" />
            <Slider label="Wavelength (λ)" value={wavelength} min={40} max={280} step={5} onChange={setWavelength} unit=" px" />
            <Slider label="Phase (φ)" value={phase} min={0} max={360} step={5} onChange={setPhase} unit="°" />
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-[240px_1fr] gap-6 items-start">
          <div>
            <Slider label="Length (L)" value={length} min={0.1} max={3} step={0.05} onChange={setLength} unit=" m" />
            <label className="block text-sm font-medium mb-1">Gravity</label>
            <div className="flex gap-2">
              {[["Earth", 9.8], ["Moon", 1.62], ["Mars", 3.71]].map(([name, val]) => (
                <button
                  key={name}
                  onClick={() => setG(val)}
                  className={`eh-mono text-xs px-2.5 py-1.5 rounded border eh-focus ${g === val ? "text-white" : "border-[var(--line)] text-[var(--muted)]"}`}
                  style={g === val ? { background: t.ring, borderColor: t.ring } : {}}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
          <div className="eh-card p-5">
            <div className="eh-mono text-[10px] uppercase tracking-wider text-[var(--muted)] mb-1">T = 2π√(L/g)</div>
            <div className="eh-display text-3xl font-semibold text-[var(--ink)]">{period.toFixed(3)} s</div>
            <p className="text-sm text-[var(--muted)] mt-2">
              A {length}m pendulum on a body with g = {g} m/s² completes one full swing in {period.toFixed(2)} seconds.
              Valid for small-angle oscillations (θ &lt; ~15°).
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   WIDGET: CHEMISTRY — molarity + dilution calculators
   ============================================================ */
function ChemistryWidget({ trace }) {
  const t = TRACE[trace];
  const [mode, setMode] = useState("molarity");
  const [mass, setMass] = useState("58.5");
  const [molar, setMolar] = useState("58.44");
  const [vol, setVol] = useState("1");
  const n = parseFloat(mass) / parseFloat(molar) || 0;
  const M = n / (parseFloat(vol) || 1);

  const [m1, setM1] = useState("2");
  const [v1, setV1] = useState("50");
  const [v2, setV2] = useState("200");
  const m2 = (parseFloat(m1) * parseFloat(v1)) / (parseFloat(v2) || 1);

  return (
    <div>
      <div className="flex gap-2 mb-5">
        {[["molarity", "Molarity from mass"], ["dilution", "Dilution (M₁V₁=M₂V₂)"]].map(([id, label]) => (
          <button
            key={id}
            onClick={() => setMode(id)}
            className={`eh-mono text-xs px-3 py-1.5 rounded border eh-focus ${mode === id ? "text-white" : "border-[var(--line)] text-[var(--muted)]"}`}
            style={mode === id ? { background: t.ring, borderColor: t.ring } : {}}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === "molarity" ? (
        <div className="grid md:grid-cols-[280px_1fr] gap-6">
          <div className="space-y-3">
            <NumberField label="Mass (g)" value={mass} onChange={setMass} />
            <NumberField label="Molar mass (g/mol)" value={molar} onChange={setMolar} />
            <NumberField label="Solution volume (L)" value={vol} onChange={setVol} />
          </div>
          <div className="eh-card p-5">
            <div className="grid grid-cols-2 gap-3 mb-3">
              <StatTile label="Moles (n)" value={n.toFixed(3) + " mol"} />
              <StatTile label="Molarity (M)" value={M.toFixed(3) + " mol/L"} />
            </div>
            <p className="text-sm text-[var(--muted)]">n = mass ÷ molar mass, then M = n ÷ volume. Default values model a saline (NaCl) solution.</p>
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-[280px_1fr] gap-6">
          <div className="space-y-3">
            <NumberField label="M₁ — stock molarity (mol/L)" value={m1} onChange={setM1} />
            <NumberField label="V₁ — stock volume (mL)" value={v1} onChange={setV1} />
            <NumberField label="V₂ — final volume (mL)" value={v2} onChange={setV2} />
          </div>
          <div className="eh-card p-5">
            <div className="eh-mono text-[10px] uppercase tracking-wider text-[var(--muted)] mb-1">M₂ — final concentration</div>
            <div className="eh-display text-3xl font-semibold text-[var(--ink)]">{Number.isFinite(m2) ? m2.toFixed(4) : "—"} mol/L</div>
            <p className="text-sm text-[var(--muted)] mt-2">Add {(parseFloat(v2) - parseFloat(v1) || 0).toFixed(1)} mL of solvent to {v1} mL of stock to reach {v2} mL total.</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   WIDGET: BIOLOGY — logistic / exponential growth model
   ============================================================ */
function BiologyWidget({ trace }) {
  const t = TRACE[trace];
  const [n0, setN0] = useState(50);
  const [r, setR] = useState(0.3);
  const [K, setK] = useState(1000);
  const [T, setT] = useState(40);
  const [showExp, setShowExp] = useState(true);

  const data = useMemo(() => {
    const rows = [];
    for (let time = 0; time <= T; time += 1) {
      const logistic = K / (1 + ((K - n0) / n0) * Math.exp(-r * time));
      const exponential = n0 * Math.exp(r * time);
      rows.push({ time, logistic: Math.round(logistic), exponential: Math.round(Math.min(exponential, K * 1.6)) });
    }
    return rows;
  }, [n0, r, K, T]);

  return (
    <div className="grid md:grid-cols-[240px_1fr] gap-6 items-start">
      <div>
        <Slider label="Initial population (N₀)" value={n0} min={1} max={200} step={1} onChange={setN0} />
        <Slider label="Growth rate (r)" value={r} min={0.05} max={1} step={0.01} onChange={setR} />
        <Slider label="Carrying capacity (K)" value={K} min={100} max={5000} step={50} onChange={setK} />
        <Slider label="Time horizon" value={T} min={10} max={100} step={5} onChange={setT} unit=" units" />
        <label className="flex items-center gap-2 text-sm mt-2">
          <input type="checkbox" checked={showExp} onChange={(e) => setShowExp(e.target.checked)} className="accent-[var(--amber)]" />
          Overlay unconstrained exponential growth
        </label>
      </div>
      <div className="eh-card p-3">
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
            <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
            <XAxis dataKey="time" tick={{ fontSize: 11, fontFamily: "IBM Plex Mono" }} label={{ value: "time", position: "insideBottom", offset: -2, fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11, fontFamily: "IBM Plex Mono" }} />
            <Tooltip contentStyle={{ fontFamily: "IBM Plex Mono", fontSize: 12 }} />
            <Legend wrapperStyle={{ fontSize: 12, fontFamily: "IBM Plex Mono" }} />
            <Line type="monotone" dataKey="logistic" name="Logistic N(t)" stroke={t.ring} strokeWidth={2.5} dot={false} />
            {showExp && <Line type="monotone" dataKey="exponential" name="Exponential (unlimited)" stroke="var(--muted)" strokeDasharray="4 3" strokeWidth={1.5} dot={false} />}
          </LineChart>
        </ResponsiveContainer>
        <p className="eh-mono text-xs text-[var(--muted)] mt-1 px-1">N(t) = K / (1 + ((K−N₀)/N₀)·e^(−rt)) — population growth slows as it approaches carrying capacity K.</p>
      </div>
    </div>
  );
}

/* ============================================================
   WIDGET: PYTHON — sandbox
   ============================================================ */
const PY_EXAMPLES = [
  {
    id: "factorial",
    title: "Factorial (recursion)",
    code: `def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(n))`,
    param: { label: "n", default: 6, min: 0, max: 15 },
    run: (n) => {
      let f = 1;
      for (let i = 2; i <= n; i++) f *= i;
      return `${f}`;
    },
  },
  {
    id: "fibonacci",
    title: "Fibonacci sequence",
    code: `def fib(n):\n    a, b = 0, 1\n    seq = []\n    for _ in range(n):\n        seq.append(a)\n        a, b = b, a + b\n    return seq\n\nprint(fib(n))`,
    param: { label: "n (terms)", default: 10, min: 1, max: 25 },
    run: (n) => {
      let a = 0, b = 1, seq = [];
      for (let i = 0; i < n; i++) { seq.push(a); [a, b] = [b, a + b]; }
      return `[${seq.join(", ")}]`;
    },
  },
  {
    id: "prime",
    title: "Prime check",
    code: `def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, int(n ** 0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\n\nprint(is_prime(n))`,
    param: { label: "n", default: 29, min: 0, max: 500 },
    run: (n) => {
      if (n < 2) return "False";
      for (let i = 2; i * i <= n; i++) if (n % i === 0) return "False";
      return "True";
    },
  },
  {
    id: "listcomp",
    title: "List comprehension — squares of evens",
    code: `squares = [x * x for x in range(n) if x % 2 == 0]\nprint(squares)`,
    param: { label: "n (range)", default: 12, min: 1, max: 40 },
    run: (n) => {
      const out = [];
      for (let x = 0; x < n; x++) if (x % 2 === 0) out.push(x * x);
      return `[${out.join(", ")}]`;
    },
  },
];

function evalPyExpression(src) {
  const s = src.replace(/\s+/g, "");
  let i = 0;
  const peek = () => s[i];
  const err = () => { throw new Error("Couldn't parse that expression"); };

  function parseNumber() {
    let start = i;
    while (i < s.length && /[0-9.]/.test(s[i])) i++;
    if (start === i) err();
    return parseFloat(s.slice(start, i));
  }
  function parseUnary() {
    if (peek() === "-") { i++; return -parseUnary(); }
    if (peek() === "(") {
      i++;
      const v = parseExpr();
      if (peek() !== ")") err();
      i++;
      return v;
    }
    return parseNumber();
  }
  function parsePow() {
    let base = parseUnary();
    if (s.slice(i, i + 2) === "**") { i += 2; return Math.pow(base, parsePow()); }
    return base;
  }
  function parseTerm() {
    let v = parsePow();
    while (true) {
      if (s.slice(i, i + 2) === "//") { i += 2; v = Math.floor(v / parsePow()); }
      else if (peek() === "*") { i++; v *= parsePow(); }
      else if (peek() === "/") { i++; v /= parsePow(); }
      else if (peek() === "%") { i++; v %= parsePow(); }
      else break;
    }
    return v;
  }
  function parseExpr() {
    let v = parseTerm();
    while (peek() === "+" || peek() === "-") {
      const op = s[i]; i++;
      v = op === "+" ? v + parseTerm() : v - parseTerm();
    }
    return v;
  }
  const result = parseExpr();
  if (i !== s.length) err();
  return result;
}

function PythonWidget({ trace }) {
  const t = TRACE[trace];
  const [active, setActive] = useState(PY_EXAMPLES[0].id);
  const ex = PY_EXAMPLES.find((e) => e.id === active);
  const [param, setParam] = useState(ex.param.default);
  const [output, setOutput] = useState(ex.run(ex.param.default));
  const [expr, setExpr] = useState("2 ** 10 - 7 // 2");
  const [exprResult, setExprResult] = useState(null);

  const selectExample = (e) => {
    setActive(e.id);
    setParam(e.param.default);
    setOutput(e.run(e.param.default));
  };
  const changeParam = (v) => {
    const num = Math.max(ex.param.min, Math.min(ex.param.max, Number(v) || 0));
    setParam(num);
    setOutput(ex.run(num));
  };
  const runExpr = () => {
    try { setExprResult({ ok: true, value: evalPyExpression(expr) }); }
    catch (e) { setExprResult({ ok: false, value: e.message }); }
  };

  return (
    <div>
      <p className="text-sm text-[var(--muted)] mb-4 max-w-2xl">
        This sandbox runs a curated set of examples with a live JS-equivalent engine in-browser, plus a real expression
        evaluator below.
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        {PY_EXAMPLES.map((e) => (
          <button
            key={e.id}
            onClick={() => selectExample(e)}
            className={`eh-mono text-xs px-3 py-1.5 rounded border eh-focus ${active === e.id ? "text-white" : "border-[var(--line)] text-[var(--muted)]"}`}
            style={active === e.id ? { background: t.ring, borderColor: t.ring } : {}}
          >
            {e.title}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="eh-card overflow-hidden">
          <div className="eh-mono text-[11px] px-3 py-2 bg-[var(--ink)] text-white flex items-center gap-2">
            <Terminal size={13} /> {ex.id}.py
          </div>
          <pre className="eh-mono text-[13px] leading-relaxed p-3 overflow-x-auto eh-scrollbar whitespace-pre">{ex.code}</pre>
        </div>
        <div className="eh-card p-3 flex flex-col">
          <div className="flex items-end gap-3 mb-3">
            <NumberField label={ex.param.label} value={param} onChange={changeParam} step="1" />
            <span className="eh-mono text-xs text-[var(--muted)] pb-1.5">min {ex.param.min} · max {ex.param.max}</span>
          </div>
          <div className="eh-mono text-[10px] uppercase tracking-wider text-[var(--muted)] mb-1">Output</div>
          <div className="eh-mono text-sm bg-[var(--ink)] text-[#8FE3B0] rounded px-3 py-3 flex-1">
            &gt;&gt;&gt; {output}
          </div>
        </div>
      </div>

      <div className="mt-5 eh-card p-4">
        <div className="eh-mono text-[10px] uppercase tracking-wider text-[var(--muted)] mb-2">Quick expression evaluator</div>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            placeholder="e.g. 2 ** 10 - 7 // 2"
            className="eh-mono flex-1 border border-[var(--line)] rounded px-3 py-2 text-sm eh-focus focus:border-[var(--cyan)]"
          />
          <button
            onClick={runExpr}
            className="eh-mono text-xs px-4 py-2 rounded text-white eh-focus flex items-center justify-center gap-1.5"
            style={{ background: t.ring }}
          >
            <Play size={13} /> Run
          </button>
        </div>
        {exprResult && (
          <p className={`eh-mono text-sm mt-2 ${exprResult.ok ? "text-[var(--graphite)]" : "text-[#B4423C]"}`}>
            {exprResult.ok ? `= ${exprResult.value}` : exprResult.value}
          </p>
        )}
        <p className="text-xs text-[var(--muted)] mt-2">Supports + − × ÷ % ** (power) and // (floor division), Python-style.</p>
      </div>
    </div>
  );
}

/* ============================================================
   WIDGET: STATISTICS — descriptive stats + histogram
   ============================================================ */
function StatsWidget({ trace }) {
  const t = TRACE[trace];
  const [raw, setRaw] = useState("12, 15, 14, 10, 18, 22, 19, 15, 16, 20, 13, 17");

  const stats = useMemo(() => {
    const nums = raw.split(/[,\s]+/).map((x) => parseFloat(x)).filter((x) => !isNaN(x));
    if (nums.length < 2) return null;
    const n = nums.length;
    const mean = nums.reduce((a, b) => a + b, 0) / n;
    const sorted = [...nums].sort((a, b) => a - b);
    const median = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
    const variance = nums.reduce((a, b) => a + (b - mean) ** 2, 0) / (n - 1);
    const std = Math.sqrt(variance);
    const freq = {};
    nums.forEach((x) => (freq[x] = (freq[x] || 0) + 1));
    const maxFreq = Math.max(...Object.values(freq));
    const modes = Object.keys(freq).filter((k) => freq[k] === maxFreq).map(Number);
    const min = sorted[0], max = sorted[n - 1];

    const bins = 7;
    const width = (max - min) / bins || 1;
    const hist = Array.from({ length: bins }, (_, i) => {
      const lo = min + i * width, hi = lo + width;
      const count = nums.filter((x) => (x >= lo && (x < hi || (i === bins - 1 && x <= hi)))).length;
      const center = lo + width / 2;
      const pdf = (1 / (std * Math.sqrt(2 * Math.PI))) * Math.exp(-((center - mean) ** 2) / (2 * variance));
      return { bin: `${lo.toFixed(1)}–${hi.toFixed(1)}`, count, normal: +(pdf * n * width).toFixed(2) };
    });

    return { n, mean, median, modes, std, variance, min, max, hist };
  }, [raw]);

  return (
    <div>
      <label className="block mb-4">
        <span className="eh-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">Data set (comma or space separated)</span>
        <textarea
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          rows={2}
          className="eh-mono mt-1 w-full border border-[var(--line)] rounded px-3 py-2 text-sm eh-focus focus:border-[var(--cyan)]"
        />
      </label>

      {stats ? (
        <div className="grid md:grid-cols-[220px_1fr] gap-6">
          <div className="grid grid-cols-2 gap-2 content-start">
            <StatTile label="n" value={stats.n} />
            <StatTile label="Mean" value={stats.mean.toFixed(2)} />
            <StatTile label="Median" value={stats.median.toFixed(2)} />
            <StatTile label="Mode" value={stats.modes.slice(0, 3).join(", ")} />
            <StatTile label="Std dev (s)" value={stats.std.toFixed(2)} />
            <StatTile label="Variance" value={stats.variance.toFixed(2)} />
            <StatTile label="Min" value={stats.min} />
            <StatTile label="Max" value={stats.max} />
          </div>
          <div className="eh-card p-3">
            <ResponsiveContainer width="100%" height={260}>
              <ComposedChart data={stats.hist} margin={{ top: 10, right: 10, left: -10, bottom: 20 }}>
                <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
                <XAxis dataKey="bin" tick={{ fontSize: 10, fontFamily: "IBM Plex Mono" }} angle={-20} textAnchor="end" height={45} />
                <YAxis tick={{ fontSize: 11, fontFamily: "IBM Plex Mono" }} />
                <Tooltip contentStyle={{ fontFamily: "IBM Plex Mono", fontSize: 12 }} />
                <Bar dataKey="count" name="Frequency" fill={t.ring} radius={[3, 3, 0, 0]} />
                <Line type="monotone" dataKey="normal" name="Normal fit" stroke="var(--ink)" strokeWidth={2} dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <p className="text-sm text-[var(--muted)]">Enter at least two numbers to see descriptive statistics.</p>
      )}
    </div>
  );
}

/* ============================================================
   WIDGET: DSA — sorting, stack/queue simulator, Big-O chart
   ============================================================ */
function bubbleSortSteps(arr) {
  const a = arr.slice(); const steps = [];
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      steps.push({ array: [...a], compare: [j, j + 1] });
      if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; steps.push({ array: [...a], compare: [j, j + 1], swap: true }); }
    }
  }
  steps.push({ array: [...a], compare: [] });
  return steps;
}
function selectionSortSteps(arr) {
  const a = arr.slice(); const steps = [];
  for (let i = 0; i < a.length - 1; i++) {
    let min = i;
    for (let j = i + 1; j < a.length; j++) {
      steps.push({ array: [...a], compare: [min, j] });
      if (a[j] < a[min]) min = j;
    }
    if (min !== i) { [a[i], a[min]] = [a[min], a[i]]; steps.push({ array: [...a], compare: [i, min], swap: true }); }
  }
  steps.push({ array: [...a], compare: [] });
  return steps;
}
function insertionSortSteps(arr) {
  const a = arr.slice(); const steps = [];
  for (let i = 1; i < a.length; i++) {
    let j = i;
    while (j > 0 && a[j - 1] > a[j]) {
      steps.push({ array: [...a], compare: [j - 1, j] });
      [a[j - 1], a[j]] = [a[j], a[j - 1]];
      steps.push({ array: [...a], compare: [j - 1, j], swap: true });
      j--;
    }
  }
  steps.push({ array: [...a], compare: [] });
  return steps;
}
const SORT_ALGOS = { bubble: { label: "Bubble sort", fn: bubbleSortSteps, big: "O(n²)" }, selection: { label: "Selection sort", fn: selectionSortSteps, big: "O(n²)" }, insertion: { label: "Insertion sort", fn: insertionSortSteps, big: "O(n²) worst" } };

function SortVisualizer({ t }) {
  const [algo, setAlgo] = useState("bubble");
  const [arr, setArr] = useState([54, 26, 93, 17, 77, 31, 44, 8]);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const steps = useMemo(() => SORT_ALGOS[algo].fn(arr), [algo, arr]);
  const cur = steps[Math.min(stepIdx, steps.length - 1)];

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= steps.length - 1) { setPlaying(false); return; }
    const id = setTimeout(() => setStepIdx((i) => i + 1), 350);
    return () => clearTimeout(id);
  }, [playing, stepIdx, steps.length]);

  const shuffle = () => {
    const next = Array.from({ length: 8 }, () => Math.floor(Math.random() * 95) + 5);
    setArr(next); setStepIdx(0); setPlaying(false);
  };
  const reset = () => { setStepIdx(0); setPlaying(false); };
  const max = Math.max(...cur.array);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {Object.entries(SORT_ALGOS).map(([id, a]) => (
          <button key={id} onClick={() => { setAlgo(id); reset(); }}
            className={`eh-mono text-xs px-3 py-1.5 rounded border eh-focus ${algo === id ? "text-white" : "border-[var(--line)] text-[var(--muted)]"}`}
            style={algo === id ? { background: t.ring, borderColor: t.ring } : {}}>
            {a.label} <span className="opacity-70">· {a.big}</span>
          </button>
        ))}
        <button onClick={shuffle} className="eh-mono text-xs px-3 py-1.5 rounded border border-[var(--line)] text-[var(--muted)] eh-focus ml-auto">Shuffle array</button>
      </div>

      <div className="eh-card p-4">
        <div className="flex items-end gap-1.5 h-48">
          {cur.array.map((v, i) => (
            <div key={i} className="flex-1 rounded-t transition-all duration-200 flex items-end justify-center text-[10px] eh-mono text-white pb-0.5"
              style={{
                height: `${(v / max) * 100}%`,
                background: cur.compare.includes(i) ? (cur.swap ? "#B4423C" : "var(--amber)") : t.ring,
              }}>
              {v}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 mt-4">
          <button onClick={() => setStepIdx((i) => Math.max(0, i - 1))} disabled={stepIdx === 0} className="eh-mono text-xs px-3 py-1.5 rounded border border-[var(--line)] eh-focus disabled:opacity-40">◀ Step back</button>
          <button onClick={() => setPlaying((p) => !p)} className="eh-mono text-xs px-3 py-1.5 rounded text-white eh-focus flex items-center gap-1" style={{ background: t.ring }}>
            <Play size={12} /> {playing ? "Pause" : "Play"}
          </button>
          <button onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))} disabled={stepIdx >= steps.length - 1} className="eh-mono text-xs px-3 py-1.5 rounded border border-[var(--line)] eh-focus disabled:opacity-40">Step forward ▶</button>
          <span className="eh-mono text-xs text-[var(--muted)] ml-auto">Step {Math.min(stepIdx, steps.length - 1) + 1} / {steps.length}</span>
        </div>
      </div>
    </div>
  );
}

function StackQueueSim({ t }) {
  const [stack, setStack] = useState([12, 45, 7]);
  const [queue, setQueue] = useState([3, 19, 8]);
  const [val, setVal] = useState(50);

  return (
    <div className="grid md:grid-cols-2 gap-5">
      <div className="eh-card p-4">
        <div className="eh-mono text-[10px] uppercase tracking-wider text-[var(--muted)] mb-2">Stack (LIFO) — top on the right</div>
        <div className="flex items-end gap-1.5 h-28 mb-3">
          {stack.map((v, i) => (
            <div key={i} className="eh-mono text-xs text-white rounded px-2 py-1.5" style={{ background: i === stack.length - 1 ? "var(--amber)" : t.ring }}>{v}</div>
          ))}
          {stack.length === 0 && <span className="text-xs text-[var(--muted)]">Empty stack</span>}
        </div>
        <div className="flex gap-2">
          <button onClick={() => setStack((s) => [...s, val])} className="eh-mono text-xs px-3 py-1.5 rounded text-white eh-focus" style={{ background: t.ring }}>Push {val}</button>
          <button onClick={() => setStack((s) => s.slice(0, -1))} disabled={!stack.length} className="eh-mono text-xs px-3 py-1.5 rounded border border-[var(--line)] eh-focus disabled:opacity-40">Pop</button>
        </div>
      </div>
      <div className="eh-card p-4">
        <div className="eh-mono text-[10px] uppercase tracking-wider text-[var(--muted)] mb-2">Queue (FIFO) — front on the left</div>
        <div className="flex items-end gap-1.5 h-28 mb-3">
          {queue.map((v, i) => (
            <div key={i} className="eh-mono text-xs text-white rounded px-2 py-1.5" style={{ background: i === 0 ? "var(--amber)" : t.ring }}>{v}</div>
          ))}
          {queue.length === 0 && <span className="text-xs text-[var(--muted)]">Empty queue</span>}
        </div>
        <div className="flex gap-2">
          <button onClick={() => setQueue((q) => [...q, val])} className="eh-mono text-xs px-3 py-1.5 rounded text-white eh-focus" style={{ background: t.ring }}>Enqueue {val}</button>
          <button onClick={() => setQueue((q) => q.slice(1))} disabled={!queue.length} className="eh-mono text-xs px-3 py-1.5 rounded border border-[var(--line)] eh-focus disabled:opacity-40">Dequeue</button>
        </div>
      </div>
      <div className="md:col-span-2">
        <NumberField label="Value to push / enqueue" value={val} onChange={(v) => setVal(Number(v) || 0)} step="1" />
      </div>
    </div>
  );
}

function BigOChart({ t }) {
  const data = useMemo(() => Array.from({ length: 16 }, (_, i) => {
    const n = i + 1;
    return { n, "O(log n)": +Math.log2(n).toFixed(2), "O(n)": n, "O(n log n)": +(n * Math.log2(n)).toFixed(2), "O(n²)": n * n };
  }), []);
  return (
    <div className="eh-card p-3">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
          <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
          <XAxis dataKey="n" tick={{ fontSize: 11, fontFamily: "IBM Plex Mono" }} label={{ value: "n (input size)", position: "insideBottom", offset: -2, fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11, fontFamily: "IBM Plex Mono" }} />
          <Tooltip contentStyle={{ fontFamily: "IBM Plex Mono", fontSize: 12 }} />
          <Legend wrapperStyle={{ fontSize: 12, fontFamily: "IBM Plex Mono" }} />
          <Line type="monotone" dataKey="O(log n)" stroke="var(--green)" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="O(n)" stroke={t.ring} strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="O(n log n)" stroke="var(--amber)" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="O(n²)" stroke="#B4423C" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function DSAWidget({ trace }) {
  const t = TRACE[trace];
  const [mode, setMode] = useState("sort");
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-5">
        {[["sort", "Sorting visualizer"], ["stackqueue", "Stack & queue simulator"], ["bigo", "Big-O growth chart"]].map(([id, label]) => (
          <button key={id} onClick={() => setMode(id)}
            className={`eh-mono text-xs px-3 py-1.5 rounded border eh-focus ${mode === id ? "text-white" : "border-[var(--line)] text-[var(--muted)]"}`}
            style={mode === id ? { background: t.ring, borderColor: t.ring } : {}}>
            {label}
          </button>
        ))}
      </div>
      {mode === "sort" && <SortVisualizer t={t} />}
      {mode === "stackqueue" && <StackQueueSim t={t} />}
      {mode === "bigo" && <BigOChart t={t} />}
    </div>
  );
}

const WIDGETS = {
  matrix: MatrixWidget,
  physics: PhysicsWidget,
  chemistry: ChemistryWidget,
  biology: BiologyWidget,
  python: PythonWidget,
  stats: StatsWidget,
  dsa: DSAWidget,
};

/* ============================================================
   TABS & LAYOUTS
   ============================================================ */
function RoadmapTab({ subject, progress, toggleUnit }) {
  const t = TRACE[subject.trace];
  const totalHours = subject.units.reduce((a, u) => a + u.hours, 0);
  const done = subject.units.filter((_, i) => progress[`${subject.id}-${i}`]).length;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4 mb-6">
        <StatTile label="Units" value={subject.units.length} />
        <StatTile label="Est. total time" value={`${totalHours} hrs`} />
        <StatTile label="Completed" value={`${done}/${subject.units.length}`} />
      </div>
      <div className="relative pl-6">
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[var(--line)]" />
        <div className="space-y-4">
          {subject.units.map((u, i) => {
            const key = `${subject.id}-${i}`;
            const isDone = !!progress[key];
            return (
              <div key={i} className="relative eh-card p-4">
                <button
                  onClick={() => toggleUnit(key)}
                  className="absolute -left-6 top-5 bg-[var(--paper)] rounded-full eh-focus"
                  aria-label={isDone ? "Mark unit incomplete" : "Mark unit complete"}
                >
                  {isDone ? <CheckCircle2 size={16} color={t.ring} /> : <Circle size={16} color="var(--line)" />}
                </button>
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div>
                    <div className="eh-mono text-[11px] text-[var(--muted)] mb-0.5">UNIT {i + 1}</div>
                    <h4 className="eh-display font-semibold text-[15px]">{u.title}</h4>
                  </div>
                  <span className="eh-mono text-xs px-2 py-1 rounded flex items-center gap-1 shrink-0" style={{ background: t.bg, color: t.fg }}>
                    <Clock size={12} /> {u.hours} hrs
                  </span>
                </div>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                  {u.topics.map((topic, j) => (
                    <li key={j} className="text-sm text-[var(--muted)] flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full" style={{ background: t.ring }} /> {topic}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function NoteCard({ subject, note, t, bookmarks, toggleBookmark }) {
  const [view, setView] = useState("theory");
  const key = `${subject.id}::${note.h}`;
  const saved = !!bookmarks[key];

  const numericals = note.numericals && note.numericals.length ? note.numericals : null;
  const examQs = note.examQuestions && note.examQuestions.length ? note.examQuestions : null;

  return (
    <div className="eh-card eh-reg-mark p-4 relative flex flex-col" style={{ color: t.ring }}>
      {toggleBookmark && (
        <button
          onClick={() => toggleBookmark(key)}
          className="absolute top-3 right-3 eh-focus"
          aria-label={saved ? "Remove bookmark" : "Save bookmark"}
        >
          {saved ? <BookmarkCheck size={16} color={t.ring} /> : <Bookmark size={16} color="var(--line)" />}
        </button>
      )}
      <h4 className="eh-display font-semibold text-[15px] mb-2.5 pr-6" style={{ color: "var(--graphite)" }}>
        {note.h}
      </h4>

      <div className="flex flex-wrap gap-1.5 mb-3">
        {[
          { id: "theory", label: "Theory & Formulas", icon: BookOpen },
          { id: "numericals", label: "Solved Numericals", icon: Crosshair },
          { id: "examqs", label: "Important Exam Questions", icon: ListChecks },
        ].map((v) => {
          const Icon = v.icon;
          const active = view === v.id;
          return (
            <button
              key={v.id}
              onClick={() => setView(v.id)}
              className="eh-mono text-[10px] px-2 py-1 rounded border eh-focus flex items-center gap-1 transition-colors"
              style={
                active
                  ? { background: t.ring, borderColor: t.ring, color: "#fff" }
                  : { borderColor: "var(--line)", color: "var(--muted)" }
              }
            >
              <Icon size={11} /> {v.label}
            </button>
          );
        })}
      </div>

      {view === "theory" && (
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          {note.body}
        </p>
      )}

      {view === "numericals" &&
        (numericals ? (
          <div className="space-y-2.5">
            {numericals.map((n, i) => (
              <div key={i} className="eh-dash rounded p-2.5">
                <p className="eh-mono text-xs mb-1 font-medium" style={{ color: t.ring }}>
                  Q{i + 1}. {n.problem}
                </p>
                <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                  {n.solution}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs italic" style={{ color: "var(--muted)" }}>
            No solved numericals added yet for "{note.h}". Check the Video Vault for worked examples.
          </p>
        ))}

      {view === "examqs" &&
        (examQs ? (
          <ul className="space-y-1.5">
            {examQs.map((q, i) => (
              <li key={i} className="text-xs flex items-start gap-1.5" style={{ color: "var(--muted)" }}>
                <span className="eh-mono shrink-0" style={{ color: t.ring }}>
                  Q{i + 1}.
                </span>
                <span>{q}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs italic" style={{ color: "var(--muted)" }}>
            Important exam questions for "{note.h}" haven't been added yet.
          </p>
        ))}
    </div>
  );
}

function NotesTab({ subject, bookmarks = {}, toggleBookmark }) {
  const t = TRACE[subject.trace];
  return (
    <div>
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <SectionLabel>Chapter notes &amp; cheat sheet</SectionLabel>
        <button
          className="eh-mono text-xs px-3 py-1.5 rounded border border-[var(--line)] text-[var(--muted)] flex items-center gap-1.5 eh-focus"
          onClick={() => window.print()}
        >
          <FileText size={13} /> Print / save as PDF
        </button>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {subject.notes.map((note, i) => (
          <NoteCard
            key={i}
            subject={subject}
            note={note}
            t={t}
            bookmarks={bookmarks}
            toggleBookmark={toggleBookmark}
          />
        ))}
      </div>
    </div>
  );
}

function VideoVaultTab({ subject }) {
  const t = TRACE[subject.trace];
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const videos = subject.videos || [];

  const filtered = videos.filter((v) => {
    const matchesFilter = filter === "all" || v.category === filter;
    const matchesQuery = v.title.toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesQuery;
  });

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <button
          onClick={() => setFilter("all")}
          className={`eh-mono text-xs px-3 py-1.5 rounded border eh-focus ${filter === "all" ? "text-white" : "border-[var(--line)] text-[var(--muted)]"}`}
          style={filter === "all" ? { background: t.ring, borderColor: t.ring } : {}}
        >
          All
        </button>
        {subject.videoCategories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`eh-mono text-xs px-3 py-1.5 rounded border eh-focus ${filter === c ? "text-white" : "border-[var(--line)] text-[var(--muted)]"}`}
            style={filter === c ? { background: t.ring, borderColor: t.ring } : {}}
          >
            {c}
          </button>
        ))}
        <div className="relative ml-auto">
          <Search size={14} className="absolute left-2.5 top-2.5 text-[var(--muted)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search videos"
            className="eh-mono text-xs pl-8 pr-3 py-2 border border-[var(--line)] rounded eh-focus focus:border-[var(--cyan)]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="eh-card eh-dash p-10 text-center">
          <Youtube size={28} className="mx-auto mb-3" color="var(--muted)" />
          <h4 className="eh-display font-semibold mb-1">No videos loaded yet</h4>
          <p className="text-sm text-[var(--muted)] max-w-md mx-auto">
            Add entries to <code className="eh-mono bg-[var(--paper-2)] px-1 py-0.5 rounded">subject.videos</code> with a
            title, category, YouTube ID, and timestamp.
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((v, i) => (
            <div key={i} className="eh-card overflow-hidden">
              <div className="aspect-video bg-black">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${v.youtubeId}${v.timestamp ? `?start=${v.timestamp}` : ""}`}
                  title={v.title}
                  allowFullScreen
                />
              </div>
              <div className="p-3">
                <span className="eh-mono text-[10px] px-1.5 py-0.5 rounded" style={{ background: t.bg, color: t.fg }}>{v.category}</span>
                <h5 className="text-sm font-medium mt-1.5">{v.title}</h5>
                {v.note && <p className="text-xs text-[var(--muted)] mt-1">{v.note}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function QuizTab({ subject, onFinishQuiz }) {
  const t = TRACE[subject.trace];
  const questions = QUIZZES[subject.id] || [];
  const [stage, setStage] = useState("start");
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (stage !== "running") return;
    timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timerRef.current);
  }, [stage]);

  const start = () => {
    setStage("running"); setQIdx(0); setSelected(null); setRevealed(false); setAnswers([]); setSeconds(0);
  };
  const pick = (i) => {
    if (revealed) return;
    setSelected(i);
    setRevealed(true);
    setAnswers((a) => [...a, i === questions[qIdx].answer]);
  };
  const next = () => {
    if (qIdx + 1 >= questions.length) {
      setStage("done");
      const score = answers.filter(Boolean).length;
      onFinishQuiz && onFinishQuiz(subject.id, score, questions.length);
    } else {
      setQIdx((i) => i + 1);
      setSelected(null);
      setRevealed(false);
    }
  };

  const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  if (!questions.length) return <p className="text-sm text-[var(--muted)]">No quiz questions loaded for this subject yet.</p>;

  if (stage === "start") {
    return (
      <div className="eh-card eh-dash p-8 text-center max-w-md mx-auto">
        <HelpCircle size={26} className="mx-auto mb-3" color={t.ring} />
        <h4 className="eh-display font-semibold text-lg mb-1">{subject.name} quiz</h4>
        <p className="text-sm text-[var(--muted)] mb-5">{questions.length} questions · MCQ &amp; true/false · instant feedback.</p>
        <button onClick={start} className="eh-mono text-xs px-5 py-2.5 rounded text-white eh-focus inline-flex items-center gap-1.5" style={{ background: t.ring }}>
          <Play size={13} /> Start quiz
        </button>
      </div>
    );
  }

  if (stage === "done") {
    const score = answers.filter(Boolean).length;
    const pct = Math.round((score / questions.length) * 100);
    const weak = pct < 70;
    return (
      <div className="eh-card p-8 text-center max-w-md mx-auto">
        <Trophy size={26} className="mx-auto mb-3" color={t.ring} />
        <div className="eh-display text-3xl font-semibold">{score}/{questions.length}</div>
        <p className="text-sm text-[var(--muted)] mt-1 mb-5">{pct}% correct · finished in {fmtTime(seconds)}</p>
        {weak && (
          <div className="eh-card p-3 mb-4 text-left" style={{ background: t.bg }}>
            <p className="text-xs" style={{ color: t.fg }}>
              <strong>Review weak topics:</strong> revisit Notes tab for {subject.name} before retaking.
            </p>
          </div>
        )}
        <button onClick={start} className="eh-mono text-xs px-5 py-2.5 rounded border border-[var(--line)] eh-focus inline-flex items-center gap-1.5">
          <RotateCcw size={13} /> Retake quiz
        </button>
      </div>
    );
  }

  const question = questions[qIdx];
  return (
    <div className="max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-3">
        <span className="eh-mono text-xs text-[var(--muted)]">Question {qIdx + 1} / {questions.length}</span>
        <span className="eh-mono text-xs flex items-center gap-1 text-[var(--muted)]"><Timer size={13} /> {fmtTime(seconds)}</span>
      </div>
      <div className="w-full h-1.5 rounded-full bg-[var(--paper-2)] mb-5 overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${(qIdx / questions.length) * 100}%`, background: t.ring }} />
      </div>
      <div className="eh-card p-5">
        <h4 className="font-medium mb-4">{question.q}</h4>
        <div className="space-y-2">
          {question.options.map((opt, i) => {
            const isCorrect = i === question.answer;
            const isSelected = i === selected;
            let cls = "border-[var(--line)]";
            if (revealed && isCorrect) cls = "border-[var(--green)] bg-[#E4F6EC]";
            else if (revealed && isSelected && !isCorrect) cls = "border-[#D6678B] bg-[#FBE7ED]";
            return (
              <button
                key={i}
                onClick={() => pick(i)}
                className={`w-full text-left text-sm px-4 py-2.5 rounded border eh-focus flex items-center justify-between gap-2 ${cls}`}
              >
                {opt}
                {revealed && isCorrect && <CheckCircle2 size={15} color="#1F7A50" />}
                {revealed && isSelected && !isCorrect && <XCircle size={15} color="#9C3A56" />}
              </button>
            );
          })}
        </div>
        {revealed && (
          <div className="mt-4 p-3 rounded" style={{ background: t.bg }}>
            <p className="text-sm" style={{ color: t.fg }}>{question.explain}</p>
          </div>
        )}
        <div className="flex justify-end mt-4">
          {revealed && (
            <button onClick={next} className="eh-mono text-xs px-4 py-2 rounded text-white eh-focus" style={{ background: t.ring }}>
              {qIdx + 1 >= questions.length ? "See results" : "Next question"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function SubjectHub({ subject, progress, toggleUnit, onBack, onFinishQuiz, openTab, tabToken, bookmarks, toggleBookmark }) {
  const [tab, setTab] = useState(openTab || "roadmap");
  useEffect(() => { if (openTab) setTab(openTab); }, [tabToken, subject.id]);
  const t = TRACE[subject.trace];
  const Icon = subject.icon;
  const Widget = WIDGETS[subject.widget];

  return (
    <div>
      <div className="eh-blueprint-bg rounded-b-lg px-6 sm:px-10 py-8 relative overflow-hidden">
        <button onClick={onBack} className="eh-mono text-xs text-white/60 hover:text-white/90 mb-4 eh-focus flex items-center gap-1">
          ← All subjects
        </button>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded flex items-center justify-center shrink-0" style={{ background: "rgba(255,255,255,0.1)" }}>
            <Icon size={22} color="white" />
          </div>
          <div>
            <h1 className="eh-display text-2xl sm:text-3xl font-semibold text-white">{subject.name}</h1>
            <p className="text-white/60 text-sm mt-0.5">{subject.tagline}</p>
          </div>
        </div>
      </div>

      <div className="sticky top-0 z-10 bg-[var(--paper)]/95 backdrop-blur border-b border-[var(--line)] px-6 sm:px-10">
        <div className="flex gap-1 overflow-x-auto eh-scrollbar">
          {[
            { id: "roadmap", label: "Roadmap", icon: ListChecks },
            { id: "notes", label: "Notes", icon: PenSquare },
            { id: "widget", label: "Interactive widget", icon: Zap },
            { id: "quiz", label: "Quiz", icon: HelpCircle },
            { id: "videos", label: "Video vault", icon: Youtube },
          ].map((tb) => {
            const TIcon = tb.icon;
            const activeTab = tab === tb.id;
            return (
              <button
                key={tb.id}
                onClick={() => setTab(tb.id)}
                className={`eh-tab flex items-center gap-1.5 px-3.5 py-3 border-b-2 whitespace-nowrap eh-focus ${
                  activeTab ? "border-current" : "border-transparent text-[var(--muted)]"
                }`}
                style={activeTab ? { color: t.ring } : {}}
              >
                <TIcon size={14} /> {tb.label.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-6 sm:px-10 py-7">
        {tab === "roadmap" && <RoadmapTab subject={subject} progress={progress} toggleUnit={toggleUnit} />}
        {tab === "notes" && <NotesTab subject={subject} bookmarks={bookmarks} toggleBookmark={toggleBookmark} />}
        {tab === "widget" && <Widget trace={subject.trace} />}
        {tab === "quiz" && <QuizTab subject={subject} onFinishQuiz={onFinishQuiz} />}
        {tab === "videos" && <VideoVaultTab subject={subject} />}
      </div>
    </div>
  );
}

function Dashboard({ progress, onOpen, streak = 1, quizScores = {} }) {
  const quizzesTaken = Object.keys(quizScores).length;
  return (
    <div>
      <div className="eh-blueprint-bg px-6 sm:px-10 py-14 sm:py-20 relative overflow-hidden rounded-b-lg">
        <div className="relative max-w-2xl">
          <div className="eh-mono text-[11px] tracking-widest text-[var(--cyan)] uppercase mb-3">First-year engineering, drafted clearly</div>
          <h1 className="eh-display text-3xl sm:text-5xl font-semibold text-white leading-tight">
            EngiHub
          </h1>
          <p className="text-white/70 mt-3 text-base sm:text-lg max-w-lg">
            One drafting table for all seven subjects your first year throws at you.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <span className="eh-mono text-xs px-3 py-1.5 rounded bg-white/10 text-white flex items-center gap-1.5"><Flame size={13} color="var(--amber)" /> {streak}-day streak</span>
            <span className="eh-mono text-xs px-3 py-1.5 rounded bg-white/10 text-white flex items-center gap-1.5"><Trophy size={13} color="var(--amber)" /> {quizzesTaken} quiz{quizzesTaken === 1 ? "" : "zes"} completed</span>
            <span className="eh-mono text-xs px-3 py-1.5 rounded bg-white/10 text-white flex items-center gap-1.5"><Command size={13} /> Ctrl/⌘+K to search</span>
            <span className="eh-mono text-xs px-3 py-1.5 rounded bg-white/10 text-white flex items-center gap-1.5"><Sparkles size={13} color="var(--amber)" /> Ask EngiVoice</span>
          </div>
        </div>
      </div>

      <div className="px-6 sm:px-10 py-8">
        <SectionLabel>Subject hubs</SectionLabel>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SUBJECTS.map((s) => {
            const Icon = s.icon;
            const t = TRACE[s.trace];
            const done = s.units.filter((_, i) => progress[`${s.id}-${i}`]).length;
            const pct = Math.round((done / s.units.length) * 100);
            return (
              <button
                key={s.id}
                onClick={() => onOpen(s.id)}
                className="eh-card eh-reg-mark text-left p-5 hover:shadow-md transition-shadow eh-focus group"
                style={{ color: t.ring }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded flex items-center justify-center" style={{ background: t.bg }}>
                    <Icon size={18} color={t.fg} />
                  </div>
                  <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" color="var(--muted)" />
                </div>
                <h3 className="eh-display font-semibold text-[15px] mb-1" style={{ color: "var(--graphite)" }}>{s.name}</h3>
                <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>{s.tagline}</p>
                <div className="w-full h-1.5 rounded-full bg-[var(--paper-2)] overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, background: t.ring }} />
                </div>
                <div className="eh-mono text-[10px] mt-1.5" style={{ color: "var(--muted)" }}>{done}/{s.units.length} units complete</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function BookmarksPage({ bookmarks, onOpen }) {
  const entries = Object.keys(bookmarks).filter((k) => bookmarks[k]);
  const items = entries.map((key) => {
    const [subjectId, noteH] = key.split("::");
    const subject = SUBJECTS.find((s) => s.id === subjectId);
    const note = subject && subject.notes.find((n) => n.h === noteH);
    return subject && note ? { subject, note } : null;
  }).filter(Boolean);

  return (
    <div className="px-6 sm:px-10 py-8">
      <SectionLabel>Bookmarked notes</SectionLabel>
      {items.length === 0 ? (
        <div className="eh-card eh-dash p-10 text-center">
          <Bookmark size={26} className="mx-auto mb-3" color="var(--muted)" />
          <h4 className="eh-display font-semibold mb-1">Nothing saved yet</h4>
          <p className="text-sm text-[var(--muted)] max-w-md mx-auto">
            Star a formula or definition from any subject's Notes tab to save it here.
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {items.map(({ subject, note }, i) => {
            const t = TRACE[subject.trace];
            return (
              <button key={i} onClick={() => onOpen(subject.id, "notes")} className="eh-card text-left p-4 eh-focus">
                <span className="eh-mono text-[10px] px-1.5 py-0.5 rounded" style={{ background: t.bg, color: t.fg }}>{subject.name}</span>
                <h4 className="eh-display font-semibold text-[14px] mt-2 mb-1">{note.h}</h4>
                <p className="text-xs text-[var(--muted)] leading-relaxed">{note.body}</p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function buildSearchIndex() {
  const idx = [];
  SUBJECTS.forEach((s) => {
    s.units.forEach((u) => idx.push({ kind: "Roadmap", label: u.title, sub: s.name, subjectId: s.id, tab: "roadmap" }));
    s.notes.forEach((n) => idx.push({ kind: "Note", label: n.h, sub: s.name, subjectId: s.id, tab: "notes" }));
    (QUIZZES[s.id] || []).forEach((q) => idx.push({ kind: "Quiz", label: q.q, sub: s.name, subjectId: s.id, tab: "quiz" }));
    idx.push({ kind: "Widget", label: `${s.name} interactive widget`, sub: s.name, subjectId: s.id, tab: "widget" });
  });
  return idx;
}
const SEARCH_INDEX = buildSearchIndex();

function SearchModal({ open, onClose, onNavigate }) {
  const [q, setQ] = useState("");
  const inputRef = useRef(null);
  useEffect(() => { if (open) { setQ(""); setTimeout(() => inputRef.current?.focus(), 30); } }, [open]);
  if (!open) return null;

  const results = q.trim()
    ? SEARCH_INDEX.filter((r) => r.label.toLowerCase().includes(q.toLowerCase())).slice(0, 8)
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/40" onClick={onClose}>
      <div className="eh-card eh-modal-in w-full max-w-lg overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--line)]">
          <Search size={16} color="var(--muted)" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search notes, quizzes, roadmaps, widgets…"
            className="flex-1 text-sm bg-transparent outline-none"
          />
          <kbd className="eh-mono text-[10px] px-1.5 py-0.5 rounded border border-[var(--line)] text-[var(--muted)]">esc</kbd>
        </div>
        <div className="max-h-80 overflow-y-auto eh-scrollbar">
          {q.trim() && results.length === 0 && (
            <p className="text-sm text-[var(--muted)] px-4 py-6 text-center">No matches for "{q}"</p>
          )}
          {results.map((r, i) => (
            <button
              key={i}
              onClick={() => { onNavigate(r.subjectId, r.tab); onClose(); }}
              className="w-full text-left px-4 py-2.5 hover:bg-[var(--paper-2)] eh-focus flex items-center justify-between gap-3"
            >
              <span>
                <span className="text-sm">{r.label}</span>
                <span className="block text-xs text-[var(--muted)]">{r.sub}</span>
              </span>
              <span className="eh-mono text-[10px] text-[var(--muted)] shrink-0">{r.kind}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function EngiVoice({ onNavigate }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      onClick={() => setOpen((o) => !o)}
      className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full text-white shadow-lg flex items-center justify-center eh-focus"
      style={{ background: "var(--ink)" }}
      aria-label="Open EngiVoice assistant"
    >
      <Sparkles size={20} color="var(--amber)" />
    </button>
  );
}

function Sidebar({ current, onSelect, open, onClose, bookmarkCount, streak, darkMode, onToggleDark, onOpenSearch }) {
  return (
    <>
      {open && <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={onClose} />}
      <aside className={`fixed lg:sticky top-0 h-screen w-64 shrink-0 z-40 eh-blueprint-bg transition-transform duration-200 flex flex-col ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">
          <div className="flex items-center gap-2 text-white">
            <GraduationCap size={20} color="#E8940C" />
            <span className="eh-display font-semibold text-[15px]">EngiHub</span>
          </div>
          <button onClick={onClose} className="lg:hidden text-white/70 eh-focus"><X size={18} /></button>
        </div>

        <button onClick={onOpenSearch} className="mx-3 mt-3 eh-mono text-xs text-white/60 hover:text-white/90 border border-white/10 rounded px-3 py-2 flex items-center justify-between eh-focus">
          <span className="flex items-center gap-1.5"><Search size={13} /> Search</span>
          <span className="flex items-center gap-1 text-white/35"><Command size={11} />K</span>
        </button>

        <nav className="px-3 py-3 overflow-y-auto eh-scrollbar flex-1">
          <button
            onClick={() => onSelect("dashboard")}
            className={`eh-mono w-full text-left text-xs px-3 py-2.5 rounded mb-1 flex items-center gap-2 eh-focus ${
              current === "dashboard" ? "bg-white/10 text-white" : "text-white/60 hover:text-white/90"
            }`}
          >
            <BookOpen size={14} /> DASHBOARD
          </button>
          <button
            onClick={() => onSelect("bookmarks")}
            className={`eh-mono w-full text-left text-xs px-3 py-2.5 rounded mb-1 flex items-center justify-between eh-focus ${
              current === "bookmarks" ? "bg-white/10 text-white" : "text-white/60 hover:text-white/90"
            }`}
          >
            <span className="flex items-center gap-2"><Bookmark size={14} /> BOOKMARKS</span>
            {bookmarkCount > 0 && <span className="text-[10px] bg-white/15 rounded-full px-1.5">{bookmarkCount}</span>}
          </button>

          <div className="eh-mono text-[10px] tracking-widest text-white/35 uppercase px-3 pt-4 pb-1.5">Subjects</div>
          {SUBJECTS.map((s) => {
            const Icon = s.icon;
            const t = TRACE[s.trace];
            const active = current === s.id;
            return (
              <button
                key={s.id}
                onClick={() => onSelect(s.id)}
                className={`w-full text-left text-[13px] px-3 py-2.5 rounded mb-0.5 flex items-center gap-2.5 eh-focus ${
                  active ? "bg-white/10 text-white" : "text-white/60 hover:text-white/90"
                }`}
              >
                <Icon size={15} color={active ? t.ring : "currentColor"} />
                <span className="leading-tight">{s.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="px-3 py-3 border-t border-white/10 flex items-center justify-between">
          <div className="eh-mono text-[11px] text-white/60 flex items-center gap-1.5">
            <Flame size={14} color="var(--amber)" /> {streak}-day streak
          </div>
          <button onClick={onToggleDark} className="text-white/60 hover:text-white/90 eh-focus" aria-label="Toggle dark mode">
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </aside>
    </>
  );
}

export default function EngiHub() {
  const [current, setCurrent] = useState("dashboard");
  const [navOpen, setNavOpen] = useState(false);
  const [progress, setProgress] = useState({});
  const [bookmarks, setBookmarks] = useState({});
  const [darkMode, setDarkMode] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openTab, setOpenTab] = useState("roadmap");
  const [tabToken, setTabToken] = useState(0);
  const [quizScores, setQuizScores] = useState({});
  const [streak, setStreak] = useState(1);

  const toggleUnit = (key) => setProgress((p) => ({ ...p, [key]: !p[key] }));
  const toggleBookmark = (key) => setBookmarks((b) => ({ ...b, [key]: !b[key] }));
  const subject = SUBJECTS.find((s) => s.id === current);
  const bookmarkCount = Object.values(bookmarks).filter(Boolean).length;

  const navigate = (id, tab = "roadmap") => {
    setCurrent(id);
    setOpenTab(tab);
    setTabToken((x) => x + 1);
    setNavOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFinishQuiz = (subjectId, score, total) => {
    setQuizScores((qs) => ({ ...qs, [subjectId]: { score, total } }));
    setStreak((s) => s + 1);
  };

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearchOpen((o) => !o); }
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="eh-root" data-theme={darkMode ? "dark" : "light"}>
      <GlobalStyle />
      <div className="flex">
        <Sidebar
          current={current} onSelect={navigate} open={navOpen} onClose={() => setNavOpen(false)}
          bookmarkCount={bookmarkCount} streak={streak} darkMode={darkMode}
          onToggleDark={() => setDarkMode((d) => !d)} onOpenSearch={() => setSearchOpen(true)}
        />
        <div className="flex-1 min-w-0">
          <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-[var(--line)] bg-[var(--paper)] sticky top-0 z-20">
            <button onClick={() => setNavOpen(true)} className="eh-focus"><Menu size={20} /></button>
            <div className="eh-display font-semibold text-sm flex items-center gap-1.5"><GraduationCap size={16} color="var(--amber)" /> EngiHub</div>
            <button onClick={() => setSearchOpen(true)} className="eh-focus"><Search size={18} /></button>
          </div>

          {current === "bookmarks" ? (
            <BookmarksPage bookmarks={bookmarks} onOpen={navigate} />
          ) : subject ? (
            <SubjectHub
              subject={subject} progress={progress} toggleUnit={toggleUnit} onBack={() => navigate("dashboard")}
              onFinishQuiz={handleFinishQuiz} openTab={openTab} tabToken={tabToken}
              bookmarks={bookmarks} toggleBookmark={toggleBookmark}
            />
          ) : (
            <Dashboard progress={progress} onOpen={navigate} streak={streak} quizScores={quizScores} />
          )}

          <footer className="px-6 sm:px-10 py-8 border-t border-[var(--line)] mt-4">
            <p className="eh-mono text-[11px] text-[var(--muted)]">EngiHub · First-year engineering portal</p>
          </footer>
        </div>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={navigate} />
      <EngiVoice onNavigate={navigate} />
    </div>
  );
}
