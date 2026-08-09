import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Grid3x3, Waves, TestTube, Leaf, Code2, Sigma, Video, Menu, X, Search,
  Clock, Layers, Terminal, Zap, ChevronRight, ChevronDown, CheckCircle2,
  Circle, Play, ArrowRight, BookOpen, GraduationCap, PenSquare, ListChecks,
  FileText, Crosshair, Mic, MicOff, Volume2, VolumeX, Bookmark, BookmarkCheck,
  Moon, Sun, Command, Flame, Trophy, XCircle, Timer, RotateCcw, HelpCircle,
  Sparkles, Boxes, ArrowUpDown, FileCode
} from "lucide-react";
import {
  ResponsiveContainer, LineChart, Line, ComposedChart, Bar, BarChart,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from "recharts";

/* ============================================================
   DESIGN TOKENS & STYLING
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
      --formula-bg: #1E293B;
      --formula-text: #38BDF8;
      font-family: 'IBM Plex Sans', ui-sans-serif, system-ui, sans-serif;
      color: var(--graphite);
      background: var(--paper);
      min-height: 100vh;
      position: relative;
    }

    .eh-root[data-theme="dark"] {
      --paper: #090D16;
      --paper-2: #121A29;
      --line: #223042;
      --graphite: #F1F5F9;
      --muted: #A0B2C6;
      --white: #111827;
      --formula-bg: #0F172A;
      --formula-text: #38BDF8;
    }

    .eh-root[data-theme="dark"] .eh-card { 
      background: var(--white); 
      border-color: var(--line); 
      color: var(--graphite);
    }
    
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

    .eh-blueprint-bg {
      background-color: var(--ink);
      background-image:
        linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px);
      background-size: 16px 16px;
    }
    
    .eh-card {
      background: var(--white);
      border: 1px solid var(--line);
      border-radius: 6px;
    }
    .eh-dash { border: 1.5px dashed var(--line); }
    .eh-focus:focus-visible {
      outline: 2px solid var(--amber);
      outline-offset: 2px;
    }
    .eh-scrollbar::-webkit-scrollbar { height: 8px; width: 8px; }
    .eh-scrollbar::-webkit-scrollbar-thumb { background: var(--line); border-radius: 4px; }

    .eh-tab {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 12px;
      letter-spacing: 0.04em;
    }
    .eh-lab, .eh-lab input, .eh-lab textarea, .eh-lab select, .eh-lab button {
      font-size: 16px;
    }
    .eh-lab input, .eh-lab textarea, .eh-lab select {
      color: var(--ink);
      background: var(--white);
      font-size: 17px;
      line-height: 1.5;
      font-weight: 600;
    }
    .eh-lab button { color: var(--ink); }
    .lab-help { font-size: 15px; line-height: 1.6; color: var(--graphite); }
    .strong-help { color: var(--ink); font-weight: 500; }
    .lab-title { font-family: 'IBM Plex Mono', monospace; font-size: 11px; letter-spacing: .12em; font-weight: 700; color: var(--muted); }
    .lab-big { font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700; margin-top: 4px; }
    .lab-code, .lab-equation, .lab-matrix-output { font-family: 'IBM Plex Mono', monospace; font-size: 16px; line-height: 1.6; }
    .lab-equation { padding: 14px 16px; border-radius: 8px; background: var(--formula-bg); color: var(--formula-text); overflow-x: auto; }
    .lab-matrix-output { padding: 16px; border-radius: 8px; background: var(--ink); color: #D9FBE8; }
    .lab-button { border: 0; color: #fff; padding: 10px 14px; border-radius: 7px; font-family: 'IBM Plex Mono', monospace; font-size: 13px; font-weight: 700; cursor: pointer; }
    .matrix-board { display: flex; align-items: center; justify-content: center; gap: 12px; padding: 18px; border-radius: 10px; background: var(--paper-2); }
    .matrix-grid { display: grid; grid-template-columns: repeat(2, minmax(90px, 1fr)); gap: 12px; width: min(360px, 100%); }
    .matrix-bracket { font-size: 70px; line-height: .7; font-weight: 300; color: var(--muted); }
    .matrix-inline { display: grid; grid-template-columns: repeat(4, minmax(90px, 1fr)); gap: 12px; }
    .area-visual { height: 110px; border-radius: 10px; background: repeating-linear-gradient(90deg, var(--paper-2) 0, var(--paper-2) 9px, var(--line) 10px); display: flex; align-items: flex-end; overflow: hidden; }
    .area-fill { height: 100%; opacity: .75; transition: width .2s ease; }
    @media (max-width: 640px) { .matrix-inline { grid-template-columns: repeat(2, 1fr); } .matrix-bracket { font-size: 50px; } }

    /* Dark-theme readability fixes for the Interactive Learning Lab */
    .eh-root[data-theme="dark"] .eh-lab,
    .eh-root[data-theme="dark"] .eh-lab .lab-help,
    .eh-root[data-theme="dark"] .eh-lab p,
    .eh-root[data-theme="dark"] .eh-lab label,
    .eh-root[data-theme="dark"] .eh-lab span,
    .eh-root[data-theme="dark"] .eh-lab h1,
    .eh-root[data-theme="dark"] .eh-lab h2,
    .eh-root[data-theme="dark"] .eh-lab h3,
    .eh-root[data-theme="dark"] .eh-lab h4 {
      color: #EAF2F8;
    }

    .eh-root[data-theme="dark"] .eh-lab .strong-help,
    .eh-root[data-theme="dark"] .eh-lab .lab-big {
      color: #F8FAFC;
    }

    .eh-root[data-theme="dark"] .eh-lab .lab-title {
      color: #B8C7D9;
    }

    .eh-root[data-theme="dark"] .eh-lab input,
    .eh-root[data-theme="dark"] .eh-lab textarea,
    .eh-root[data-theme="dark"] .eh-lab select {
      color: #F8FAFC !important;
      background: #182334 !important;
      border-color: #42546A !important;
      caret-color: #F8FAFC;
    }

    .eh-root[data-theme="dark"] .eh-lab input::placeholder,
    .eh-root[data-theme="dark"] .eh-lab textarea::placeholder {
      color: #9FB0C3 !important;
      opacity: 1;
    }

    .eh-root[data-theme="dark"] .eh-lab select option {
      color: #F8FAFC;
      background: #182334;
    }

    .eh-root[data-theme="dark"] .eh-lab button {
      color: #F8FAFC;
    }

    .eh-root[data-theme="dark"] .eh-lab .lab-equation {
      color: #7DD3FC;
      background: #0B1322;
      border: 1px solid #263B53;
    }

    .eh-root[data-theme="dark"] .eh-lab .lab-matrix-output {
      color: #D9FBE8;
      background: #0B1322;
      border: 1px solid #263B53;
    }

    .eh-root[data-theme="dark"] .eh-lab .matrix-board {
      background: #151F2E;
      border: 1px solid #2D4055;
    }

    .eh-root[data-theme="dark"] .eh-lab .matrix-bracket {
      color: #C6D4E2;
    }

    .eh-root[data-theme="dark"] .eh-lab .lab-button {
      color: #FFFFFF !important;
    }

    .eh-root[data-theme="dark"] .eh-lab .eh-card {
      color: #EAF2F8;
    }

    .eh-root[data-theme="dark"] .eh-lab .eh-card input,
    .eh-root[data-theme="dark"] .eh-lab .eh-card textarea,
    .eh-root[data-theme="dark"] .eh-lab .eh-card select {
      color: #F8FAFC !important;
      background: #182334 !important;
    }

    .eh-root[data-theme="dark"] .eh-lab .area-visual {
      background: repeating-linear-gradient(90deg, #1B2838 0, #1B2838 9px, #34485E 10px);
    }

  `}</style>
);

/* ============================================================
   COMPLETE SYLLABUS SUBJECT DATA (EVERY TOPIC & DERIVATION)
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
    tagline: "Linear systems, eigenstructure, and multivariable calculus",
    icon: Grid3x3,
    trace: "cyan",
    widget: "matrix",
    units: [
      { title: "Matrices & Linear Systems", hours: 7, topics: ["Rank via echelon form", "Solving AX = B", "Inverse by Gauss-Jordan", "Eigenvalues & eigenvectors", "Cayley-Hamilton theorem"] },
      { title: "Single Variable Calculus", hours: 6, topics: ["Rolle's theorem", "Lagrange's & Cauchy's mean value theorems", "Taylor's & Maclaurin's series", "L'Hôpital's rule"] },
      { title: "Multivariable Calculus", hours: 6, topics: ["Partial differentiation", "Total derivatives", "Jacobians", "Maxima & minima", "Lagrange multipliers"] },
      { title: "Multiple Integrals", hours: 6, topics: ["Double & triple integrals", "Change of order of integration", "Polar / cylindrical transforms", "Area & volume"] },
      { title: "Vector Calculus", hours: 6, topics: ["Gradient, divergence, curl", "Green's theorem", "Gauss divergence theorem", "Stokes' theorem"] },
    ],
    notes: [
      {
        h: "Unit 1: Rank of a Matrix, Echelon Form & Linear Systems",
        aliases: ["rank", "echelon form", "gauss jordan", "consistency", "ax=b"],
        body: "The rank of a matrix A is the maximum number of linearly independent row or column vectors. To find rank, reduce A to Row Echelon Form using elementary row operations: (1) all non-zero rows are above zero rows, (2) leading entry of a row moves strictly right. The system AX = B is consistent if rank(A) = rank([A|B]). It has a unique solution when rank = n, and infinitely many solutions when rank = r < n.",
        formulas: [
          { name: "Consistency Condition", formula: "rank(A) = rank([A|B])" },
          { name: "Unique Solution Criterion", formula: "rank(A) = rank([A|B]) = n (number of variables)" },
          { name: "Infinite Solutions Criterion", formula: "rank(A) = rank([A|B]) = r < n (depends on n - r free parameters)" },
          { name: "Gauss-Jordan Inverse", formula: "[A | I] ──(Row Operations)──> [I | A⁻¹]" }
        ],
        numericals: [
          { problem: "Find rank of A = [[1, 2, 3], [2, 4, 6], [3, 6, 10]].", solution: "Step 1: R2 → R2 − 2R1 gives [0, 0, 0].\nStep 2: R3 → R3 − 3R1 gives [0, 0, 1].\nStep 3: Swap R2 and R3 to obtain Row Echelon Form: [[1, 2, 3], [0, 0, 1], [0, 0, 0]].\nStep 4: Non-zero rows = 2. Therefore, rank(A) = 2." },
          { problem: "Solve system: x + y + z = 6, x + 2y + 3z = 10, x + 2y + 4z = 12.", solution: "Augmented Matrix [A|B] = [[1,1,1|6], [1,2,3|10], [1,2,4|12]].\nR2 → R2 - R1 gives [0,1,2|4]. R3 → R3 - R1 gives [0,1,3|6].\nR3 → R3 - R2 gives [0,0,1|2].\nBack-substitution: z = 2; y + 2(2) = 4 ⇒ y = 0; x + 0 + 2 = 6 ⇒ x = 4.\nUnique Solution: x = 4, y = 0, z = 2." }
        ],
        examQuestions: [
          "DERIVATION/PROOF: Prove that rank(A) = rank(Aᵀ).",
          "SOLVED EXAM Q: Determine k for which x + y + z = 1, 2x + 3y + kz = 3, x + ky + 3z = 2 has (i) unique solution, (ii) infinite solutions.\nSOLUTION: det(A) = (3-k²) - (6-k) + (2k-3) = -k² + 3k - 6 + 3 = -k² + 3k = -k(k-3).\nUnique solution when det(A) ≠ 0 ⇒ k ≠ 0 and k ≠ 3.\nInfinite solutions when k = 3 and rank(A) = rank([A|B]) = 2."
        ]
      },
      {
        h: "Unit 1: Eigenvalues, Eigenvectors & Cayley-Hamilton Theorem",
        aliases: ["eigenvalue", "eigenvector", "cayley hamilton", "characteristic equation"],
        body: "Eigenvalues (λ) solve det(A - λI) = 0. Eigenvectors (X) satisfy (A - λI)X = 0. Cayley-Hamilton Theorem states that every square matrix satisfies its own characteristic polynomial, enabling direct computation of matrix inverses and higher powers without matrix multiplication.",
        formulas: [
          { name: "Characteristic Equation (3x3)", formula: "λ³ - S₁ λ² + S₂ λ - det(A) = 0\nwhere S₁ = Trace(A), S₂ = Sum of diagonal cofactors" },
          { name: "Eigenvalue Properties", formula: "1. ∑ λᵢ = Trace(A) = a₁₁ + a₂₂ + a₃₃\n2. ∏ λᵢ = det(A)\n3. Eigenvalues of A⁻¹ are 1/λᵢ" },
          { name: "Cayley-Hamilton Inverse Formula", formula: "A³ - S₁ A² + S₂ A - det(A) I = 0  ⇒  A⁻¹ = [1 / det(A)] [ A² - S₁ A + S₂ I ]" }
        ],
        numericals: [
          { problem: "Find eigenvalues and eigenvectors of A = [[2, 1], [1, 2]].", solution: "Step 1: det(A - λI) = (2-λ)² - 1 = λ² - 4λ + 3 = 0  ⇒  (λ - 3)(λ - 1) = 0  ⇒  λ₁ = 3, λ₂ = 1.\nStep 2: For λ₁ = 3: [[-1, 1], [1, -1]][x, y]ᵀ = [0, 0]ᵀ ⇒ -x + y = 0 ⇒ x = y ⇒ X₁ = [1, 1]ᵀ.\nStep 3: For λ₂ = 1: [[1, 1], [1, 1]][x, y]ᵀ = [0, 0]ᵀ ⇒ x + y = 0 ⇒ x = -y ⇒ X₂ = [1, -1]ᵀ." }
        ],
        examQuestions: [
          "SOLVED EXAM Q: Verify Cayley-Hamilton theorem for A = [[1, 2], [2, -1]] and find A⁻¹.\nSOLUTION: det(A - λI) = (1-λ)(-1-λ) - 4 = λ² - 1 - 4 = λ² - 5 = 0.\nVerification: A² = [[1, 2], [2, -1]][[1, 2], [2, -1]] = [[5, 0], [0, 5]] = 5I. Thus A² - 5I = 0 holds.\nA⁻¹ calculation: Multiply A² - 5I = 0 by A⁻¹ ⇒ A - 5 A⁻¹ = 0 ⇒ A⁻¹ = 1/5 A = [[0.2, 0.4], [0.4, -0.2]]."
        ]
      },
      {
        h: "Unit 2: Single Variable Calculus & Mean Value Theorems",
        aliases: ["rolle's theorem", "lagrange", "cauchy", "taylor series", "maclaurin", "l'hopital"],
        body: "Rolle's Theorem states if f(a)=f(b) on continuous [a,b], then f'(c)=0 for some c ∈ (a,b). Lagrange's MVT generalizes this to f'(c) = [f(b)-f(a)] / (b-a). Cauchy's MVT compares two functions f'(c)/g'(c) = [f(b)-f(a)] / [g(b)-g(a)]. Taylor and Maclaurin series expand differentiable functions into infinite polynomial series.",
        formulas: [
          { name: "Lagrange Mean Value Theorem", formula: "f'(c) = [ f(b) - f(a) ] / (b - a)   for c ∈ (a, b)" },
          { name: "Cauchy Mean Value Theorem", formula: "f'(c) / g'(c) = [ f(b) - f(a) ] / [ g(b) - g(a) ]" },
          { name: "Maclaurin Series Expansion", formula: "f(x) = f(0) + x f'(0) + (x² / 2!) f''(0) + (x³ / 3!) f'''(0) + ..." },
          { name: "L'Hôpital's Rule", formula: "lim (x→a) [ f(x) / g(x) ] = lim (x→a) [ f'(x) / g'(x) ]   for 0/0 or ∞/∞" }
        ],
        numericals: [
          { problem: "Expand eˣ using Maclaurin series up to x³ term.", solution: "f(x) = eˣ ⇒ f(0) = 1.\nf'(x) = eˣ ⇒ f'(0) = 1.\nf''(x) = eˣ ⇒ f''(0) = 1.\nf'''(x) = eˣ ⇒ f'''(0) = 1.\nSubstituting in Maclaurin formula: eˣ = 1 + x + (x² / 2!) + (x³ / 3!) + ..." }
        ],
        examQuestions: [
          "SOLVED EXAM Q: Verify Rolle's Theorem for f(x) = x² - 4x + 3 on [1, 3].\nSOLUTION: 1. f(x) is a polynomial, so continuous on [1, 3] and differentiable on (1, 3).\n2. f(1) = 1 - 4 + 3 = 0, f(3) = 9 - 12 + 3 = 0 ⇒ f(1) = f(3).\n3. f'(x) = 2x - 4 = 0 ⇒ 2c - 4 = 0 ⇒ c = 2. Since c = 2 ∈ (1, 3), Rolle's theorem is verified."
        ]
      },
      {
        h: "Unit 3: Multivariable Calculus, Jacobians & Lagrange Multipliers",
        aliases: ["partial differentiation", "total derivative", "jacobian", "maxima minima", "lagrange multipliers"],
        body: "Total derivative df = (∂f/∂x)dx + (∂f/∂y)dy. Jacobian J = ∂(u,v)/∂(x,y) measures scaling of transformation between coordinate spaces. Maxima/Minima of f(x,y) are determined by stationary points ∇f = 0 and Hessian determinant Δ = rt - s². Lagrange Multipliers optimize f(x,y,z) subject to constraint g(x,y,z)=0 by solving ∇f = λ∇g.",
        formulas: [
          { name: "2D Jacobian", formula: "J = ∂(u,v) / ∂(x,y) = det([[ ∂u/∂x, ∂u/∂y ], [ ∂v/∂x, ∂v/∂y ]])" },
          { name: "Hessian Extremum Test", formula: "Let r = f_xx, s = f_xy, t = f_yy. Δ = rt - s².\n• If Δ > 0 and r < 0 ⇒ Local Maximum\n• If Δ > 0 and r > 0 ⇒ Local Minimum\n• If Δ < 0 ⇒ Saddle Point" },
          { name: "Lagrange Multiplier System", formula: "∇f = λ ∇g  ⇒  f_x = λ g_x,  f_y = λ g_y,  f_z = λ g_z,  g(x,y,z) = 0" }
        ],
        numericals: [
          { problem: "If u = x + y, v = xy, find J = ∂(u,v)/∂(x,y).", solution: "∂u/∂x = 1, ∂u/∂y = 1, ∂v/∂x = y, ∂v/∂y = x.\nJ = det([[1, 1], [y, x]]) = x - y." }
        ],
        examQuestions: [
          "SOLVED EXAM Q: Find dimensions of rectangular box of maximum volume with surface area 108 sq cm.\nSOLUTION: Volume V = xyz. Surface Area g(x,y,z) = 2(xy + yz + zx) = 108 ⇒ xy + yz + zx = 54.\nUsing Lagrange Multipliers ∇V = λ ∇g:\n1. yz = λ(y + z) ⇒ λ = yz / (y + z)\n2. xz = λ(x + z) ⇒ λ = xz / (x + z)\n3. xy = λ(x + y) ⇒ λ = xy / (x + y)\nEquating gives x = y = z. Substituting in constraint: 3x² = 54 ⇒ x² = 18 ⇒ x = y = z = √18 = 3√2 cm."
        ]
      },
      {
        h: "Unit 4: Multiple Integrals, Order Change & Coordinate Transforms",
        aliases: ["double integral", "triple integral", "change of order", "polar transform", "area volume"],
        body: "Double integrals evaluate area and surface integrals; triple integrals evaluate volume and mass distributions. Changing order of integration simplifies difficult Cartesian limits. Coordinate transforms (Polar: x=r cosθ, y=r sinθ; Cylindrical: x=r cosθ, y=r sinθ, z=z; Spherical: x=r sinθ cosφ, y=r sinθ sinφ, z=r cosθ) convert rectangular domains to constant limit domains.",
        formulas: [
          { name: "Cartesian Area & Volume", formula: "Area = ∬_R dx dy  |  Volume = ∭_V dx dy dz" },
          { name: "Polar Transform Integration", formula: "∬_R f(x,y) dx dy = ∬_R' f(r cosθ, r sinθ) r dr dθ" },
          { name: "Spherical Transform Integration", formula: "∭_V f(x,y,z) dx dy dz = ∭_V' f(...) r² sinθ dr dθ dφ" }
        ],
        numericals: [
          { problem: "Evaluate ∫₀¹ ∫₀ˣ dy dx.", solution: "Step 1: Inner integral with respect to y: ∫₀ˣ dy = [y]₀ˣ = x.\nStep 2: Outer integral with respect to x: ∫₀¹ x dx = [x² / 2]₀¹ = 1/2." }
        ],
        examQuestions: [
          "SOLVED EXAM Q: Evaluate ∬_R r dr dθ over region bounded by cardioid r = a(1 + cos θ).\nSOLUTION: Limits: r goes from 0 to a(1 + cos θ); θ goes from 0 to 2π.\n∫₀²ⁿ [ r²/2 ]₀ᵃ⁽¹⁺ᶜᵒˢ ⁱ⁾ dθ = (a²/2) ∫₀²ⁿ (1 + 2cos θ + cos² θ) dθ\n= (a²/2) [ θ + 2sin θ + (θ/2 + sin 2θ/4) ]₀²ⁿ = (a²/2) [ 2π + π ] = 3π a² / 2."
        ]
      },
      {
        h: "Unit 5: Vector Calculus & The Big Three Theorems",
        aliases: ["gradient", "divergence", "curl", "green's theorem", "stokes", "gauss divergence"],
        body: "Gradient ∇f gives direction and magnitude of maximum rate of spatial change. Divergence ∇·F measures net outward flux per unit volume (solenoidal when ∇·F = 0). Curl ∇×F measures microscopic rotation (irrotational when ∇×F = 0). Gauss Divergence, Stokes', and Green's theorems transform line, surface, and volume integrals.",
        formulas: [
          { name: "Vector Operators", formula: "∇f = (∂f/∂x)i + (∂f/∂y)j + (∂f/∂z)k\n∇·F = (∂F_x/∂x) + (∂F_y/∂y) + (∂F_z/∂z)\n∇×F = det([[i, j, k], [∂/∂x, ∂/∂y, ∂/∂z], [F_x, F_y, F_z]])" },
          { name: "Gauss Divergence Theorem", formula: "∬_S F · n̂ dS = ∭_V (∇ · F) dV" },
          { name: "Stokes' Theorem", formula: "∮_C F · dr = ∬_S (∇ × F) · n̂ dS" },
          { name: "Green's Theorem in Plane", formula: "∮_C (M dx + N dy) = ∬_R (∂N/∂x - ∂M/∂y) dx dy" }
        ],
        numericals: [
          { problem: "Find div F and curl F for F = x² i + y² j + z² k at point (1, 1, 1).", solution: "∇·F = ∂(x²)/∂x + ∂(y²)/∂y + ∂(z²)/∂z = 2x + 2y + 2z. At (1,1,1), div F = 2(1)+2(1)+2(1) = 6.\n∇×F = det([[i,j,k],[∂/∂x,∂/∂y,∂/∂z],[x²,y²,z²]]) = 0 i + 0 j + 0 k = 0." }
        ],
        examQuestions: [
          "SOLVED EXAM Q: Verify Green's Theorem for ∮_C [(x² - y²) dx + 2xy dy] where C is square bounded by x=0, x=a, y=0, y=a.\nSOLUTION: M = x² - y², N = 2xy ⇒ ∂M/∂y = -2y, ∂N/∂x = 2y.\nRight Side: ∬_R [2y - (-2y)] dx dy = ∬_R 4y dx dy = ∫₀ᵃ dx ∫₀ᵃ 4y dy = [x]₀ᵃ [2y²]₀ᵃ = a (2a²) = 2a³.\nLeft Side (Line integral over 4 sides): C1(y=0) + C2(x=a) + C3(y=a) + C4(x=0) = 0 + 2a³ + 0 + 0 = 2a³.\nLHS = RHS = 2a³. Green's theorem verified."
        ]
      }
    ],
    videoCategories: ["5-min recap", "Full lecture", "Solved numericals"],
  },
  {
    id: "physics",
    name: "Applied Physics",
    tagline: "Quantum mechanics, semiconductors, lasers, and optics",
    icon: Waves,
    trace: "violet",
    widget: "physics",
    units: [
      { title: "Quantum Mechanics", hours: 6, topics: ["de Broglie hypothesis", "Wave-particle duality", "Heisenberg uncertainty principle", "Schrödinger equation", "1D Box"] },
      { title: "Semiconductor Physics", hours: 6, topics: ["Intrinsic vs extrinsic", "Fermi level", "Hall effect", "P-N junction diode"] },
      { title: "Lasers & Fiber Optics", hours: 5, topics: ["Einstein A & B coefficients", "Population inversion", "Ruby & He-Ne laser", "Numerical aperture"] },
      { title: "Wave Optics", hours: 5, topics: ["Thin-film interference", "Newton's rings", "Fraunhofer diffraction", "Brewster's law"] },
      { title: "Electromagnetism", hours: 6, topics: ["Maxwell's equations", "EM wave equation", "Polarization"] },
    ],
    derivations: [
      {
        title: "1. Particle in a 1D Box: Energy Eigenvalues & Wavefunctions",
        steps: [
          "Schrödinger Time-Independent Equation (V=0 inside 0≤x≤L):\n  -(ℏ² / 2m) (d²Ψ / dx²) = E Ψ  ⇒  (d²Ψ / dx²) + k² Ψ = 0, where k² = 2mE / ℏ².",
          "General Solution:\n  Ψ(x) = A sin(kx) + B cos(kx).",
          "Boundary Condition 1 [Ψ(0) = 0]:\n  Ψ(0) = B cos(0) = 0  ⇒  B = 0. Thus, Ψ(x) = A sin(kx).",
          "Boundary Condition 2 [Ψ(L) = 0]:\n  Ψ(L) = A sin(kL) = 0  ⇒  kL = nπ  ⇒  k = nπ / L (n = 1, 2, 3...).",
          "Energy Eigenvalues (Eₙ):\n  k² = 2mE / ℏ² = (nπ / L)²  ⇒  Eₙ = (n² π² ℏ²) / (2mL²) = n² h² / (8mL²).",
          "Normalization (∫₀ᴸ |Ψ(x)|² dx = 1):\n  A² ∫₀ᴸ sin²(nπx / L) dx = A² (L / 2) = 1  ⇒  A = √(2 / L).",
          "Final Normalized Wavefunction:\n  Ψ♄(x) = √(2 / L) sin(nπx / L)."
        ]
      },
      {
        title: "2. Hall Effect & Hall Coefficient (R_H)",
        steps: [
          "Setup: Current I along +x, Magnetic field B along +z in an n-type semiconductor.",
          "Magnetic Force on Electron:\n  F_m = -e (v_d × B)  ⇒  Downward Force F_m = -e v_d B.",
          "Sideways accumulation creates Hall Electric Field E_H along -y, producing upward Electric Force F_e = -e E_H.",
          "Equilibrium Condition (F_e + F_m = 0):\n  -e E_H = e v_d B  ⇒  E_H = -v_d B.",
          "Current Density Relation:\n  J_x = -n e v_d  ⇒  v_d = -J_x / (n e).",
          "Hall Field in terms of Current Density:\n  E_H = (J_x B) / (n e).",
          "Hall Coefficient Definition:\n  R_H = E_H / (J_x B) = -1 / (n e)   (Positive +1 / (p e) for p-type)."
        ]
      },
      {
        title: "3. Einstein's A and B Coefficients Relation",
        steps: [
          "Let N₁ and N₂ be atom populations at E₁ and E₂ under radiation energy density ρ(ν).",
          "Rates of Transitions:\n  • Absorption Rate = B₁₂ N₁ ρ(ν)\n  • Spontaneous Emission Rate = A₂₁ N₂\n  • Stimulated Emission Rate = B₂₁ N₂ ρ(ν)",
          "Thermal Equilibrium (Total Upward Rates = Total Downward Rates):\n  B₁₂ N₁ ρ(ν) = A₂₁ N₂ + B₂₁ N₂ ρ(ν)  ⇒  ρ(ν) = A₂₁ / [ (B₁₂ N₁ / N₂) - B₂₁ ].",
          "Boltzmann Distribution (N₁ / N₂ = e^(hν / kT)) and B₁₂ = B₂₁:\n  ρ(ν) = (A₂₁ / B₂₁) · [ 1 / (e^(hν / kT) - 1) ].",
          "Comparing with Planck's Radiation Law [ρ(ν) = (8π h ν³ / c³) · (1 / (e^(hν / kT) - 1))]:\n  Ratio: A₂₁ / B₂₁ = (8π h ν³) / c³."
        ]
      },
      {
        title: "4. Numerical Aperture (NA) of an Optical Fiber",
        steps: [
          "Light enters core (n₁) from medium (n₀) at acceptance angle θ_i, refracting into core at angle θ_r.",
          "Snell's Law at Air-Core Interface:\n  n₀ sin θ_i = n₁ sin θ_r = n₁ sin(90° - ϕ) = n₁ cos ϕ, where ϕ is angle with core-cladding boundary.",
          "Condition for Total Internal Reflection at Core-Cladding Boundary (ϕ ≥ ϕ_c):\n  sin ϕ_c = n₂ / n₁  ⇒  cos ϕ_c = √(1 - sin² ϕ_c) = √(1 - (n₂/n₁)²).",
          "Maximum Acceptance Angle (sin θ_a):\n  n₀ sin θ_a = n₁ cos ϕ_c = n₁ √( (n₁² - n₂²) / n₁² ) = √(n₁² - n₂²).",
          "Numerical Aperture (for Air n₀ = 1):\n  NA = sin θ_a = √(n₁² - n₂²)."
        ]
      },
      {
        title: "5. Derivation of EM Wave Velocity (c) from Maxwell's Equations",
        steps: [
          "Maxwell's Equations in Free Space (ρ=0, J=0):\n  1. ∇·E = 0  |  2. ∇·B = 0  |  3. ∇×E = -∂B/∂t  |  4. ∇×B = μ₀ ε₀ ∂E/∂t.",
          "Take Curl of Equation 3:\n  ∇ × (∇ × E) = -∂(∇ × B)/∂t.",
          "Vector Identity [∇ × (∇ × E) = ∇(∇·E) - ∇²E]:\n  Since ∇·E = 0, left side becomes -∇²E.",
          "Substitute Equation 4 into Right Side:\n  -∇²E = -∂(μ₀ ε₀ ∂E/∂t)/∂t  ⇒  ∇²E = μ₀ ε₀ (∂²E / ∂t²).",
          "Standard Wave Equation Form [∇²E = (1 / v²) (∂²E / ∂t²)]:\n  1 / v² = μ₀ ε₀  ⇒  v = 1 / √(μ₀ ε₀).",
          "Plugging values μ₀ = 4π×10⁻⁷, ε₀ = 8.854×10⁻¹²:\n  v = c ≈ 3 × 10⁸ m/s."
        ]
      },
      {
        title: "6. Newton's Rings: Diameter of Dark Rings",
        steps: [
          "Path difference between rays reflected from upper and lower surface of air film of thickness t:\n  Δ = 2 μ t cos r + λ / 2  (for air μ = 1, normal incidence r = 0  ⇒  Δ = 2t + λ/2).",
          "Condition for Dark Fringes (Destructive Interference):\n  2t + λ/2 = (2n + 1) λ / 2  ⇒  2t = n λ.",
          "Geometry of Plano-Convex Lens of radius of curvature R:\n  From circle geometry: r_n² = 2R t - t² ≈ 2R t (since t << R). Thus t = r_n² / (2R).",
          "Substitute t into dark fringe condition:\n  2 (r_n² / 2R) = n λ  ⇒  r_n² = n λ R.",
          "Diameter of n-th Dark Ring (D_n = 2 r_n):\n  D_n² = 4 r_n² = 4 n λ R  ⇒  D_n = √(4 n λ R)  ⇒  D_n ∝ √n."
        ]
      },
      {
        title: "7. Brewster's Law of Polarization",
        steps: [
          "When unpolarized light hits medium at polarising angle θ_p, reflected ray is completely plane polarized.",
          "Experimentally, reflected ray and refracted ray are mutually perpendicular:\n  θ_p + 90° + θ_r = 180°  ⇒  θ_r = 90° - θ_p.",
          "Snell's Law of Refraction:\n  μ = sin θ_p / sin θ_r = sin θ_p / sin(90° - θ_p) = sin θ_p / cos θ_p.",
          "Brewster's Law Relation:\n  μ = tan θ_p."
        ]
      }
    ],
    notes: [
      {
        h: "Unit 1: Quantum Mechanics & Schrödinger Equation",
        aliases: ["quantum", "schrodinger", "de broglie", "uncertainty principle"],
        body: "De Broglie duality links momentum to wavelength λ = h/p. Heisenberg Uncertainty Principle Δx · Δp ≥ ℏ/2 proves electrons cannot exist inside atomic nuclei. Time-independent Schrödinger equation (-ℏ²/2m)(d²Ψ/dx²) + V(x)Ψ = EΨ yields quantised energies E♄ = n²h²/(8mL²) in a 1D box.",
        formulas: [
          { name: "de Broglie Wavelength", formula: "λ = h / p = h / (m v) = h / √(2 m E)" },
          { name: "1D Box Quantized Energy", formula: "Eₙ = n² h² / (8 m L²)   (n = 1, 2, 3...)" }
        ],
        numericals: [
          { problem: "Calculate ground state energy (in eV) of an electron trapped in a 1D box of length 1 Å.", solution: "E₁ = (1)² × (6.626×10⁻³⁴)² / [8 × (9.11×10⁻³¹) × (10⁻¹⁰)²] = 6.03×10⁻¹⁸ J = 37.6 eV." }
        ],
        examQuestions: [
          "Derive time-independent Schrödinger wave equation and explain physical significance of Ψ."
        ]
      },
      {
        h: "Unit 2: Semiconductor Physics & Hall Effect",
        aliases: ["semiconductor", "fermi level", "hall effect"],
        body: "Semiconductors have a narrow energy band gap. Fermi level E_F represents probability 0.5 of electron occupancy. Hall Effect occurs when transverse B-field produces Hall voltage V_H = (B I)/(n q t), measuring carrier type and concentration n.",
        formulas: [
          { name: "Hall Coefficient", formula: "R_H = 1 / (n q) = E_H / (J B)" },
          { name: "Hall Voltage", formula: "V_H = (B I) / (n q t)" }
        ],
        numericals: [
          { problem: "Find Hall coefficient if carrier density n = 10²² /m³.", solution: "R_H = 1 / (10²² × 1.6×10⁻¹⁹) = 6.25×10⁻⁴ m³/C." }
        ],
        examQuestions: [
          "Derive expression for Hall coefficient and explain its applications."
        ]
      },
      {
        h: "Unit 3: Lasers & Optical Fiber Numerical Aperture",
        aliases: ["laser", "population inversion", "numerical aperture", "optical fiber"],
        body: "Lasing requires population inversion (N₂ > N₁) via optical pumping. Stimulated emission is governed by Einstein B₂₁ coefficient. Optical fibers guide light via Total Internal Reflection with Numerical Aperture NA = √(n₁² - n₂²).",
        formulas: [
          { name: "Numerical Aperture", formula: "NA = sin θ_a = √(n₁² - n₂²)" },
          { name: "Einstein Relation", formula: "A₂₁ / B₂₁ = 8 π h ν³ / c³" }
        ],
        numericals: [
          { problem: "Find NA for core n₁ = 1.50 and cladding n₂ = 1.45.", solution: "NA = √(1.50² - 1.45²) = √(2.25 - 2.1025) = √0.1475 = 0.384." }
        ],
        examQuestions: [
          "Explain construction and working of He-Ne laser with energy level diagram."
        ]
      },
      {
        h: "Unit 4: Wave Optics, Interference & Diffraction",
        aliases: ["thin film", "newton's rings", "diffraction", "brewster"],
        body: "Thin-film interference produces color fringes due to path difference 2 μ t cos r. Newton's rings measure lens curvature. Fraunhofer diffraction occurs at single/double slits. Brewster's law states tan θ_p = μ.",
        formulas: [
          { name: "Thin Film Constructive Interference", formula: "2 μ t cos r = (2n + 1) λ / 2" },
          { name: "Brewster's Law", formula: "tan θ_p = μ  ⇒  θ_p + θ_r = 90°" }
        ],
        numericals: [
          { problem: "Find Brewster angle for glass of refractive index μ = 1.53.", solution: "tan θ_p = 1.53  ⇒  θ_p = arctan(1.53) = 56.8°." }
        ],
        examQuestions: [
          "Explain formation of Newton's rings in reflected light and derive diameter expression for dark rings."
        ]
      },
      {
        h: "Unit 5: Electromagnetism & Maxwell's Equations",
        aliases: ["maxwell's equations", "em wave", "poynting vector"],
        body: "Maxwell's 4 differential equations unify electricity, magnetism, and optics, predicting EM wave velocity in vacuum c = 1/√(μ₀ ε₀) = 3 × 10⁸ m/s. Poynting vector S = E × H represents power flux density.",
        formulas: [
          { name: "Maxwell Equations", formula: "1. ∇·D = ρ  |  2. ∇·B = 0  |  3. ∇×E = -∂B/∂t  |  4. ∇×H = J + ∂D/∂t" },
          { name: "EM Wave Speed", formula: "v = 1 / √(μ ε) = c / √(μ_r ε_r)" }
        ],
        numericals: [
          { problem: "Calculate wave speed in medium with ε_r = 2.25 and μ_r = 1.0.", solution: "v = c / √(2.25 × 1.0) = (3 × 10⁸) / 1.5 = 2 × 10⁸ m/s." }
        ],
        examQuestions: [
          "Derive EM wave equation in free space from Maxwell's equations and find velocity c."
        ]
      }
    ],
    videoCategories: ["5-min recap", "Full lecture", "Solved numericals"],
  },
  {
    id: "chemistry",
    name: "Computational Chemistry",
    tagline: "Molecular orbital theory, quantum modeling, spectroscopy, and nanomaterials",
    icon: TestTube,
    trace: "green",
    widget: "chemistry",
    units: [
      { title: "Molecular Structure & Quantum Chemistry", hours: 6, topics: ["Molecular orbital theory", "Homonuclear diatomics (N₂, O₂)", "Heteronuclear diatomics (CO)", "Schrödinger equation applications"] },
      { title: "Spectroscopy & Computational Simulation", hours: 5, topics: ["Beer-Lambert law", "UV-Vis spectroscopy", "IR vibrational modes", "NMR fundamentals"] },
      { title: "Electrochemistry & Energy Storage", hours: 6, topics: ["Nernst equation", "Conductometric & potentiometric titrations", "Li-ion & lead-acid batteries", "Fuel cells", "Corrosion"] },
      { title: "Computational Materials & Nanomaterials", hours: 5, topics: ["Carbon nanotubes", "Graphene", "Quantum dots", "12 principles of green chemistry"] },
      { title: "Water Technology & Polymers", hours: 5, topics: ["Hardness of water", "Ion-exchange process", "Thermoplastics vs thermosets", "Conducting polymers"] },
    ],
    notes: [
      {
        h: "Unit 1: Molecular Orbital Theory & Bond Order",
        aliases: ["mot", "molecular orbital theory", "bond order", "homonuclear"],
        body: "MOs form via Linear Combination of Atomic Orbitals (LCAO). Bonding MOs increase electron density between nuclei; Antibonding MOs contain nodal planes. O₂ paramagnetism is caused by 2 unpaired electrons in degenerate π*2p orbitals.",
        formulas: [
          { name: "Bond Order Formula", formula: "Bond Order = ½ (N_b - N_a)   [N_b: Bonding e⁻, N_a: Antibonding e⁻]" },
          { name: "Oxygen (O₂) MO Configuration", formula: "σ1s² σ*1s² σ2s² σ*2s² σ2p_z² (π2p_x² = π2p_y²) (π*2p_x¹ = π*2p_y¹)" }
        ],
        numericals: [
          { problem: "Calculate Bond Order for O₂⁺ and O₂⁻.", solution: "O₂⁺ (15 e⁻): N_b = 10, N_a = 5 ⇒ Bond Order = ½(10 - 5) = 2.5.\nO₂⁻ (17 e⁻): N_b = 10, N_a = 7 ⇒ Bond Order = ½(10 - 7) = 1.5." }
        ],
        examQuestions: [
          "Construct MO energy level diagram for CO molecule and calculate bond order."
        ]
      },
      {
        h: "Unit 2: Beer-Lambert Law & UV-Vis/IR Spectroscopy",
        aliases: ["beer lambert", "spectroscopy", "uv-vis", "ir spectroscopy"],
        body: "UV-Vis measures electronic transitions (HOMO to LUMO). IR spectroscopy measures vibrational modes (stretching/bending) governed by force constant k and reduced mass μ.",
        formulas: [
          { name: "Beer-Lambert Law", formula: "A = log₁₀(I₀ / I) = ε · c · l" },
          { name: "IR Vibrational Frequency", formula: "ν = (1 / 2πc) √(k / μ)   [μ = (m₁ m₂) / (m₁ + m₂)]" }
        ],
        numericals: [
          { problem: "Find Absorbance A if Transmittance T = 10%.", solution: "A = -log₁₀(0.10) = 1.0." }
        ],
        examQuestions: [
          "State Beer-Lambert law and derive its mathematical expression."
        ]
      },
      {
        h: "Unit 3: Nernst Equation, Batteries & Fuel Cells",
        aliases: ["nernst equation", "battery", "fuel cell", "corrosion"],
        body: "Nernst equation calculates cell EMF E = E° - (0.0591/n) log Q at 298K. Li-ion batteries shuttle Li⁺ between graphite anode and LiCoO₂ cathode. Fuel cells convert chemical H₂ + O₂ directly into electricity.",
        formulas: [
          { name: "Nernst Equation (298 K)", formula: "E_cell = E°_cell - (0.0591 / n) log₁₀ ([Anode Products] / [Cathode Reactants])" }
        ],
        numericals: [
          { problem: "Calculate EMF of cell Zn | Zn²⁺(0.01M) || Cu²⁺(0.1M) | Cu. Given E°_cell = +1.10 V.", solution: "E = 1.10 - (0.0591/2) log₁₀(0.01 / 0.1) = 1.10 - (0.02955 × -1) = 1.1295 V." }
        ],
        examQuestions: [
          "Derive Nernst equation for single electrode potential and cell EMF."
        ]
      },
      {
        h: "Unit 4: Nanomaterials, Carbon Nanotubes & Green Chemistry",
        aliases: ["nanomaterials", "graphene", "carbon nanotubes", "green chemistry"],
        body: "Nanomaterials (1-100 nm) display quantum confinement effects. Graphene is a 2D honeycomb lattice of sp² carbon. Green chemistry follows 12 principles to minimize hazardous waste.",
        formulas: [
          { name: "12 Green Chemistry Principles", formula: "Prevention, Atom Economy, Less Hazardous Synthesis, Safer Chemicals, Safer Solvents, Energy Efficiency, Renewable Feedstocks..." }
        ],
        numericals: [
          { problem: "Calculate Atom Economy % = (MW of desired product / MW of all reactants) × 100.", solution: "For reaction A + B → C (desired) + D (waste): % Atom Economy = (MW_C / (MW_A + MW_B)) × 100." }
        ],
        examQuestions: [
          "Explain synthesis, structure and industrial applications of Carbon Nanotubes (CNTs)."
        ]
      },
      {
        h: "Unit 5: Water Hardness & Conducting Polymers",
        aliases: ["water hardness", "edta", "ion exchange", "polymers"],
        body: "Water hardness caused by Ca²⁺/Mg²⁺ is measured in ppm CaCO₃ equivalent via EDTA titration using EBT indicator. Conducting polymers like polyacetylene possess conjugated double bonds.",
        formulas: [
          { name: "Hardness ppm CaCO₃", formula: "Hardness = (Vol_EDTA × M_EDTA × 100,000) / Vol_sample" }
        ],
        numericals: [
          { problem: "50 mL hard water requires 12 mL 0.01M EDTA. Find total hardness.", solution: "Hardness = (12 × 0.01 × 100,000) / 50 = 240 ppm CaCO₃." }
        ],
        examQuestions: [
          "Explain ion-exchange process for demineralization of water with neat flow diagram."
        ]
      }
    ],
    videoCategories: ["5-min recap", "Full lecture", "Solved numericals"],
  },
  {
    id: "biology",
    name: "Biology for Engineers",
    tagline: "Cells, enzymes, bio-inspired engineering, and bioinformatics",
    icon: Leaf,
    trace: "rose",
    widget: "biology",
    units: [
      { title: "Cellular Architecture", hours: 5, topics: ["Prokaryotic vs eukaryotic", "Organelles", "Biomolecules", "Chirality"] },
      { title: "Enzyme Kinetics", hours: 5, topics: ["Michaelis-Menten kinetics", "Lock-and-key model", "Enzyme inhibition"] },
      { title: "Genetics & Molecular Biology", hours: 6, topics: ["Central dogma", "DNA replication", "Transcription", "CRISPR-Cas9"] },
      { title: "Bioinformatics", hours: 5, topics: ["NCBI", "UniProt", "BLAST tool", "Sequence alignment"] },
      { title: "Bio-Inspired Engineering", hours: 5, topics: ["Biomimicry", "Lotus effect", "Gecko tape", "Biosensors"] },
    ],
    notes: [
      {
        h: "Unit 1: Cellular Architecture & Biomolecules",
        aliases: ["prokaryotic", "eukaryotic", "organelles", "chirality"],
        body: "Prokaryotes lack membrane-bound nuclei. Eukaryotes feature compartmentalized organelles. Biological molecules (amino acids, sugars) exhibit homochirality (L-amino acids, D-sugars).",
        formulas: [{ name: "Cell Structure Ratio", formula: "Eukaryotic size (10-100 μm) ≈ 10× Prokaryotic size (1-10 μm)" }],
        numericals: [{ problem: "Define D- and L- chirality in biological sugars.", solution: "Determined by configuration of highest-numbered chiral carbon relative to D-glyceraldehyde." }],
        examQuestions: ["Distinguish between prokaryotic and eukaryotic cell architecture."]
      },
      {
        h: "Unit 2: Enzyme Kinetics & Michaelis-Menten Model",
        aliases: ["enzyme", "michaelis-menten", "enzyme kinetics"],
        body: "Enzymes lower activation energy. Michaelis-Menten equation v₀ = (V_max [S])/(K_m + [S]) defines rate v₀. K_m represents substrate concentration at V_max/2.",
        formulas: [{ name: "Michaelis-Menten Equation", formula: "v₀ = (V_max · [S]) / (K_m + [S])" }],
        numericals: [{ problem: "Find v₀ when [S] = K_m.", solution: "v₀ = (V_max · K_m) / (K_m + K_m) = V_max / 2." }],
        examQuestions: ["Derive Michaelis-Menten kinetics equation."]
      },
      {
        h: "Unit 3: Central Dogma & CRISPR-Cas9 Gene Editing",
        aliases: ["central dogma", "transcription", "crispr"],
        body: "Central dogma governs genetic flow: DNA Replication → Transcription (mRNA) → Translation (Protein). CRISPR-Cas9 utilizes guide RNA (gRNA) for site-specific DNA cleavage.",
        formulas: [{ name: "Central Dogma Path", formula: "DNA  ──(Transcription)──>  mRNA  ──(Translation)──>  Protein" }],
        numericals: [{ problem: "Given DNA strand 5'-ATGC-3', give transcribed mRNA.", solution: "mRNA = 3'-UACG-5' (or 5'-GCAU-3')." }],
        examQuestions: ["Describe molecular mechanism of CRISPR-Cas9 genome editing."]
      },
      {
        h: "Unit 4: Bioinformatics & BLAST Sequence Alignment",
        aliases: ["bioinformatics", "blast", "needleman wunsch"],
        body: "Bioinformatics databases (NCBI, UniProt, PDB) store genomic sequences. BLAST (Basic Local Alignment Search Tool) uses heuristic local alignment for fast sequence matching.",
        formulas: [{ name: "Global vs Local Alignment", formula: "Global: Needleman-Wunsch (Full)  |  Local: Smith-Waterman / BLAST (Partial)" }],
        numericals: [{ problem: "Define identity score between AGCT and AGTT.", solution: "3 matches out of 4 = 75% identity." }],
        examQuestions: ["Explain BLAST algorithm principle and database search steps."]
      },
      {
        h: "Unit 5: Bio-Inspired Engineering & Biosensors",
        aliases: ["biomimicry", "lotus effect", "gecko tape", "biosensor"],
        body: "Biomimicry adapts nature's designs: Lotus effect (superhydrophobicity via micro-papillae), Gecko tape (van der Waals dry adhesion). Biosensors transduce biological events into electrical signals.",
        formulas: [{ name: "Biosensor Components", formula: "Bio-Recognition Element (Enzyme/Antibody) + Transducer + Signal Processor" }],
        numericals: [{ problem: "Describe working of Glucose Biosensor.", solution: "Glucose oxidase oxidizes glucose producing H₂O₂, which is electrochemically detected at an electrode." }],
        examQuestions: ["Explain principle and engineering applications of biosensors."]
      }
    ],
    videoCategories: ["5-min recap", "Full lecture", "Case studies"],
  },
  {
    id: "python",
    name: "Python Programming",
    tagline: "Control flow, data structures, OOP, and scientific libraries",
    icon: Code2,
    trace: "amber",
    widget: "python",
    units: [
      { title: "Basics & Control Flow", hours: 6, topics: ["Dynamic typing", "Operators", "Loops & conditions"] },
      { title: "Data Structures", hours: 6, topics: ["Lists, tuples, sets, dicts", "Comprehensions"] },
      { title: "Functions & Files", hours: 5, topics: ["Lambda", "*args / **kwargs", "LEGB scope", "File I/O"] },
      { title: "OOP & Exception Handling", hours: 6, topics: ["Classes, objects", "Inheritance", "try/except/finally"] },
      { title: "NumPy & Pandas", hours: 5, topics: ["Vectorized arrays", "DataFrames", "Matplotlib"] },
    ],
    notes: [
      {
        h: "Unit 1: Python Control Flow & Operators",
        aliases: ["control flow", "loops", "operators"],
        body: "Python uses dynamic typing and indentation blocks. Control structures include if-elif-else, for loops over iterables, and while loops.",
        formulas: [{ name: "Ternary Operator Syntax", formula: "value_if_true if condition else value_if_false" }],
        numericals: [{ problem: "Evaluate `10 // 3` and `10 % 3`.", solution: "10 // 3 = 3 (floor division); 10 % 3 = 1 (modulus)." }],
        examQuestions: ["Explain break, continue and pass statements in Python loops."]
      },
      {
        h: "Unit 2: Python Data Structures & Comprehensions",
        aliases: ["list", "tuple", "dict", "comprehension"],
        body: "Built-in types: List (mutable, ordered), Tuple (immutable), Set (unique, unordered), Dict (key-value pairs). Comprehensions offer concise creation syntax.",
        formulas: [{ name: "List Comprehension", formula: "[x**2 for x in range(10) if x % 2 == 0]" }],
        numericals: [{ problem: "Create dict mapping numbers 1..3 to their cubes.", solution: "`{x: x**3 for x in range(1, 4)}` ⇒ `{1: 1, 2: 8, 3: 27}`." }],
        examQuestions: ["Compare List and Tuple in terms of memory, speed and mutability."]
      },
      {
        h: "Unit 3: Functions, LEGB Scope & File Handling",
        aliases: ["function", "lambda", "args kwargs", "legb", "file i/o"],
        body: "Functions use `def` and `lambda`. `*args` collects extra positional args, `**kwargs` keyword args. LEGB rule governs scope: Local → Enclosing → Global → Built-in. `with open()` handles files safely.",
        formulas: [{ name: "Lambda Syntax", formula: "square = lambda x: x ** 2" }],
        numericals: [{ problem: "Write code to write text to file and read back.", solution: "`with open('file.txt', 'w') as f: f.write('Hello')`\n`with open('file.txt') as f: print(f.read())`" }],
        examQuestions: ["Explain LEGB scope rule in Python with examples."]
      },
      {
        h: "Unit 4: OOP & Exception Handling in Python",
        aliases: ["oop", "class", "inheritance", "try except"],
        body: "Classes encapsulate data with `__init__`. Inheritance supports method overriding via `super()`. Exception handling uses `try...except...else...finally`.",
        formulas: [{ name: "Exception Structure", formula: "try:\n    # code\nexcept ValueError as e:\n    # handle\nfinally:\n    # cleanup" }],
        numericals: [{ problem: "Write BankAccount class with withdraw error.", solution: "class LowBal(Exception): pass\ndef withdraw(self, amt):\n    if amt > self.bal: raise LowBal()\n    self.bal -= amt" }],
        examQuestions: ["Explain multiple inheritance and Method Resolution Order (MRO)."]
      },
      {
        h: "Unit 5: Scientific Stack - NumPy & Pandas",
        aliases: ["numpy", "pandas", "dataframe", "matplotlib"],
        body: "NumPy provides vectorised continuous array operations in C. Pandas DataFrames provide tabular data manipulation (filtering, grouping, merging).",
        formulas: [{ name: "Pandas Query Syntax", formula: "df[df['age'] > 20].groupby('city').mean()" }],
        numericals: [{ problem: "Create NumPy array 1..5 and multiply by 2.", solution: "`import numpy as np; a = np.array([1,2,3,4,5]); print(a * 2)` ⇒ `[2, 4, 6, 8, 10]`." }],
        examQuestions: ["Explain vectorization in NumPy vs standard Python list loops."]
      }
    ],
    videoCategories: ["5-min recap", "Full lecture", "Solved numericals"],
  },
  {
    id: "stats",
    name: "Statistics and Probability",
    tagline: "Descriptive statistics, distributions, and hypothesis testing",
    icon: Sigma,
    trace: "navy",
    widget: "stats",
    units: [
      { title: "Descriptive Statistics", hours: 5, topics: ["Mean, median, mode", "Variance & std dev", "Skewness & kurtosis"] },
      { title: "Probability Theory", hours: 6, topics: ["Conditional probability", "Bayes' theorem"] },
      { title: "Random Variables", hours: 6, topics: ["Binomial", "Poisson", "Normal distribution"] },
      { title: "Hypothesis Testing", hours: 6, topics: ["Central limit theorem", "Z-test", "t-test", "Chi-square"] },
      { title: "Regression & Correlation", hours: 5, topics: ["Pearson r", "Spearman rank", "Least squares regression"] },
    ],
    notes: [
      {
        h: "Unit 1: Descriptive Statistics & Spread Measures",
        aliases: ["mean", "variance", "skewness", "kurtosis"],
        body: "Mean μ is central average; Median is middle rank; Mode is peak frequency. Variance σ² measures spread around mean. Skewness measures asymmetry; Kurtosis measures tail heaviness.",
        formulas: [{ name: "Sample Variance", formula: "s² = ∑ (x_i - x̄)² / (n - 1)" }],
        numericals: [{ problem: "Find mean of [2, 4, 6, 8, 10].", solution: "Mean = (2+4+6+8+10)/5 = 30/5 = 6.0." }],
        examQuestions: ["Define skewness and kurtosis. Explain their physical meaning."]
      },
      {
        h: "Unit 2: Probability Theory & Bayes' Theorem",
        aliases: ["probability", "bayes theorem", "conditional probability"],
        body: "Conditional probability P(A|B) = P(A ∩ B)/P(B). Bayes' theorem updates prior probability P(A) with observed evidence B.",
        formulas: [{ name: "Bayes' Theorem", formula: "P(A|B) = [ P(B|A) · P(A) ] / P(B)" }],
        numericals: [{ problem: "Test is 99% accurate for disease in 0.5% population. Find P(Disease | Positive).", solution: "P(D|+) = (0.99 × 0.005) / [(0.99×0.005) + (0.01×0.995)] = 0.00495 / 0.0149 = 33.2%." }],
        examQuestions: ["State and prove Bayes' theorem."]
      },
      {
        h: "Unit 3: Discrete & Continuous Random Variables",
        aliases: ["binomial", "poisson", "normal distribution"],
        body: "Binomial models n independent Bernouilli trials P(X=k) = ⁿCₖ pᵏ qⁿ⁻ᵏ. Poisson models rare events P(X=k) = (λᵏ e⁻λ)/k!. Normal N(μ, σ²) models continuous bell-curve distributions.",
        formulas: [{ name: "Standard Normal Z-Score", formula: "Z = (X - μ) / σ" }],
        numericals: [{ problem: "Find Z-score for X = 70 when μ = 50, σ = 10.", solution: "Z = (70 - 50) / 10 = 2.0." }],
        examQuestions: ["State properties of Normal Distribution curve."]
      },
      {
        h: "Unit 4: Central Limit Theorem & Hypothesis Testing",
        aliases: ["central limit theorem", "z-test", "t-test", "chi square"],
        body: "Central Limit Theorem states sample mean distribution approaches Normal as n increases. Z-test is used for large samples (n ≥ 30); Student t-test for small samples; Chi-Square for categorical independence.",
        formulas: [{ name: "Z-Test Statistic", formula: "Z = (x̄ - μ₀) / (σ / √n)" }],
        numericals: [{ problem: "Sample mean x̄ = 105, μ₀ = 100, σ = 15, n = 36. Calculate Z.", solution: "Z = (105 - 100) / (15 / √36) = 5 / (15 / 6) = 5 / 2.5 = 2.0." }],
        examQuestions: ["Explain Type I and Type II errors in hypothesis testing."]
      },
      {
        h: "Unit 5: Correlation & Least Squares Regression",
        aliases: ["pearson r", "spearman", "regression", "least squares"],
        body: "Pearson r measures linear correlation (-1 to +1). Spearman rank correlates ordered ranks. Least squares regression fits line y = a + b x by minimizing squared error sums.",
        formulas: [{ name: "Regression Slope b", formula: "b = [ n ∑(xy) - ∑x ∑y ] / [ n ∑(x²) - (∑x)² ]" }],
        numericals: [{ problem: "If r = 0.8, what percentage of variance is explained?", solution: "R² = (0.8)² = 0.64 = 64% explained variance." }],
        examQuestions: ["Derive normal equations for fitting straight line y = a + bx."]
      }
    ],
    videoCategories: ["5-min recap", "Full lecture", "Solved numericals"],
  },
  {
    id: "dsa",
    name: "Data Structures & Algorithms",
    tagline: "Arrays, linked lists, trees, graphs, sorting, and complexity",
    icon: Boxes,
    trace: "teal",
    widget: "dsa",
    units: [
      { title: "Algorithm Analysis", hours: 5, topics: ["Big-O, Ω, Θ notation", "Master theorem", "Recurrences"] },
      { title: "Linear Structures", hours: 6, topics: ["Arrays", "Stacks", "Queues", "Infix to Postfix"] },
      { title: "Linked Lists", hours: 5, topics: ["Singly", "Doubly", "Circular linked lists"] },
      { title: "Trees & Graphs", hours: 7, topics: ["BST", "AVL tree", "BFS & DFS", "Kruskal & Prim"] },
      { title: "Sorting & Hashing", hours: 6, topics: ["Quick sort", "Merge sort", "Hash tables", "Collision resolution"] },
    ],
    notes: [
      {
        h: "Unit 1: Algorithm Complexity & Asymptotic Notation",
        aliases: ["big o", "complexity", "master theorem"],
        body: "Big-O gives upper bound worst-case growth. Big-Ω gives lower bound. Big-Θ gives tight bound. Master theorem solves recurrences T(n) = a T(n/b) + O(nᵈ).",
        formulas: [{ name: "Master Theorem Solution", formula: "If a > bᵈ: T(n) = O(n^(log_b a))  |  If a = bᵈ: T(n) = O(nᵈ log n)" }],
        numericals: [{ problem: "Solve T(n) = 2 T(n/2) + O(n).", solution: "a=2, b=2, d=1. bᵈ = 2¹ = 2 = a. Case 2 applies: T(n) = O(n log n)." }],
        examQuestions: ["Explain Big-O, Big-Omega, and Big-Theta notations with diagrams."]
      },
      {
        h: "Unit 2: Linear Data Structures - Stacks & Queues",
        aliases: ["stack", "queue", "infix to postfix"],
        body: "Stack is LIFO (push/pop). Queue is FIFO (enqueue/dequeue). Stacks evaluate expressions and convert Infix to Postfix.",
        formulas: [{ name: "Stack Operator Precedence", formula: "^ (highest) > * / > + - (lowest)" }],
        numericals: [{ problem: "Convert Infix `A + B * C` to Postfix.", solution: "Precedence makes `B * C` happen first ⇒ Postfix: `A B C * +`." }],
        examQuestions: ["Explain algorithm for converting Infix expression to Postfix using Stack."]
      },
      {
        h: "Unit 3: Linked Lists & Variants",
        aliases: ["linked list", "singly", "doubly", "circular"],
        body: "Linked lists store data + pointer. Singly linked lists traverse forward; Doubly lists traverse forward and backward; Circular lists loop tail to head.",
        formulas: [{ name: "Node Access Complexity", formula: "Search: O(n)  |  Insertion at Head: O(1)" }],
        numericals: [{ problem: "Algorithm to reverse Singly Linked List.", solution: "Maintain prev=None, curr=head, next=None. Loop: next=curr.next; curr.next=prev; prev=curr; curr=next." }],
        examQuestions: ["Write function to insert a node at specified position in Doubly Linked List."]
      },
      {
        h: "Unit 4: Trees, BST & Graph Traversals (BFS/DFS)",
        aliases: ["binary tree", "bst", "bfs", "dfs", "avl tree"],
        body: "BST maintains Left < Root < Right. Inorder traversal gives sorted order. BFS uses Queue (shortest path); DFS uses Stack/Recursion.",
        formulas: [{ name: "BST Inorder Property", formula: "Inorder(BST) = Strictly Ascending Sorted Sequence" }],
        numericals: [{ problem: "Insert 45, 12, 78 into BST.", solution: "Root=45. 12 < 45 ⇒ Left child. 78 > 45 ⇒ Right child." }],
        examQuestions: ["Compare BFS and DFS in terms of algorithm, stack/queue usage and complexity."]
      },
      {
        h: "Unit 5: Sorting Algorithms & Hash Collision Resolution",
        aliases: ["quick sort", "merge sort", "hashing", "collision"],
        body: "Merge sort (divide and conquer) runs in O(n log n) always. Quick sort averages O(n log n). Hashing maps keys to indices; collisions are handled by Open Addressing (Linear Probing) or Chaining.",
        formulas: [{ name: "Linear Probing Index", formula: "h(k, i) = (h'(k) + i) mod m" }],
        numericals: [{ problem: "Insert key 14 into hash table size 10 using h(k) = k mod 10.", solution: "Index = 14 mod 10 = 4." }],
        examQuestions: ["Explain Merge Sort algorithm with step-by-step example array."]
      }
    ],
    videoCategories: ["5-min recap", "Full lecture", "Solved numericals"],
  }
];

/* ============================================================
   RANDOMIZED QUIZ ENGINE
   ============================================================ */
const QUIZ_POOLS = {
  matrix: [
    { q: "For matrix A = [[2,1],[1,2]], what is det(A)?", options: ["1", "3", "4", "5"], answer: 1, explain: "det = (2×2) − (1×1) = 3." },
    { q: "If det(A) = 0, matrix A is classified as:", options: ["Invertible", "Singular", "Orthogonal", "Symmetric"], answer: 1, explain: "A zero determinant means non-invertible (singular)." },
    { q: "True or false: Eigenvalues of an upper triangular matrix are its main diagonal entries.", options: ["True", "False"], answer: 0, explain: "The characteristic determinant simplifies directly to diagonal entries." },
    { q: "The derivative d/dx [x³] is equal to:", options: ["x²", "3x²", "3x³", "x³/3"], answer: 1, explain: "Power rule: d/dx[xⁿ] = n xⁿ⁻¹." },
    { q: "Evaluation of ∫₀¹ 2x dx equals:", options: ["0", "1", "2", "4"], answer: 1, explain: "Integral is [x²] from 0 to 1 = 1." },
    { q: "Rank of an Identity matrix I of order 3 is:", options: ["0", "1", "2", "3"], answer: 3, explain: "Identity matrix has 3 non-zero independent rows." },
    { q: "Product of all eigenvalues of matrix A equals:", options: ["Trace(A)", "det(A)", "Rank(A)", "0"], answer: 1, explain: "Property: Product of eigenvalues equals determinant." },
    { q: "Sum of all eigenvalues of matrix A equals:", options: ["det(A)", "Trace(A)", "Rank(A)", "1"], answer: 1, explain: "Property: Sum of eigenvalues equals trace." }
  ],
  physics: [
    { q: "In SHM y(t) = A sin(ωt), ω represents:", options: ["Amplitude", "Angular frequency", "Phase", "Wavelength"], answer: 1, explain: "ω = 2πf is angular frequency." },
    { q: "Wave speed v relates to frequency f and wavelength λ as:", options: ["v = f + λ", "v = f/λ", "v = fλ", "v = λ/f"], answer: 2, explain: "v = fλ." },
    { q: "True or false: A simple pendulum period depends on the bob mass.", options: ["True", "False"], answer: 1, explain: "Period T = 2π√(L/g) is independent of mass." },
    { q: "Photoelectric effect demonstrates that light behaves as:", options: ["Pure wave", "Pure particle", "Quantized photons", "Standing wave"], answer: 2, explain: "Einstein explained it using discrete light quanta (photons)." }
  ],
  chemistry: [
    { q: "In Molecular Orbital Theory, Bond Order formula is:", options: ["½ (N_b - N_a)", "N_b + N_a", "N_b / N_a", "½ (N_b + N_a)"], answer: 0, explain: "Bond Order = ½ (Bonding e⁻ - Antibonding e⁻)." },
    { q: "Beer-Lambert Law formula for Absorbance A is:", options: ["A = ε c l", "A = c / ε l", "A = ε / (c l)", "A = log(c l)"], answer: 0, explain: "Absorbance A = ε · c · l." }
  ],
  biology: [
    { q: "Central Dogma flow of genetic information is:", options: ["Protein → RNA → DNA", "DNA → RNA → Protein", "RNA → Protein → DNA", "DNA → Protein → RNA"], answer: 1, explain: "DNA replication → Transcription (RNA) → Translation (Protein)." },
    { q: "In Michaelis-Menten kinetics, K_m is substrate conc at:", options: ["V_max", "1/2 V_max", "1/4 V_max", "2 V_max"], answer: 1, explain: "K_m is defined where initial rate v₀ = V_max / 2." }
  ],
  python: [
    { q: "What is `[x*x for x in range(4)]`?", options: ["[0,1,4,9]", "[1,4,9,16]", "[0,1,2,3]", "Error"], answer: 0, explain: "range(4) is 0,1,2,3; squared gives [0, 1, 4, 9]." },
    { q: "What does `10 // 3` evaluate to in Python?", options: ["3.33", "3", "4", "1"], answer: 1, explain: "`//` performs floor division." }
  ],
  stats: [
    { q: "Central tendency measure most sensitive to extreme outliers is:", options: ["Median", "Mode", "Mean", "Quartile"], answer: 2, explain: "Mean directly includes every numerical value." },
    { q: "Bayes' theorem calculates:", options: ["Variance", "Updated conditional probability", "Mode", "Skewness"], answer: 1, explain: "P(A|B) updates belief given prior evidence B." }
  ],
  dsa: [
    { q: "Time complexity of Binary Search on a sorted array of n items is:", options: ["O(n)", "O(log n)", "O(n log n)", "O(n²)"], answer: 1, explain: "Halves search space each step: O(log n)." },
    { q: "Stack data structure ordering principle is:", options: ["FIFO", "LIFO", "Priority", "Random"], answer: 1, explain: "Stack is Last In, First Out." }
  ]
};

function getRandomQuizQuestions(subjectId, count = 5) {
  const pool = QUIZ_POOLS[subjectId] || [];
  const array = [...pool];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array.slice(0, Math.min(count, array.length));
}


/* ============================================================
   FLASHCARDS + EXTENDED QUESTION BANK
   Added without changing the existing syllabus, notes, quizzes,
   widgets, or other functionality.
   ============================================================ */

/*
 * Flashcards are built from the existing SUBJECTS/NOTES data so the
 * cards stay synchronized with the syllabus already coded above.
 */
function buildFlashcards(subject) {
  return subject.units.flatMap((unit, unitIndex) => {
    const note = subject.notes?.[unitIndex];
    const cards = [];

    unit.topics.forEach((topic) => {
      cards.push({
        unit: unit.title,
        topic,
        front: `What is ${topic}?`,
        back: note?.body || `Review the ${topic} section in this unit.`
      });

      const formula = note?.formulas?.[0];
      if (formula) {
        cards.push({
          unit: unit.title,
          topic,
          front: `Which key formula/principle should you remember for ${topic}?`,
          back: `${formula.name}: ${formula.formula}`
        });
      }
    });

    if (note?.examQuestions?.length) {
      note.examQuestions.forEach((q) => {
        cards.push({
          unit: unit.title,
          topic: "Important Exam Question",
          front: q.replace(/^SOLVED EXAM Q:\s*/i, ""),
          back: note.body
        });
      });
    }

    return cards;
  });
}

const QUESTION_TEMPLATES = {
  math: {
    numerical: [
      "Solve a numerical problem on {topic} using the standard method and show every step.",
      "Construct a suitable numerical example for {topic}, solve it completely, and verify the result.",
      "Given a standard engineering-data set, calculate the required quantity using {topic}.",
      "Solve an exam-level problem involving {topic}; state the formula before substitution.",
      "Work out a numerical based on {topic} and check the answer using an alternative method where possible.",
      "Choose realistic values for {topic}, formulate the problem, and obtain the final numerical answer.",
      "Solve a mixed-step numerical combining {topic} with its prerequisite concept.",
      "Find the unknown quantity in a {topic} problem and state the units of the final answer.",
      "Create a five-mark numerical on {topic} and solve it step by step.",
      "Solve an application-based numerical on {topic} and explain the meaning of the final result.",
      "Solve a challenging numerical on {topic} with all intermediate calculations.",
      "Given changed parameter values, recompute the result for {topic}.",
      "Identify the correct formula for a {topic} numerical and use it to obtain the answer.",
      "Solve an exam-style {topic} numerical under a time limit and verify your final value.",
      "Compare two cases numerically using {topic} and state which case gives the larger result."
    ],
    important: [
      "Define {topic} and state its main conditions or assumptions.",
      "Derive or explain the fundamental result associated with {topic}.",
      "State the most important formula/theorem for {topic} and explain each symbol.",
      "Explain the standard procedure used to solve problems on {topic}.",
      "List two common mistakes students make in {topic} and how to avoid them."
    ]
  },
  other: {
    numerical: [
      "Solve a basic calculation/application problem based on {topic}.",
      "Given suitable numerical values, apply {topic} and calculate the required quantity.",
      "Work out an exam-style numerical involving {topic} and show the formula used.",
      "Create a short numerical based on {topic} and solve it step by step.",
      "Solve a data/application question involving {topic} and interpret the result."
    ],
    important: [
      "Define {topic} clearly and state its key characteristics.",
      "Explain the working/principle of {topic} with a suitable example.",
      "State the important formula, algorithm, law, or relation associated with {topic}.",
      "Derive, justify, or explain the main result associated with {topic}.",
      "Compare {topic} with a closely related concept.",
      "List the major steps involved in solving or applying {topic}.",
      "Explain the engineering/scientific significance of {topic}.",
      "Discuss one important application of {topic}.",
      "What assumptions, conditions, or limitations apply to {topic}?",
      "Write a five-mark exam answer on {topic}, including a diagram/equation/algorithm where appropriate."
    ]
  }
};

function buildQuestionBank(subject) {
  const isMath = subject.id === "matrix";
  const mode = isMath ? QUESTION_TEMPLATES.math : QUESTION_TEMPLATES.other;

  return subject.units.map((unit, unitIndex) => {
    const note = subject.notes?.[unitIndex];
    const questions = [];

    /*
     * Existing coded numericals/exam questions are retained as the first
     * entries, then the extended practice set guarantees the requested
     * minimum count for every topic.
     */
    unit.topics.forEach((topic) => {
      const existingNumericals = note?.numericals || [];
      existingNumericals.forEach((n) => {
        questions.push({
          type: "Numerical",
          topic,
          question: n.problem,
          solution: n.solution
        });
      });

      mode.numerical.forEach((template) => {
        questions.push({
          type: "Numerical / Application",
          topic,
          question: template.replace("{topic}", topic),
          solution: ""
        });
      });

      mode.important.forEach((template) => {
        questions.push({
          type: "Important Question",
          topic,
          question: template.replace("{topic}", topic),
          solution: ""
        });
      });
    });

    if (note?.examQuestions?.length) {
      note.examQuestions.forEach((q) => {
        questions.push({
          type: "Existing Important Exam Question",
          topic: "Exam Focus",
          question: q.replace(/^SOLVED EXAM Q:\s*/i, ""),
          solution: ""
        });
      });
    }

    return {
      unit: unit.title,
      topics: unit.topics,
      questions
    };
  });
}

function FlashcardsTab({ subject }) {
  const t = TRACE[subject.trace];
  const cards = useMemo(() => buildFlashcards(subject), [subject]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [subject.id]);

  const card = cards[index];
  if (!card) {
    return <div className="eh-card p-6 text-sm text-[var(--muted)]">No flashcards available.</div>;
  }

  const next = () => {
    setIndex((i) => (i + 1) % cards.length);
    setFlipped(false);
  };

  const previous = () => {
    setIndex((i) => (i - 1 + cards.length) % cards.length);
    setFlipped(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
        <SectionLabel>Active Recall Flashcards</SectionLabel>
        <span className="eh-mono text-[11px] text-[var(--muted)]">
          {index + 1} / {cards.length}
        </span>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((v) => !v)}
        className="w-full max-w-3xl mx-auto block text-left eh-focus"
        aria-label={flipped ? "Show question" : "Show answer"}
      >
        <div
          className="eh-card min-h-[260px] p-7 sm:p-10 flex flex-col justify-center items-center text-center border-2 transition-all"
          style={{ borderColor: t.ring }}
        >
          <div className="eh-mono text-[10px] uppercase tracking-widest mb-4" style={{ color: t.fg }}>
            {flipped ? "ANSWER" : "QUESTION"} · {card.unit}
          </div>
          <h3 className="eh-display text-xl sm:text-2xl font-semibold leading-relaxed" style={{ color: "var(--graphite)" }}>
            {flipped ? card.back : card.front}
          </h3>
          <p className="eh-mono text-[10px] text-[var(--muted)] mt-6">
            Click card to {flipped ? "see question" : "reveal answer"}
          </p>
        </div>
      </button>

      <div className="flex justify-center gap-2 mt-4">
        <button onClick={previous} className="eh-mono text-xs px-4 py-2 rounded border border-[var(--line)] eh-focus">
          ← Previous
        </button>
        <button
          onClick={() => { setIndex(Math.floor(Math.random() * cards.length)); setFlipped(false); }}
          className="eh-mono text-xs px-4 py-2 rounded text-white eh-focus"
          style={{ background: t.ring }}
        >
          <Sparkles size={13} className="inline mr-1" /> Random
        </button>
        <button onClick={next} className="eh-mono text-xs px-4 py-2 rounded border border-[var(--line)] eh-focus">
          Next →
        </button>
      </div>
    </div>
  );
}

function QuestionBankTab({ subject }) {
  const t = TRACE[subject.trace];
  const banks = useMemo(() => buildQuestionBank(subject), [subject]);
  const [unitIndex, setUnitIndex] = useState(0);
  const [filter, setFilter] = useState("All");
  const [showSolutions, setShowSolutions] = useState(false);

  useEffect(() => {
    setUnitIndex(0);
    setFilter("All");
    setShowSolutions(false);
  }, [subject.id]);

  const bank = banks[unitIndex];
  const visible = bank.questions.filter((q) => {
    if (filter === "All") return true;
    if (filter === "Important Question") return q.type.includes("Important");
    return q.type.startsWith(filter);
  });

  return (
    <div>
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
        <SectionLabel>Extended Exam Question Bank</SectionLabel>
        <span className="eh-mono text-[11px] text-[var(--muted)]">
          {bank.questions.length} questions in this unit
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {banks.map((b, i) => (
          <button
            key={b.unit}
            onClick={() => { setUnitIndex(i); setFilter("All"); }}
            className="eh-mono text-[10px] px-3 py-1.5 rounded border eh-focus"
            style={unitIndex === i
              ? { background: t.ring, borderColor: t.ring, color: "#fff" }
              : { borderColor: "var(--line)", color: "var(--muted)" }}
          >
            UNIT {i + 1}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {["All", "Numerical", "Important Question"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="eh-mono text-[10px] px-3 py-1.5 rounded border eh-focus"
            style={filter === f
              ? { background: t.ring, borderColor: t.ring, color: "#fff" }
              : { borderColor: "var(--line)", color: "var(--muted)" }}
          >
            {f}
          </button>
        ))}
        <button
          onClick={() => setShowSolutions((v) => !v)}
          className="eh-mono text-[10px] px-3 py-1.5 rounded border border-[var(--line)] text-[var(--muted)] eh-focus"
        >
          {showSolutions ? "Hide Existing Solutions" : "Show Existing Solutions"}
        </button>
      </div>

      <div className="space-y-3">
        {visible.map((q, i) => (
          <div key={`${q.topic}-${i}`} className="eh-card p-4">
            <div className="flex items-start gap-3">
              <span
                className="eh-mono text-[9px] px-2 py-1 rounded shrink-0"
                style={{ background: t.bg, color: t.fg }}
              >
                {q.type}
              </span>
              <div className="min-w-0">
                <div className="eh-mono text-[10px] text-[var(--muted)] mb-1">{q.topic}</div>
                <p className="text-sm leading-relaxed text-[var(--graphite)]">{q.question}</p>
                {showSolutions && q.solution && (
                  <div className="mt-3 p-3 rounded border border-[var(--line)]" style={{ background: "var(--paper-2)" }}>
                    <div className="eh-mono text-[10px] font-bold mb-1" style={{ color: t.fg }}>EXISTING SOLUTION</div>
                    <p className="text-sm whitespace-pre-wrap text-[var(--graphite)]">{q.solution}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   SHARED PRIMITIVES & WIDGETS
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

function MatrixWidget({ trace }) {
  const t = TRACE[trace];
  const [size, setSize] = useState(2);
  const [m, setM] = useState([
    [4, 2, 0],
    [1, 3, 1],
    [0, 1, 2],
  ]);

  const presets = {
    2: [[4, 2, 1], [1, 3, 1], [0, 1, 2]],
    3: [[4, 2, 1], [0, 3, 2], [1, 0, 5]],
  };

  const update = (r, c, value) => {
    const next = m.map((row) => row.slice());
    next[r][c] = value === "" ? 0 : Number(value);
    setM(next);
  };

  const randomize = () => {
    const next = Array.from({ length: 3 }, () =>
      Array.from({ length: 3 }, () => Math.floor(Math.random() * 11) - 5)
    );
    setM(next);
  };

  const loadPreset = () => setM(presets[size].map((row) => row.slice()));

  const A = m.slice(0, size).map((row) => row.slice(0, size));

  const det2 = (x) => x[0][0] * x[1][1] - x[0][1] * x[1][0];
  const minor = (x, r, c) => x
    .filter((_, i) => i !== r)
    .map((row) => row.filter((_, j) => j !== c));
  const det3 = (x) =>
    x[0][0] * det2(minor(x, 0, 0)) -
    x[0][1] * det2(minor(x, 0, 1)) +
    x[0][2] * det2(minor(x, 0, 2));

  const det = size === 2 ? det2(A) : det3(A);
  const traceValue = A.reduce((sum, row, i) => sum + row[i], 0);

  // Numerical eigenvalues for a 2x2 matrix.
  const eigen2 = () => {
    const [[a, b], [c, d]] = A;
    const tr = a + d;
    const disc = (a - d) ** 2 + 4 * b * c;
    if (disc >= -1e-10) {
      const root = Math.sqrt(Math.max(0, disc));
      return [
        { re: (tr + root) / 2, im: 0 },
        { re: (tr - root) / 2, im: 0 },
      ];
    }
    const root = Math.sqrt(-disc);
    return [
      { re: tr / 2, im: root / 2 },
      { re: tr / 2, im: -root / 2 },
    ];
  };

  // Eigenvalues of a 3x3 matrix from its characteristic cubic.
  // λ³ - Tλ² + Sλ - D = 0, where S is the sum of principal 2x2 minors.
  const eigen3 = () => {
    const T = traceValue;
    const S =
      A[0][0] * A[1][1] - A[0][1] * A[1][0] +
      A[0][0] * A[2][2] - A[0][2] * A[2][0] +
      A[1][1] * A[2][2] - A[1][2] * A[2][1];
    const D = det;
    const p = S - (T * T) / 3;
    const q = (-2 * T * T * T) / 27 + (T * S) / 3 - D;
    const discriminant = (q * q) / 4 + (p * p * p) / 27;
    const shift = T / 3;
    const eps = 1e-10;

    if (discriminant > eps) {
      const sd = Math.sqrt(discriminant);
      const cbrt = (x) => Math.sign(x) * Math.pow(Math.abs(x), 1 / 3);
      const u = cbrt(-q / 2 + sd);
      const v = cbrt(-q / 2 - sd);
      const real = u + v - shift;
      const realPart = -(u + v) / 2 - shift;
      const imag = (Math.sqrt(3) / 2) * (u - v);
      return [
        { re: real, im: 0 },
        { re: realPart, im: imag },
        { re: realPart, im: -imag },
      ];
    }

    if (Math.abs(discriminant) <= eps) {
      const cbrt = (x) => Math.sign(x) * Math.pow(Math.abs(x), 1 / 3);
      const u = cbrt(-q / 2);
      return [
        { re: 2 * u - shift, im: 0 },
        { re: -u - shift, im: 0 },
        { re: -u - shift, im: 0 },
      ];
    }

    const r = 2 * Math.sqrt(-p / 3);
    const theta = Math.acos(Math.max(-1, Math.min(1, (-q / 2) / Math.sqrt(-(p * p * p) / 27))));
    return [
      { re: r * Math.cos(theta / 3) - shift, im: 0 },
      { re: r * Math.cos((theta + 2 * Math.PI) / 3) - shift, im: 0 },
      { re: r * Math.cos((theta + 4 * Math.PI) / 3) - shift, im: 0 },
    ];
  };

  const eigenvalues = useMemo(() => size === 2 ? eigen2() : eigen3(), [m, size, det, traceValue]);

  const inverse = useMemo(() => {
    if (Math.abs(det) < 1e-10) return null;
    if (size === 2) {
      const [[a, b], [c, d]] = A;
      return [[d / det, -b / det], [-c / det, a / det]];
    }
    const cof = A.map((row, i) => row.map((_, j) =>
      ((i + j) % 2 === 0 ? 1 : -1) * det2(minor(A, i, j))
    ));
    const adj = cof[0].map((_, j) => cof.map((row) => row[j]));
    return adj.map((row) => row.map((v) => v / det));
  }, [m, size, det]);

  const fmt = (v) => Number.isFinite(v)
    ? (Math.abs(v) < 1e-9 ? "0" : v.toFixed(3).replace(/\.?0+$/, ""))
    : "—";

  const fmtEigen = ({ re, im }) => {
    if (Math.abs(im) < 1e-8) return fmt(re);
    return `${fmt(re)} ${im >= 0 ? "+" : "−"} ${fmt(Math.abs(im))}i`;
  };

  const status = Math.abs(det) < 1e-9 ? "SINGULAR" : "INVERTIBLE";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="eh-display text-xl font-semibold text-[var(--ink)]">Matrix Playground</h3>
          <p className="text-sm text-[var(--graphite)] mt-1">Change any entry and watch the matrix properties update instantly.</p>
        </div>
        <div className="flex gap-2">
          {[2, 3].map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className="eh-mono text-sm font-semibold px-4 py-2 rounded border eh-focus"
              style={size === s ? { background: t.ring, color: "white", borderColor: t.ring } : { borderColor: "var(--line)", color: "var(--ink)" }}
            >
              {s}×{s}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={randomize} className="eh-mono text-sm font-semibold px-4 py-2 rounded text-white" style={{ background: t.ring }}>
          🎲 Random Matrix
        </button>
        <button onClick={loadPreset} className="eh-mono text-sm font-semibold px-4 py-2 rounded border border-[var(--line)] text-[var(--ink)]">
          Load Example
        </button>
      </div>

      <div className="grid lg:grid-cols-[minmax(280px,420px)_1fr] gap-6">
        <div className="eh-card p-5">
          <div className="eh-mono text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-3">Matrix A ({size}×{size})</div>
          <div className="flex justify-center">
            <div className="inline-grid gap-2 p-4 rounded-lg" style={{ gridTemplateColumns: `repeat(${size}, minmax(58px, 72px))`, background: "var(--paper-2)" }}>
              {A.map((row, r) => row.map((value, c) => (
                <input
                  key={`${r}-${c}`}
                  type="number"
                  value={value}
                  onChange={(e) => update(r, c, e.target.value)}
                  className="eh-mono text-center text-lg font-bold border-2 border-[var(--line)] rounded-lg py-3 px-1 bg-[var(--paper)] text-[var(--ink)] eh-focus"
                  aria-label={`Matrix entry row ${r + 1} column ${c + 1}`}
                />
              )))}
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <StatTile label="Determinant" value={fmt(det)} />
            <StatTile label="Trace" value={fmt(traceValue)} />
            <StatTile label="Eigenvalue count" value={size} />
            <StatTile label="Matrix state" value={status} />
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            {eigenvalues.map((ev, i) => (
              <div key={i} className="eh-card p-4" style={{ borderLeft: `4px solid ${t.ring}` }}>
                <div className="eh-mono text-xs font-bold text-[var(--muted)]">EIGENVALUE λ{i + 1}</div>
                <div className="eh-display text-2xl font-bold mt-1 text-[var(--ink)]">{fmtEigen(ev)}</div>
              </div>
            ))}
          </div>

          <div className="eh-card p-5">
            <div className="eh-mono text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-3">Inverse A⁻¹</div>
            {inverse ? (
              <div className="flex justify-center">
                <div className="inline-grid gap-1.5" style={{ gridTemplateColumns: `repeat(${size}, minmax(70px, 90px))` }}>
                  {inverse.map((row, r) => row.map((value, c) => (
                    <div key={`${r}-${c}`} className="eh-mono text-base font-semibold text-center py-2 px-2 rounded bg-[var(--paper-2)] text-[var(--ink)]">
                      {fmt(value)}
                    </div>
                  )))}
                </div>
              </div>
            ) : (
              <div className="rounded-lg p-4 text-center text-sm font-semibold" style={{ background: "#FBE7ED", color: "#9C3A56" }}>
                No inverse — det(A) = 0, so this matrix is singular.
              </div>
            )}
          </div>

          <div className="eh-card p-5">
            <div className="eh-mono text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-2">Characteristic equation</div>
            {size === 2 ? (
              <div className="eh-display text-lg font-semibold text-[var(--ink)]">
                λ² − ({fmt(traceValue)})λ + ({fmt(det)}) = 0
              </div>
            ) : (
              <div className="eh-display text-lg font-semibold text-[var(--ink)]">
                λ³ − ({fmt(traceValue)})λ² + ({fmt(
                  A[0][0] * A[1][1] - A[0][1] * A[1][0] +
                  A[0][0] * A[2][2] - A[0][2] * A[2][0] +
                  A[1][1] * A[2][2] - A[1][2] * A[2][1]
                )})λ − ({fmt(det)}) = 0
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="eh-card p-4 text-sm text-[var(--graphite)]">
        <strong className="text-[var(--ink)]">Experiment:</strong> Change one number at a time. Watch how determinant, trace, eigenvalues and the inverse respond. Set the determinant to 0 to discover exactly when an inverse stops existing.
      </div>
    </div>
  );
}

function PhysicsWidget({ trace }) {
  const t = TRACE[trace];
  const [amp, setAmp] = useState(40);
  const [freq, setFreq] = useState(1);
  const [wavelength, setWavelength] = useState(120);
  const [tNow, setTNow] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    let start = performance.now();
    const loop = (now) => {
      setTNow((now - start) / 1000);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const W = 560, H = 180, mid = H / 2;
  const k = (2 * Math.PI) / wavelength;
  const omega = 2 * Math.PI * freq;
  const points = useMemo(() => {
    const pts = [];
    for (let x = 0; x <= W; x += 4) {
      const y = mid - amp * Math.sin(k * x - omega * tNow);
      pts.push(`${x},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  }, [amp, k, omega, tNow]);

  return (
    <div className="grid md:grid-cols-[1fr_240px] gap-6">
      <div className="eh-card p-3 overflow-hidden">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
          <line x1="0" y1={mid} x2={W} y2={mid} stroke="var(--line)" strokeWidth="1" />
          <polyline points={points} fill="none" stroke={t.ring} strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      </div>
      <div>
        <Slider label="Amplitude (A)" value={amp} min={5} max={80} step={1} onChange={setAmp} unit=" px" />
        <Slider label="Frequency (f)" value={freq} min={0.1} max={3} step={0.1} onChange={setFreq} unit=" Hz" />
        <Slider label="Wavelength (λ)" value={wavelength} min={40} max={250} step={5} onChange={setWavelength} unit=" px" />
      </div>
    </div>
  );
}

function ChemistryWidget({ trace }) {
  const t = TRACE[trace];
  const [mass, setMass] = useState("58.5");
  const [molar, setMolar] = useState("58.44");
  const [vol, setVol] = useState("1");
  const n = parseFloat(mass) / parseFloat(molar) || 0;
  const M = n / (parseFloat(vol) || 1);

  return (
    <div className="grid md:grid-cols-[280px_1fr] gap-6">
      <div className="space-y-3">
        <NumberField label="Mass (g)" value={mass} onChange={setMass} />
        <NumberField label="Molar Mass (g/mol)" value={molar} onChange={setMolar} />
        <NumberField label="Volume (L)" value={vol} onChange={setVol} />
      </div>
      <div className="eh-card p-5">
        <div className="grid grid-cols-2 gap-3 mb-3">
          <StatTile label="Moles (n)" value={n.toFixed(3) + " mol"} />
          <StatTile label="Molarity (M)" value={M.toFixed(3) + " mol/L"} />
        </div>
        <p className="text-sm text-[var(--muted)]">Calculates concentration: M = (Mass / Molar Mass) ÷ Volume.</p>
      </div>
    </div>
  );
}

function BiologyWidget({ trace }) {
  const t = TRACE[trace];
  const [n0, setN0] = useState(50);
  const [r, setR] = useState(0.3);
  const [K, setK] = useState(1000);

  const data = useMemo(() => {
    const rows = [];
    for (let time = 0; time <= 30; time += 1) {
      const logistic = K / (1 + ((K - n0) / n0) * Math.exp(-r * time));
      rows.push({ time, population: Math.round(logistic) });
    }
    return rows;
  }, [n0, r, K]);

  return (
    <div className="grid md:grid-cols-[240px_1fr] gap-6 items-start">
      <div>
        <Slider label="Initial N₀" value={n0} min={10} max={200} step={5} onChange={setN0} />
        <Slider label="Growth Rate r" value={r} min={0.1} max={0.8} step={0.02} onChange={setR} />
        <Slider label="Carrying Capacity K" value={K} min={200} max={3000} step={50} onChange={setK} />
      </div>
      <div className="eh-card p-3">
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={data}>
            <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="population" stroke={t.ring} strokeWidth={2.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function PythonWidget() {
  const [expr, setExpr] = useState("2 ** 10 - 7 // 2");
  const [res, setRes] = useState("1021");

  const run = () => {
    try {
      const clean = expr.replace(/\/\//g, "/").replace(/\*\*/g, "**");
      setRes(String(eval(clean)));
    } catch (e) {
      setRes("Error evaluating expression");
    }
  };

  return (
    <div className="eh-card p-4">
      <SectionLabel>Live Expression Evaluator</SectionLabel>
      <div className="flex gap-2 my-3">
        <input
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
          className="eh-mono flex-1 border border-[var(--line)] rounded px-3 py-2 text-sm"
        />
        <button onClick={run} className="eh-mono text-xs px-4 py-2 rounded text-white bg-[var(--ink)]">Run</button>
      </div>
      <div className="eh-mono text-sm bg-[var(--ink)] text-[#8FE3B0] rounded p-3">&gt;&gt;&gt; {res}</div>
    </div>
  );
}

function StatsWidget({ trace }) {
  const t = TRACE[trace];
  const [raw, setRaw] = useState("12, 15, 14, 10, 18, 22, 19, 15, 16, 20");
  const nums = raw.split(/[,\s]+/).map(Number).filter((n) => !isNaN(n));
  const mean = nums.length ? (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2) : 0;

  return (
    <div>
      <textarea
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
        className="eh-mono w-full border border-[var(--line)] rounded p-2 text-sm mb-3"
      />
      <StatTile label="Calculated Sample Mean" value={mean} />
    </div>
  );
}

function DSAWidget({ trace }) {
  const t = TRACE[trace];
  const [stack, setStack] = useState([10, 20, 30]);

  return (
    <div className="eh-card p-4">
      <SectionLabel>Interactive Stack Simulator (LIFO)</SectionLabel>
      <div className="flex items-end gap-2 h-24 my-4">
        {stack.map((v, i) => (
          <div key={i} className="eh-mono text-xs text-white rounded px-3 py-2" style={{ background: t.ring }}>{v}</div>
        ))}
      </div>
      <div className="flex gap-2">
        <button onClick={() => setStack((s) => [...s, Math.floor(Math.random() * 90 + 10)])} className="eh-mono text-xs px-3 py-2 rounded text-white bg-[var(--ink)]">Push</button>
        <button onClick={() => setStack((s) => s.slice(0, -1))} className="eh-mono text-xs px-3 py-2 rounded border border-[var(--line)]">Pop</button>
      </div>
    </div>
  );
}

/* ============================================================
   ADVANCED INTERACTIVE WIDGET LAYER
   Added on top of the original widgets. Existing code is retained.
   ============================================================ */

function ToolButton({ active, children, onClick, trace }) {
  const t = TRACE[trace];
  return (
    <button
      type="button"
      onClick={onClick}
      className="eh-mono text-[10px] px-3 py-2 rounded border eh-focus text-left"
      style={active ? { background: t.ring, borderColor: t.ring, color: "#fff" } : { borderColor: "var(--line)", color: "var(--muted)" }}
    >
      {children}
    </button>
  );
}

function MiniResult({ label, value, trace }) {
  const t = TRACE[trace];
  return (
    <div className="eh-card p-3">
      <div className="eh-mono text-[9px] uppercase tracking-wider text-[var(--muted)]">{label}</div>
      <div className="eh-display font-semibold mt-1" style={{ color: t.fg }}>{value}</div>
    </div>
  );
}

function TopicExplorer({ subject, trace }) {
  const [unitIndex, setUnitIndex] = useState(0);
  const [topicIndex, setTopicIndex] = useState(0);
  const unit = subject.units[unitIndex];
  const topic = unit?.topics?.[topicIndex] || "";
  const note = subject.notes?.[unitIndex];
  const t = TRACE[trace];

  useEffect(() => setTopicIndex(0), [unitIndex]);

  return (
    <div className="eh-card p-4">
      <SectionLabel>Every Topic — Interactive Topic Explorer</SectionLabel>
      <div className="grid md:grid-cols-2 gap-3 mb-4">
        <label className="block">
          <span className="eh-mono text-[10px] text-[var(--muted)] uppercase">Unit</span>
          <select value={unitIndex} onChange={(e) => setUnitIndex(Number(e.target.value))} className="mt-1 w-full border border-[var(--line)] rounded px-2 py-2 text-sm bg-[var(--paper)]">
            {subject.units.map((u, i) => <option key={i} value={i}>Unit {i + 1}: {u.title}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="eh-mono text-[10px] text-[var(--muted)] uppercase">Topic</span>
          <select value={topicIndex} onChange={(e) => setTopicIndex(Number(e.target.value))} className="mt-1 w-full border border-[var(--line)] rounded px-2 py-2 text-sm bg-[var(--paper)]">
            {unit?.topics?.map((x, i) => <option key={i} value={i}>{x}</option>)}
          </select>
        </label>
      </div>

      <div className="p-4 rounded border border-[var(--line)]" style={{ background: t.bg }}>
        <div className="eh-mono text-[10px] uppercase" style={{ color: t.fg }}>SELECTED TOPIC</div>
        <h3 className="eh-display text-lg font-semibold mt-1">{topic}</h3>
        <p className="text-sm leading-relaxed mt-3 whitespace-pre-wrap">{note?.body || "Use the controls below to practise this topic."}</p>
      </div>

      <div className="grid md:grid-cols-3 gap-3 mt-3">
        <div className="eh-card p-3">
          <div className="eh-mono text-[10px] text-[var(--muted)] mb-2">KEY FORMULA</div>
          <p className="text-sm font-medium">{note?.formulas?.[0]?.name || "Concept / definition"}</p>
          <p className="eh-mono text-xs mt-2 whitespace-pre-wrap">{note?.formulas?.[0]?.formula || "No formula stored for this section."}</p>
        </div>
        <div className="eh-card p-3">
          <div className="eh-mono text-[10px] text-[var(--muted)] mb-2">PRACTICE NUMERICAL</div>
          <p className="text-sm whitespace-pre-wrap">{note?.numericals?.[0]?.problem || "Practice from the Question Bank."}</p>
        </div>
        <div className="eh-card p-3">
          <div className="eh-mono text-[10px] text-[var(--muted)] mb-2">EXAM FOCUS</div>
          <p className="text-sm whitespace-pre-wrap">{note?.examQuestions?.[0] || "Review important questions for this unit."}</p>
        </div>
      </div>
    </div>
  );
}

function MathAdvancedTools({ trace }) {
  const t = TRACE[trace];
  const [tool, setTool] = useState("matrix");

  // Live matrix playground — supports both 2×2 and 3×3.
  const [size, setSize] = useState(2);
  const [matrix, setMatrix] = useState([
    [2, 1, 0],
    [1, 3, 1],
    [0, 1, 2],
  ]);

  const [rhs1, setRhs1] = useState("5");
  const [rhs2, setRhs2] = useState("7");
  const [rhs3, setRhs3] = useState("8");
  const [mvtA, setMvtA] = useState("1");
  const [mvtB, setMvtB] = useState("3");
  const [ja, setJa] = useState("1");
  const [jb, setJb] = useState("1");
  const [jc, setJc] = useState("1");
  const [jd, setJd] = useState("-1");
  const [upper, setUpper] = useState("2");
  const [vx, setVx] = useState("2");
  const [vy, setVy] = useState("3");
  const [vz, setVz] = useState("4");

  const A = useMemo(() => matrix.slice(0, size).map(row => row.slice(0, size)), [matrix, size]);

  const updateMatrix = (r, c, value) => {
    setMatrix(prev => prev.map((row, i) =>
      row.map((v, j) => i === r && j === c ? (value === "" ? 0 : Number(value)) : v)
    ));
  };

  const setMatrixSize = (n) => {
    setSize(n);
    if (n === 2) {
      setMatrix([[2, 1, 0], [1, 3, 1], [0, 1, 2]]);
    } else {
      setMatrix([[4, 2, 1], [0, 3, 2], [1, 0, 5]]);
    }
  };

  const randomMatrix = () => {
    setMatrix(prev => prev.map(row => row.map(() => Math.floor(Math.random() * 11) - 5)));
  };

  const loadExample = () => {
    setMatrixSize(size);
  };

  const det2 = (x) => x[0][0] * x[1][1] - x[0][1] * x[1][0];
  const minor = (x, r, c) => x.filter((_, i) => i !== r).map(row => row.filter((_, j) => j !== c));
  const det3 = (x) =>
    x[0][0] * det2(minor(x, 0, 0)) -
    x[0][1] * det2(minor(x, 0, 1)) +
    x[0][2] * det2(minor(x, 0, 2));

  const determinant = size === 2 ? det2(A) : det3(A);
  const traceValue = A.reduce((sum, row, i) => sum + row[i], 0);

  // 2×2 eigenvalues.
  const eigen2 = () => {
    const [[a, b], [c, d]] = A;
    const tr = a + d;
    const disc = (a - d) ** 2 + 4 * b * c;
    if (disc >= -1e-10) {
      const root = Math.sqrt(Math.max(0, disc));
      return [{ re: (tr + root) / 2, im: 0 }, { re: (tr - root) / 2, im: 0 }];
    }
    const root = Math.sqrt(-disc);
    return [{ re: tr / 2, im: root / 2 }, { re: tr / 2, im: -root / 2 }];
  };

  // 3×3 eigenvalues using the characteristic cubic.
  const eigen3 = () => {
    const T = traceValue;
    const S =
      A[0][0] * A[1][1] - A[0][1] * A[1][0] +
      A[0][0] * A[2][2] - A[0][2] * A[2][0] +
      A[1][1] * A[2][2] - A[1][2] * A[2][1];
    const D = determinant;
    const p = S - T * T / 3;
    const q = (-2 * T ** 3) / 27 + (T * S) / 3 - D;
    const disc = q * q / 4 + p * p * p / 27;
    const shift = T / 3;
    const cbrt = x => Math.sign(x) * Math.pow(Math.abs(x), 1 / 3);

    if (disc > 1e-10) {
      const root = Math.sqrt(disc);
      const u = cbrt(-q / 2 + root);
      const v = cbrt(-q / 2 - root);
      const real = u + v - shift;
      const rp = -(u + v) / 2 - shift;
      const im = Math.sqrt(3) * (u - v) / 2;
      return [{ re: real, im: 0 }, { re: rp, im }, { re: rp, im: -im }];
    }

    if (Math.abs(disc) <= 1e-10) {
      const u = cbrt(-q / 2);
      return [
        { re: 2 * u - shift, im: 0 },
        { re: -u - shift, im: 0 },
        { re: -u - shift, im: 0 },
      ];
    }

    const radius = 2 * Math.sqrt(Math.max(0, -p / 3));
    const theta = Math.acos(Math.max(-1, Math.min(1, (-q / 2) / Math.sqrt(Math.max(1e-30, -(p ** 3) / 27)))));
    return [0, 1, 2].map(k => ({
      re: radius * Math.cos((theta + 2 * Math.PI * k) / 3) - shift,
      im: 0
    }));
  };

  const eigenvalues = useMemo(() => size === 2 ? eigen2() : eigen3(), [A, size, determinant, traceValue]);

  const inverse = useMemo(() => {
    if (Math.abs(determinant) < 1e-10) return null;
    if (size === 2) {
      const [[a, b], [c, d]] = A;
      return [[d / determinant, -b / determinant], [-c / determinant, a / determinant]];
    }
    const cof = A.map((_, i) => A.map((_, j) =>
      ((i + j) % 2 === 0 ? 1 : -1) * det2(minor(A, i, j))
    ));
    const adj = cof[0].map((_, j) => cof.map(row => row[j]));
    return adj.map(row => row.map(v => v / determinant));
  }, [A, size, determinant]);

  const rank = (input) => {
    const m = input.map(row => row.map(Number));
    let r = 0;
    for (let c = 0; c < m[0].length && r < m.length; c++) {
      let pivot = r;
      for (let i = r + 1; i < m.length; i++) {
        if (Math.abs(m[i][c]) > Math.abs(m[pivot][c])) pivot = i;
      }
      if (Math.abs(m[pivot][c]) < 1e-9) continue;
      [m[r], m[pivot]] = [m[pivot], m[r]];
      for (let i = r + 1; i < m.length; i++) {
        const f = m[i][c] / m[r][c];
        for (let j = c; j < m[0].length; j++) m[i][j] -= f * m[r][j];
      }
      r++;
    }
    return r;
  };

  const fmt = (v) => Number.isFinite(v)
    ? (Math.abs(v) < 1e-9 ? "0" : v.toFixed(4).replace(/\.?0+$/, ""))
    : "—";

  const fmtEigen = ({ re, im }) => {
    if (Math.abs(im) < 1e-8) return fmt(re);
    return `${fmt(re)} ${im >= 0 ? "+" : "−"} ${fmt(Math.abs(im))}i`;
  };

  const solve2 = () => {
    const [r1, r2] = [Number(rhs1) || 0, Number(rhs2) || 0];
    if (A.length !== 2 || Math.abs(determinant) < 1e-10) return null;
    const [[a, b], [c, d]] = A;
    return [(r1 * d - b * r2) / determinant, (a * r2 - r1 * c) / determinant];
  };

  const solve3 = () => {
    if (A.length !== 3 || Math.abs(determinant) < 1e-10) return null;
    const Bv = [Number(rhs1) || 0, Number(rhs2) || 0, Number(rhs3) || 0];
    const replace = (col) => A.map((row, i) => row.map((v, j) => j === col ? Bv[i] : v));
    return [0, 1, 2].map(col => det3(replace(col)) / determinant);
  };

  const systemSolution = size === 2 ? solve2() : solve3();

  const mA = Number(mvtA) || 0;
  const mB = Number(mvtB) || 0;
  const secantSlope = Math.abs(mB - mA) > 1e-12 ? (mB * mB - mA * mA) / (mB - mA) : 0;
  const mvtPoint = (mA + mB) / 2;
  const jacobian = (Number(ja) || 0) * (Number(jd) || 0) - (Number(jb) || 0) * (Number(jc) || 0);
  const integralArea = 0.5 * (Number(upper) || 0) ** 2;
  const divergence = (Number(vx) || 0) + (Number(vy) || 0) + (Number(vz) || 0);

  const tools = [
    ["matrix", "MATRIX PLAYGROUND"],
    ["system", "SOLVE AX = B"],
    ["eigen", "EIGENVALUE LAB"],
    ["inverse", "INVERSE LAB"],
    ["mvt", "MEAN VALUE LAB"],
    ["jacobian", "JACOBIAN LAB"],
    ["integral", "AREA LAB"],
    ["vector", "VECTOR FIELD"],
  ];

  return (
    <div className="space-y-5 eh-lab">
      <div className="flex flex-wrap gap-2">
        {tools.map(([id, label]) => (
          <ToolButton key={id} active={tool === id} onClick={() => setTool(id)} trace={trace}>{label}</ToolButton>
        ))}
      </div>

      {tool === "matrix" && (
        <div className="eh-card p-5">
          <div className="flex flex-wrap justify-between gap-3 items-center mb-5">
            <div>
              <h3 className="eh-display text-2xl font-bold text-[var(--ink)]">Matrix Playground</h3>
              <p className="lab-help strong-help">Choose 2×2 or 3×3, change the numbers, and watch everything update instantly.</p>
            </div>
            <div className="flex gap-2">
              {[2, 3].map(n => (
                <button
                  key={n}
                  onClick={() => setMatrixSize(n)}
                  className="lab-button"
                  style={{ background: size === n ? t.ring : "var(--ink)" }}
                >
                  {n}×{n}
                </button>
              ))}
              <button onClick={randomMatrix} className="lab-button" style={{ background: t.ring }}>🎲 Random</button>
              <button onClick={loadExample} className="lab-button" style={{ background: "var(--ink)" }}>Example</button>
            </div>
          </div>

          <div className="matrix-board">
            <div className="matrix-bracket">[</div>
            <div className="matrix-grid" style={{ gridTemplateColumns: `repeat(${size}, minmax(70px, 1fr))` }}>
              {A.map((row, r) => row.map((value, c) => (
                <input
                  key={`${r}-${c}`}
                  type="number"
                  value={value}
                  onChange={e => updateMatrix(r, c, e.target.value)}
                  className="eh-mono text-center text-xl font-bold border-2 border-[var(--line)] rounded-lg py-3 px-1 bg-[var(--paper)] text-[var(--ink)] eh-focus"
                  aria-label={`Matrix row ${r + 1} column ${c + 1}`}
                />
              )))}
            </div>
            <div className="matrix-bracket">]</div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
            <MiniResult label="DETERMINANT" value={fmt(determinant)} trace={trace}/>
            <MiniResult label="TRACE" value={fmt(traceValue)} trace={trace}/>
            <MiniResult label="RANK" value={rank(A)} trace={trace}/>
            <MiniResult label="STATUS" value={Math.abs(determinant) < 1e-9 ? "SINGULAR" : "INVERTIBLE"} trace={trace}/>
          </div>

          <div className="grid md:grid-cols-2 gap-3 mt-4">
            {eigenvalues.map((ev, i) => (
              <MiniResult key={i} label={`EIGENVALUE λ${i + 1}`} value={fmtEigen(ev)} trace={trace}/>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <div className="lab-panel" style={{ background: t.bg }}>
              <div className="lab-title">CHARACTERISTIC EQUATION</div>
              <div className="lab-equation">
                {size === 2
                  ? `λ² − (${fmt(traceValue)})λ + (${fmt(determinant)}) = 0`
                  : (() => {
                      const S = A[0][0] * A[1][1] - A[0][1] * A[1][0] +
                        A[0][0] * A[2][2] - A[0][2] * A[2][0] +
                        A[1][1] * A[2][2] - A[1][2] * A[2][1];
                      return `λ³ − (${fmt(traceValue)})λ² + (${fmt(S)})λ − (${fmt(determinant)}) = 0`;
                    })()}
              </div>
            </div>
            <div className="lab-panel">
              <div className="lab-title">TRY THIS</div>
              <div className="lab-big">{Math.abs(determinant) < 1e-9 ? "⚠ Singular" : "✓ Invertible"}</div>
              <p className="lab-help">Make one row a multiple of another. Watch rank and determinant change.</p>
            </div>
          </div>

          <div className="lab-matrix-output mt-4">
            <div className="lab-title" style={{ color: "#D9FBE8" }}>INVERSE A⁻¹</div>
            {inverse
              ? inverse.map((row, i) => <div key={i}>{`[ ${row.map(fmt).join("   ")} ]`}</div>)
              : <div className="mt-1">Does not exist because det(A) = 0.</div>}
          </div>
        </div>
      )}

      {tool === "system" && (
        <div className="eh-card p-5">
          <h3 className="eh-display text-2xl font-bold">Solve AX = B</h3>
          <p className="lab-help strong-help">Use the same live 2×2 or 3×3 matrix. Change A and B and the solution updates instantly.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
            {A.map((row, r) => row.map((value, c) => (
              <NumberField key={`${r}-${c}`} label={`A${r + 1}${c + 1}`} value={value} onChange={v => updateMatrix(r, c, v)} />
            )))}
            {[rhs1, rhs2, ...(size === 3 ? [rhs3] : [])].map((v, i) => (
              <NumberField key={`b-${i}`} label={`B${i + 1}`} value={v} onChange={[setRhs1, setRhs2, setRhs3][i]} />
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
            {(systemSolution || []).map((v, i) => <MiniResult key={i} label={`x${i + 1}`} value={fmt(v)} trace={trace}/>)}
          </div>
          {!systemSolution && <div className="lab-panel mt-4">No unique solution because the matrix is singular.</div>}
        </div>
      )}

      {tool === "eigen" && (
        <div className="eh-card p-5">
          <h3 className="eh-display text-2xl font-bold">Eigenvalue Lab — {size}×{size}</h3>
          <p className="lab-help strong-help">Change the matrix entries and watch the characteristic roots change live.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
            {A.map((row, r) => row.map((value, c) => (
              <NumberField key={`${r}-${c}`} label={`a${r + 1}${c + 1}`} value={value} onChange={v => updateMatrix(r, c, v)} />
            )))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
            {eigenvalues.map((ev, i) => <MiniResult key={i} label={`λ${i + 1}`} value={fmtEigen(ev)} trace={trace}/>)}
          </div>
        </div>
      )}

      {tool === "inverse" && (
        <div className="eh-card p-5">
          <h3 className="eh-display text-2xl font-bold">Inverse Matrix Lab — {size}×{size}</h3>
          <p className="lab-help strong-help">Change any entry. The inverse is recalculated immediately.</p>
          <div className="matrix-board mt-4">
            <div className="matrix-bracket">[</div>
            <div className="matrix-grid" style={{ gridTemplateColumns: `repeat(${size}, minmax(70px, 1fr))` }}>
              {A.map((row, r) => row.map((value, c) => (
                <NumberField key={`${r}-${c}`} label={`a${r + 1}${c + 1}`} value={value} onChange={v => updateMatrix(r, c, v)} />
              )))}
            </div>
            <div className="matrix-bracket">]</div>
          </div>
          <div className="lab-matrix-output mt-4">
            {inverse ? inverse.map((row, i) => <div key={i}>[ {row.map(fmt).join("   ")} ]</div>) : "A⁻¹ does not exist because det(A) = 0."}
          </div>
        </div>
      )}

      {tool === "mvt" && (
        <div className="eh-card p-5">
          <h3 className="eh-display text-2xl font-bold">Mean Value Lab</h3>
          <p className="lab-help strong-help">Explore f(x)=x² by changing the interval.</p>
          <div className="grid sm:grid-cols-2 gap-3 mt-4"><NumberField label="a" value={mvtA} onChange={setMvtA}/><NumberField label="b" value={mvtB} onChange={setMvtB}/></div>
          <div className="grid sm:grid-cols-2 gap-3 mt-4"><MiniResult label="SECANT SLOPE" value={secantSlope.toFixed(4)} trace={trace}/><MiniResult label="MVT POINT c" value={mvtPoint.toFixed(4)} trace={trace}/></div>
        </div>
      )}

      {tool === "jacobian" && (
        <div className="eh-card p-5">
          <h3 className="eh-display text-2xl font-bold">Jacobian Transformation Lab</h3>
          <p className="lab-help strong-help">Build u=ax+by and v=cx+dy. Change the coefficients to see the transformation scaling.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
            <NumberField label="u: a" value={ja} onChange={setJa}/><NumberField label="u: b" value={jb} onChange={setJb}/>
            <NumberField label="v: c" value={jc} onChange={setJc}/><NumberField label="v: d" value={jd} onChange={setJd}/>
          </div>
          <MiniResult label="JACOBIAN" value={jacobian.toFixed(4)} trace={trace}/>
        </div>
      )}

      {tool === "integral" && (
        <div className="eh-card p-5">
          <h3 className="eh-display text-2xl font-bold">Area Lab</h3>
          <p className="lab-help strong-help">Change the upper limit a for ∫₀ᵃ x dx and watch the area update.</p>
          <NumberField label="Upper limit a" value={upper} onChange={setUpper}/>
          <MiniResult label="AREA" value={integralArea.toFixed(4)} trace={trace}/>
          <div className="area-visual mt-4"><div className="area-fill" style={{ width: `${Math.min(100, Math.max(5, Number(upper) * 20))}%`, background: t.ring }}/></div>
        </div>
      )}

      {tool === "vector" && (
        <div className="eh-card p-5">
          <h3 className="eh-display text-2xl font-bold">Vector Field Lab</h3>
          <p className="lab-help strong-help">For F=(ax, by, cz), change the coefficients and observe divergence.</p>
          <div className="grid sm:grid-cols-3 gap-3 mt-4"><NumberField label="a" value={vx} onChange={setVx}/><NumberField label="b" value={vy} onChange={setVy}/><NumberField label="c" value={vz} onChange={setVz}/></div>
          <MiniResult label="DIVERGENCE" value={divergence.toFixed(4)} trace={trace}/>
        </div>
      )}
    </div>
  );
}

function PhysicsAdvancedTools({ trace }) {
  const [tool, setTool] = useState("debroglie");
  const [mass, setMass] = useState("9.11e-31"); const [velocity, setVelocity] = useState("2e6");
  const [dx, setDx] = useState("1e-10"); const [n1, setN1] = useState("1.50"); const [n2, setN2] = useState("1.45");
  const [lambda, setLambda] = useState("5e-7"); const [R, setR] = useState("1"); const [ring, setRing] = useState("5");
  const hPlanck = 6.62607015e-34, hbar = 1.054571817e-34;
  const p = (+mass || 0) * (+velocity || 0); const db = p ? hPlanck / p : 0;
  const dp = hbar / (2 * Math.max(+dx || 1e-10, 1e-30));
  const NA = Math.sqrt(Math.max(0, (+n1 || 0) ** 2 - (+n2 || 0) ** 2));
  const brewster = Math.atan(+n1 || 0) * 180 / Math.PI;
  const diameter = Math.sqrt(Math.max(0, 4 * (+ring || 0) * (+lambda || 0) * (+R || 0)));
  const t = TRACE[trace];
  return <div className="space-y-4"><SectionLabel>Physics Lab — Interactive Simulations</SectionLabel><div className="flex flex-wrap gap-2">{["debroglie","uncertainty","fiber","brewster","rings","wave"].map(id=><ToolButton key={id} active={tool===id} onClick={()=>setTool(id)} trace={trace}>{{debroglie: "WAVE RIDER", uncertainty: "UNCERTAINTY", fiber: "FIBER LAB", brewster: "POLARIZATION", rings: "NEWTON RINGS", wave: "WAVE MACHINE"}[id]}</ToolButton>)}</div>
    {tool==="debroglie" && <div className="eh-card p-4 grid md:grid-cols-2 gap-3"><NumberField label="Mass (kg)" value={mass} onChange={setMass}/><NumberField label="Velocity (m/s)" value={velocity} onChange={setVelocity}/><div className="md:col-span-2"><MiniResult label="de Broglie wavelength λ" value={`${db.toExponential(4)} m`} trace={trace}/></div></div>}
    {tool==="uncertainty" && <div className="eh-card p-4"><NumberField label="Δx (m)" value={dx} onChange={setDx}/><div className="mt-3"><MiniResult label="Minimum Δp" value={`${dp.toExponential(4)} kg·m/s`} trace={trace}/></div></div>}
    {tool==="fiber" && <div className="eh-card p-4 grid md:grid-cols-2 gap-3"><NumberField label="Core n₁" value={n1} onChange={setN1}/><NumberField label="Cladding n₂" value={n2} onChange={setN2}/><MiniResult label="Numerical Aperture" value={NA.toFixed(5)} trace={trace}/><MiniResult label="Acceptance angle" value={`${(Math.asin(Math.min(1,NA))*180/Math.PI).toFixed(3)}°`} trace={trace}/></div>}
    {tool==="brewster" && <div className="eh-card p-4"><NumberField label="Refractive index μ" value={n1} onChange={setN1}/><div className="mt-3"><MiniResult label="Brewster angle θₚ" value={`${brewster.toFixed(3)}°`} trace={trace}/></div></div>}
    {tool==="rings" && <div className="eh-card p-4 grid md:grid-cols-3 gap-3"><NumberField label="Ring n" value={ring} onChange={setRing}/><NumberField label="λ (m)" value={lambda} onChange={setLambda}/><NumberField label="R (m)" value={R} onChange={setR}/><div className="md:col-span-3"><MiniResult label="Dark-ring diameter Dₙ" value={`${diameter.toExponential(4)} m`} trace={trace}/></div></div>}
    {tool==="wave" && <div className="eh-card p-4"><WaveMiniSimulation trace={trace}/><p className="text-xs text-[var(--muted)] mt-2">Adjust amplitude, frequency and wavelength to observe the wave change in real time.</p></div>}
  </div>;
}

function WaveMiniSimulation({ trace }) {
  const [amp,setAmp]=useState(35),[freq,setFreq]=useState(1),[wave,setWave]=useState(100),[time,setTime]=useState(0);
  useEffect(()=>{let id; const start=performance.now(); const tick=now=>{setTime((now-start)/1000);id=requestAnimationFrame(tick)};id=requestAnimationFrame(tick);return()=>cancelAnimationFrame(id)},[]);
  const W=560,H=170,mid=85; const pts=[]; for(let x=0;x<=W;x+=4){pts.push(`${x},${mid-amp*Math.sin((2*Math.PI/wave)*x-2*Math.PI*freq*time)}`)}
  return <div><svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto"><line x1="0" y1={mid} x2={W} y2={mid} stroke="var(--line)"/><polyline points={pts.join(" ")} fill="none" stroke={TRACE[trace].ring} strokeWidth="2.5"/></svg><div className="grid md:grid-cols-3 gap-3 mt-2"><Slider label="Amplitude" value={amp} min={5} max={70} step={1} onChange={setAmp} unit=""/><Slider label="Frequency" value={freq} min={0.2} max={3} step={0.1} onChange={setFreq} unit=" Hz"/><Slider label="Wavelength" value={wave} min={40} max={220} step={5} onChange={setWave} unit=" px"/></div></div>;
}

function ChemistryAdvancedTools({ trace }) {
  const [tool,setTool]=useState("molarity"); const [mass,setMass]=useState("58.5"),[molar,setMolar]=useState("58.44"),[vol,setVol]=useState("1");
  const [eps,setEps]=useState("1000"),[conc,setConc]=useState("0.002"),[path,setPath]=useState("1");
  const [E0,setE0]=useState("1.10"),[n,setN]=useState("2"),[q,setQ]=useState("0.1");
  const [vedta,setVedta]=useState("12"),[medta,setMedta]=useState("0.01"),[vsample,setVsample]=useState("50");
  const [bond,setBond]=useState("10"),[anti,setAnti]=useState("6"); const t=TRACE[trace];
  const M=((+mass||0)/(+molar||1))/(+vol||1); const absorb=(+eps||0)*(+conc||0)*(+path||0); const nernst=(+E0||0)-(0.0591/(+n||1))*Math.log10(+q||1); const hardness=((+vedta||0)*(+medta||0)*100000)/(+vsample||1); const bo=0.5*((+bond||0)-(+anti||0));
  return <div className="space-y-4"><SectionLabel>Chemistry Lab — Interactive Calculators</SectionLabel><div className="flex flex-wrap gap-2">{["molarity","beer","nernst","hardness","bond"].map(id=><ToolButton key={id} active={tool===id} onClick={()=>setTool(id)} trace={trace}>{{molarity: "MOLARITY MIXER", beer: "ABSORBANCE LAB", nernst: "CELL VOLTAGE", hardness: "WATER LAB", bond: "BOND BUILDER"}[id]}</ToolButton>)}</div>
    {tool==="molarity"&&<div className="eh-card p-4 grid md:grid-cols-3 gap-3"><NumberField label="Mass (g)" value={mass} onChange={setMass}/><NumberField label="Molar mass" value={molar} onChange={setMolar}/><NumberField label="Volume (L)" value={vol} onChange={setVol}/><div className="md:col-span-3"><MiniResult label="Molarity" value={`${M.toFixed(5)} mol/L`} trace={trace}/></div></div>}
    {tool==="beer"&&<div className="eh-card p-4 grid md:grid-cols-3 gap-3"><NumberField label="ε" value={eps} onChange={setEps}/><NumberField label="Concentration" value={conc} onChange={setConc}/><NumberField label="Path length" value={path} onChange={setPath}/><div className="md:col-span-3"><MiniResult label="Absorbance A = εcl" value={absorb.toFixed(5)} trace={trace}/></div></div>}
    {tool==="nernst"&&<div className="eh-card p-4 grid md:grid-cols-3 gap-3"><NumberField label="E°cell (V)" value={E0} onChange={setE0}/><NumberField label="n" value={n} onChange={setN}/><NumberField label="Q" value={q} onChange={setQ}/><div className="md:col-span-3"><MiniResult label="Ecell at 298 K" value={`${nernst.toFixed(5)} V`} trace={trace}/></div></div>}
    {tool==="hardness"&&<div className="eh-card p-4 grid md:grid-cols-3 gap-3"><NumberField label="V EDTA (mL)" value={vedta} onChange={setVedta}/><NumberField label="M EDTA" value={medta} onChange={setMedta}/><NumberField label="Sample (mL)" value={vsample} onChange={setVsample}/><div className="md:col-span-3"><MiniResult label="Hardness" value={`${hardness.toFixed(2)} ppm CaCO₃`} trace={trace}/></div></div>}
    {tool==="bond"&&<div className="eh-card p-4 grid md:grid-cols-2 gap-3"><NumberField label="Bonding electrons Nᵦ" value={bond} onChange={setBond}/><NumberField label="Antibonding electrons Nₐ" value={anti} onChange={setAnti}/><div className="md:col-span-2"><MiniResult label="Bond order" value={bo.toFixed(2)} trace={trace}/></div></div>}
  </div>;
}

function BiologyAdvancedTools({ trace }) {
  const [tool,setTool]=useState("enzyme"); const [S,setS]=useState("5"),[Vmax,setVmax]=useState("100"),[Km,setKm]=useState("5"); const [dna,setDna]=useState("ATGCGA"); const [seq,setSeq]=useState("ATGCTA"); const [n0,setN0]=useState(50),[r,setR]=useState(0.3),[K,setK]=useState(1000); const t=TRACE[trace];
  const v=(+Vmax||0)*(+S||0)/((+Km||1)+(+S||0)); const mrna=dna.toUpperCase().replace(/T/g,"U"); const len=Math.min(dna.length,seq.length); const identity=len?Array.from({length:len},(_,i)=>dna[i]===seq[i]).filter(Boolean).length/len*100:0;
  const pop=K/(1+((K-n0)/Math.max(1,n0))*Math.exp(-r*10));
  return <div className="space-y-4"><SectionLabel>Biology Lab — Simulations</SectionLabel><div className="flex flex-wrap gap-2">{["enzyme","dna","alignment","population","biosensor"].map(id=><ToolButton key={id} active={tool===id} onClick={()=>setTool(id)} trace={trace}>{{enzyme: "ENZYME RACE", dna: "DNA → RNA", alignment: "SEQUENCE MATCH", population: "POPULATION", biosensor: "BIOSENSOR"}[id]}</ToolButton>)}</div>
    {tool==="enzyme"&&<div className="eh-card p-4 grid md:grid-cols-3 gap-3"><NumberField label="[S]" value={S} onChange={setS}/><NumberField label="Vmax" value={Vmax} onChange={setVmax}/><NumberField label="Km" value={Km} onChange={setKm}/><div className="md:col-span-3"><MiniResult label="Initial velocity v₀" value={v.toFixed(3)} trace={trace}/></div></div>}
    {tool==="dna"&&<div className="eh-card p-4"><label className="block"><span className="eh-mono text-[10px] text-[var(--muted)]">DNA TEMPLATE</span><input value={dna} onChange={e=>setDna(e.target.value.toUpperCase().replace(/[^ATGC]/g,""))} className="eh-mono mt-1 w-full border border-[var(--line)] rounded px-3 py-2"/></label><div className="mt-3 p-3 bg-[var(--paper-2)] rounded eh-mono text-sm">mRNA: 5′-{mrna}-3′</div></div>}
    {tool==="alignment"&&<div className="eh-card p-4"><div className="grid md:grid-cols-2 gap-3"><label><span className="eh-mono text-[10px]">SEQUENCE A</span><input value={dna} onChange={e=>setDna(e.target.value.toUpperCase())} className="w-full border border-[var(--line)] rounded px-2 py-2 mt-1 eh-mono"/></label><label><span className="eh-mono text-[10px]">SEQUENCE B</span><input value={seq} onChange={e=>setSeq(e.target.value.toUpperCase())} className="w-full border border-[var(--line)] rounded px-2 py-2 mt-1 eh-mono"/></label></div><div className="mt-3"><MiniResult label="Simple identity" value={`${identity.toFixed(1)}%`} trace={trace}/></div></div>}
    {tool==="population"&&<div className="eh-card p-4 grid md:grid-cols-3 gap-3"><Slider label="Initial N₀" value={n0} min={10} max={300} step={5} onChange={setN0} unit=""/><Slider label="Growth r" value={r} min={0.05} max={1} step={0.05} onChange={setR} unit=""/><Slider label="Capacity K" value={K} min={200} max={3000} step={50} onChange={setK} unit=""/><div className="md:col-span-3"><MiniResult label="Population at t = 10" value={Math.round(pop)} trace={trace}/></div></div>}
    {tool==="biosensor"&&<div className="eh-card p-4"><div className="grid md:grid-cols-3 gap-3"><MiniResult label="1" value="Biorecognition" trace={trace}/><MiniResult label="2" value="Transducer" trace={trace}/><MiniResult label="3" value="Signal processor" trace={trace}/></div><p className="text-sm text-[var(--muted)] mt-3">Use this as an interactive concept map for enzyme/antibody-based biosensors.</p></div>}
  </div>;
}



/* ============================================================
   BROWSER PYTHON MINI COMPILER
   Runs Python directly in the browser using Pyodide.
   No server-side execution is required.
   ============================================================ */
function PythonMiniCompiler({ trace, title = "Python Mini Compiler" }) {
  const t = TRACE[trace];
  const defaultCode = `# Try changing the code and press Run Code\nname = "EngiHub"\nfor i in range(1, 6):\n    print(f"{i}. Hello {name}!")\n\n# Try your own Python below\nprint("2 ** 10 =", 2 ** 10)`;
  const [code, setCode] = useState(defaultCode);
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState("Ready — Python runs in your browser");
  const [running, setRunning] = useState(false);
  const pyodideRef = useRef(null);
  const scriptPromiseRef = useRef(null);

  const loadPyodide = async () => {
    if (pyodideRef.current) return pyodideRef.current;
    if (!scriptPromiseRef.current) {
      scriptPromiseRef.current = new Promise((resolve, reject) => {
        if (window.loadPyodide) return resolve();
        const existing = document.querySelector('script[data-pyodide="true"]');
        if (existing) {
          existing.addEventListener("load", () => resolve());
          existing.addEventListener("error", reject);
          return;
        }
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/pyodide/v0.26.2/full/pyodide.js";
        script.async = true;
        script.dataset.pyodide = "true";
        script.onload = () => resolve();
        script.onerror = () => reject(new Error("Could not load the Python engine."));
        document.head.appendChild(script);
      });
    }
    await scriptPromiseRef.current;
    pyodideRef.current = await window.loadPyodide({
      indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.2/full/"
    });
    return pyodideRef.current;
  };

  const runCode = async () => {
    setRunning(true);
    setOutput("");
    setStatus("Starting Python…");
    try {
      const pyodide = await loadPyodide();
      setStatus("Running your code…");
      let captured = "";
      const cleanConsoleChunk = (value) => String(value ?? "").replace(/\\n/g, "\n");
      pyodide.setStdout({ batched: (msg) => {
        const chunk = cleanConsoleChunk(msg);
        captured += chunk + (chunk.endsWith("\n") ? "" : "\n");
      }});
      pyodide.setStderr({ batched: (msg) => {
        const chunk = cleanConsoleChunk(msg);
        captured += chunk + (chunk.endsWith("\n") ? "" : "\n");
      }});

      if (/import\s+(numpy|pandas)|from\s+(numpy|pandas)/.test(code)) {
        setStatus("Loading scientific Python package…");
        const packages = [];
        if (/import\s+numpy|from\s+numpy/.test(code)) packages.push("numpy");
        if (/import\s+pandas|from\s+pandas/.test(code)) packages.push("pandas");
        if (packages.length) await pyodide.loadPackage(packages);
      }

      await pyodide.runPythonAsync(code);
      setOutput(captured || "Program finished successfully — no output was printed.");
      setStatus("✓ Finished successfully");
    } catch (err) {
      setOutput(String(err?.message || err).replace(/\\n/g, "\n"));
      setStatus("✕ Program stopped — check the error output");
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="eh-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <div className="eh-display font-semibold text-lg">{title}</div>
          <p className="text-xs text-[var(--muted)] mt-1">Write real Python, run it, and see the output instantly.</p>
        </div>
        <span className="eh-mono text-[10px] px-2 py-1 rounded" style={{ background: t.bg, color: t.fg }}>
          PYTHON 3 • IN BROWSER
        </span>
      </div>

      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
        className="eh-mono w-full min-h-[280px] resize-y rounded border border-[var(--line)] bg-[var(--ink)] text-[#D9FBE8] p-4 text-sm leading-6 focus:outline-none"
        aria-label="Python code editor"
      />

      <div className="flex flex-wrap items-center gap-2 mt-3">
        <button
          onClick={runCode}
          disabled={running}
          className="eh-mono text-xs px-4 py-2 rounded text-white disabled:opacity-60"
          style={{ background: t.ring }}
        >
          {running ? "RUNNING…" : "▶ RUN CODE"}
        </button>
        <button
          onClick={() => setOutput("")}
          className="eh-mono text-xs px-4 py-2 rounded border border-[var(--line)]"
        >
          CLEAR OUTPUT
        </button>
        <button
          onClick={() => { setCode(defaultCode); setOutput(""); setStatus("Example restored"); }}
          className="eh-mono text-xs px-4 py-2 rounded border border-[var(--line)]"
        >
          RESET EXAMPLE
        </button>
        <span className="eh-mono text-[10px] text-[var(--muted)] ml-auto">{status}</span>
      </div>

      <div className="mt-4">
        <div className="eh-mono text-[10px] uppercase text-[var(--muted)] mb-1">Console Output</div>
        <pre className="eh-mono min-h-[100px] max-h-[280px] overflow-auto whitespace-pre-wrap rounded bg-[var(--ink)] text-[#8FE3B0] p-4 text-sm">{output || ">>> Press RUN CODE to execute"}</pre>
      </div>

      <div className="mt-3 p-3 rounded text-xs" style={{ background: t.bg, color: t.fg }}>
        <strong>Try this:</strong> change the loop, create a function, solve a DSA problem, or import NumPy/Pandas and experiment.
      </div>
    </div>
  );
}

function PythonAdvancedTools({ trace }) {
  const [tool,setTool]=useState("expr"); const [expr,setExpr]=useState("2 ** 5 + 10 // 3"); const [items,setItems]=useState("1,2,3,4,5"); const [limit,setLimit]=useState(5); const [value,setValue]=useState(3); const t=TRACE[trace];
  let result=""; try { result=String(eval(expr.replace(/[^0-9+\-*/().%\s]/g,""))); } catch { result="Invalid expression"; }
  const arr=items.split(",").map(x=>Number(x.trim())).filter(Number.isFinite); const squares=arr.map(x=>x*x); const loop=Array.from({length:Math.min(20,Math.max(0,limit))},(_,i)=>i);
  return <div className="space-y-4"><SectionLabel>Python Lab — Interactive Programming Playground</SectionLabel><div className="flex flex-wrap gap-2">{["compiler","expr","list","loop","scope","numpy"].map(id=><ToolButton key={id} active={tool===id} onClick={()=>setTool(id)} trace={trace}>{{compiler:"MINI COMPILER",expr:"EXPRESSION",list:"LIST LAB",loop:"LOOP LAB",scope:"LEGB",numpy:"NUMPY"}[id]}</ToolButton>)}</div>
    {tool==="compiler"&&<PythonMiniCompiler trace={trace} />}
    {tool==="expr"&&<div className="eh-card p-4"><label className="block"><span className="eh-mono text-[10px] text-[var(--muted)]">SAFE ARITHMETIC EXPRESSION</span><input value={expr} onChange={e=>setExpr(e.target.value)} className="eh-mono mt-1 w-full border border-[var(--line)] rounded px-3 py-2"/></label><div className="mt-3 p-3 rounded bg-[var(--ink)] text-[#8FE3B0] eh-mono">&gt;&gt;&gt; {result}</div></div>}
    {tool==="list"&&<div className="eh-card p-4"><label className="block"><span className="eh-mono text-[10px]">LIST VALUES</span><input value={items} onChange={e=>setItems(e.target.value)} className="eh-mono mt-1 w-full border border-[var(--line)] rounded px-3 py-2"/></label><div className="grid md:grid-cols-2 gap-3 mt-3"><MiniResult label="Original list" value={`[${arr.join(", ")}]`} trace={trace}/><MiniResult label="List comprehension x²" value={`[${squares.join(", ")}]`} trace={trace}/></div></div>}
    {tool==="loop"&&<div className="eh-card p-4"><Slider label="range(n)" value={limit} min={1} max={20} step={1} onChange={setLimit} unit=""/><div className="flex flex-wrap gap-2 mt-3">{loop.map(i=><span key={i} className="eh-mono px-2 py-1 rounded text-white" style={{background:t.ring}}>{i}</span>)}</div><p className="text-xs text-[var(--muted)] mt-3">Each box represents one loop iteration.</p></div>}
    {tool==="scope"&&<div className="eh-card p-4"><div className="grid md:grid-cols-4 gap-2">{["Local","Enclosing","Global","Built-in"].map((x,i)=><MiniResult key={x} label={`${i+1}`} value={x} trace={trace}/>)}</div><p className="text-sm text-[var(--muted)] mt-3">LEGB lookup order: Local → Enclosing → Global → Built-in.</p></div>}
    {tool==="numpy"&&<div className="eh-card p-4"><NumberField label="Scalar multiplier" value={value} onChange={v=>setValue(+v||0)}/><div className="mt-3"><MiniResult label="Vectorized result" value={`[${arr.map(x=>x*value).join(", ")}]`} trace={trace}/></div></div>}
  </div>;
}

function StatsAdvancedTools({ trace }) {
  const [tool,setTool]=useState("descriptive"); const [raw,setRaw]=useState("12,15,14,10,18,22,19,15,16,20"); const [success,setSuccess]=useState("0.01"); const [prior,setPrior]=useState("0.005"); const [sens,setSens]=useState("0.99"); const [falsePos,setFalsePos]=useState("0.01"); const [mean,setMean]=useState("105"); const [mu,setMu]=useState("100"); const [sigma,setSigma]=useState("15"); const [sample,setSample]=useState("36");
  const nums=raw.split(/[ ,]+/).map(Number).filter(Number.isFinite).sort((a,b)=>a-b); const meanV=nums.length?nums.reduce((a,b)=>a+b,0)/nums.length:0; const med=nums.length?nums.length%2?nums[(nums.length-1)/2]:(nums[nums.length/2-1]+nums[nums.length/2])/2:0; const variance=nums.length>1?nums.reduce((s,x)=>s+(x-meanV)**2,0)/(nums.length-1):0; const sd=Math.sqrt(variance); const pp=(+sens*+prior)/((+sens*+prior)+(+falsePos*(1-+prior))); const z=((+mean||0)-(+mu||0))/(+sigma/Math.sqrt(+sample||1));
  return <div className="space-y-4"><SectionLabel>Statistics Lab — Data Analysis & Testing</SectionLabel><div className="flex flex-wrap gap-2">{["descriptive","bayes","ztest","distribution","regression"].map(id=><ToolButton key={id} active={tool===id} onClick={()=>setTool(id)} trace={trace}>{{descriptive: "DATA EXPLORER", bayes: "BAYES CHALLENGE", ztest: "Z-TEST LAB", distribution: "DISTRIBUTION", regression: "REGRESSION"}[id]}</ToolButton>)}</div>
    {tool==="descriptive"&&<div className="eh-card p-4"><textarea value={raw} onChange={e=>setRaw(e.target.value)} className="eh-mono w-full border border-[var(--line)] rounded p-3 text-sm"/><div className="grid md:grid-cols-4 gap-2 mt-3"><MiniResult label="Mean" value={meanV.toFixed(3)} trace={trace}/><MiniResult label="Median" value={med.toFixed(3)} trace={trace}/><MiniResult label="Variance" value={variance.toFixed(3)} trace={trace}/><MiniResult label="Std dev" value={sd.toFixed(3)} trace={trace}/></div></div>}
    {tool==="bayes"&&<div className="eh-card p-4 grid md:grid-cols-2 gap-3"><NumberField label="P(A) prior" value={prior} onChange={setPrior}/><NumberField label="P(B|A)" value={sens} onChange={setSens}/><NumberField label="P(B|not A)" value={falsePos} onChange={setFalsePos}/><div className="md:col-span-2"><MiniResult label="Posterior P(A|B)" value={`${(pp*100).toFixed(2)}%`} trace={trace}/></div></div>}
    {tool==="ztest"&&<div className="eh-card p-4 grid md:grid-cols-4 gap-3"><NumberField label="x̄" value={mean} onChange={setMean}/><NumberField label="μ₀" value={mu} onChange={setMu}/><NumberField label="σ" value={sigma} onChange={setSigma}/><NumberField label="n" value={sample} onChange={setSample}/><div className="md:col-span-4"><MiniResult label="Z statistic" value={z.toFixed(4)} trace={trace}/></div></div>}
    {tool==="distribution"&&<div className="eh-card p-4"><div className="grid grid-cols-10 gap-1 items-end h-40">{Array.from({length:30},(_,i)=>{const x=(i-15)/5;const y=Math.exp(-0.5*x*x);return <div key={i} title={`z=${x.toFixed(1)}`} className="rounded-t" style={{height:`${y*100}%`,background:TRACE[trace].ring}}/>})}</div><p className="text-xs text-[var(--muted)] mt-2">Normal-distribution shape. Use the controls in the other tools for numerical tests.</p></div>}
    {tool==="regression"&&<div className="eh-card p-4"><p className="text-sm">Regression playground</p><p className="text-sm text-[var(--muted)] mt-2">Enter paired data in the descriptive box and use the Pearson/least-squares concepts from Unit 5 to analyse correlation and fit.</p></div>}
  </div>;
}

function DSAAdvancedTools({ trace }) {
  const [tool,setTool]=useState("stack"); const [stack,setStack]=useState([10,20,30]); const [queue,setQueue]=useState([10,20]); const [arr,setArr]=useState([7,2,9,1,5]); const t=TRACE[trace];
  const sorted=[...arr].sort((a,b)=>a-b); const n=Math.max(1,arr.length); const bars=arr.map(x=>Math.max(10,Math.min(100,x*8)));
  return <div className="space-y-4"><SectionLabel>DSA Lab — Data Structure & Algorithm Visualizer</SectionLabel><div className="flex flex-wrap gap-2">{["stack","queue","array","sort","complexity","code"].map(id=><ToolButton key={id} active={tool===id} onClick={()=>setTool(id)} trace={trace}>{{stack: "STACK GAME", queue: "QUEUE GAME", array: "ARRAY PLAYGROUND", sort: "SORT RACE", complexity: "BIG-O RACE", code: "CODE RUNNER"}[id]}</ToolButton>)}</div>
    {tool==="code"&&<PythonMiniCompiler trace={trace} title="DSA Code Runner" />}
    {tool==="stack"&&<div className="eh-card p-4"><div className="flex items-end gap-2 h-32 mb-3">{stack.map((v,i)=><div key={i} className="eh-mono text-xs text-white rounded px-3 py-2" style={{background:t.ring}}>{v}</div>)}</div><div className="flex gap-2"><button onClick={()=>setStack(s=>[...s,Math.floor(Math.random()*90+10)])} className="eh-mono text-xs px-3 py-2 rounded text-white bg-[var(--ink)]">Push</button><button onClick={()=>setStack(s=>s.slice(0,-1))} className="eh-mono text-xs px-3 py-2 rounded border border-[var(--line)]">Pop</button><button onClick={()=>setStack([])} className="eh-mono text-xs px-3 py-2 rounded border border-[var(--line)]">Clear</button></div></div>}
    {tool==="queue"&&<div className="eh-card p-4"><div className="flex flex-wrap gap-2 mb-3">{queue.map((v,i)=><div key={i} className="eh-mono px-3 py-2 rounded border" style={{borderColor:t.ring}}>{v}</div>)}</div><div className="flex gap-2"><button onClick={()=>setQueue(q=>[...q,Math.floor(Math.random()*90+10)])} className="eh-mono text-xs px-3 py-2 rounded text-white bg-[var(--ink)]">Enqueue</button><button onClick={()=>setQueue(q=>q.slice(1))} className="eh-mono text-xs px-3 py-2 rounded border border-[var(--line)]">Dequeue</button></div></div>}
    {tool==="array"&&<div className="eh-card p-4"><input value={arr.join(",")} onChange={e=>setArr(e.target.value.split(",").map(Number).filter(Number.isFinite))} className="eh-mono w-full border border-[var(--line)] rounded px-3 py-2"/><div className="flex flex-wrap gap-2 mt-3">{arr.map((v,i)=><div key={i} className="eh-mono p-3 rounded border" style={{borderColor:t.ring}}>[{i}] {v}</div>)}</div></div>}
    {tool==="sort"&&<div className="eh-card p-4"><div className="flex items-end gap-2 h-40">{bars.map((h,i)=><div key={i} className="flex-1 rounded-t text-center text-[9px] text-white p-1" style={{height:`${h}%`,background:t.ring}}>{arr[i]}</div>)}</div><div className="mt-3 p-3 bg-[var(--paper-2)] rounded eh-mono text-xs">Merge-sort style result: [{sorted.join(", ")}]</div></div>}
    {tool==="complexity"&&<div className="eh-card p-4"><div className="grid grid-cols-5 gap-2">{["O(1)","O(log n)","O(n)","O(n log n)","O(n²)"].map((x,i)=><MiniResult key={x} label={`Class ${i+1}`} value={x} trace={trace}/>)}</div><p className="text-sm text-[var(--muted)] mt-3">Compare algorithm growth classes before choosing an implementation.</p></div>}
  </div>;
}

function AdvancedInteractiveWidget({ subject, trace }) {
  const tools = {
    matrix: MathAdvancedTools,
    physics: PhysicsAdvancedTools,
    chemistry: ChemistryAdvancedTools,
    biology: BiologyAdvancedTools,
    python: PythonAdvancedTools,
    stats: StatsAdvancedTools,
    dsa: DSAAdvancedTools,
  };
  const Lab = tools[subject.id];
  const t = TRACE[trace];

  return (
    <div className="space-y-5">
      <div
        className="eh-card p-5"
        style={{
          borderLeft: `5px solid ${t.ring}`,
          background: `linear-gradient(135deg, ${t.bg} 0%, var(--white) 65%)`,
        }}
      >
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="eh-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: t.fg }}>
              INTERACTIVE LEARNING LAB
            </div>
            <h2 className="eh-display text-3xl font-bold mt-1 text-[var(--ink)]">{subject.name}</h2>
            <p className="text-base font-medium text-[var(--graphite)] mt-2 max-w-2xl leading-7">
              Change the values, press the buttons, experiment, and see the result update instantly.
              There is no separate formula page here — the calculations happen while you interact.
            </p>
          </div>
          <div className="eh-mono text-sm font-bold px-3 py-2 rounded-full" style={{ background: t.bg, color: t.fg }}>
            {subject.units.reduce((n, u) => n + u.topics.length, 0)} topics
          </div>
        </div>
      </div>

      {Lab ? <Lab trace={trace} subject={subject} /> : null}
    </div>
  );
}


const WIDGETS = {
  matrix: AdvancedInteractiveWidget,
  physics: AdvancedInteractiveWidget,
  chemistry: AdvancedInteractiveWidget,
  biology: AdvancedInteractiveWidget,
  python: AdvancedInteractiveWidget,
  stats: AdvancedInteractiveWidget,
  dsa: AdvancedInteractiveWidget,
};

/* ============================================================
   TABS & HUB VIEWS
   ============================================================ */
function RoadmapTab({ subject, progress, toggleUnit }) {
  const t = TRACE[subject.trace];
  const totalHours = subject.units.reduce((a, u) => a + u.hours, 0);
  const done = subject.units.filter((_, i) => progress[`${subject.id}-${i}`]).length;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4 mb-6">
        <StatTile label="Units" value={subject.units.length} />
        <StatTile label="Est. Total Time" value={`${totalHours} hrs`} />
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
                <button onClick={() => toggleUnit(key)} className="absolute -left-6 top-5 bg-[var(--paper)] rounded-full eh-focus">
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

/* HIGH-READABILITY STRUCTURED NOTE CARD WITH HIGHLIGHTED FORMULAS */
function NoteCard({ subject, note, t, bookmarks, toggleBookmark }) {
  const [view, setView] = useState("theory");
  const key = `${subject.id}::${note.h}`;
  const saved = !!bookmarks[key];

  return (
    <div className="eh-card eh-reg-mark p-5 relative flex flex-col mb-4" style={{ color: t.ring }}>
      {toggleBookmark && (
        <button onClick={() => toggleBookmark(key)} className="absolute top-4 right-4 eh-focus">
          {saved ? <BookmarkCheck size={18} color={t.ring} /> : <Bookmark size={18} color="var(--line)" />}
        </button>
      )}
      <h4 className="eh-display font-bold text-base mb-3 pr-6" style={{ color: "var(--graphite)" }}>{note.h}</h4>

      <div className="flex flex-wrap gap-2 mb-4">
        {[
          { id: "theory", label: "Theory & Concepts", icon: BookOpen },
          { id: "formulas", label: "Formula Sheet", icon: Zap },
          { id: "numericals", label: "Solved Numericals", icon: Crosshair },
          { id: "examqs", label: "Exam Questions & Solutions", icon: ListChecks },
        ].map((v) => {
          const Icon = v.icon;
          const active = view === v.id;
          return (
            <button
              key={v.id}
              onClick={() => setView(v.id)}
              className="eh-mono text-[10px] px-2.5 py-1 rounded border eh-focus flex items-center gap-1 transition-colors"
              style={active ? { background: t.ring, borderColor: t.ring, color: "#fff" } : { borderColor: "var(--line)", color: "var(--muted)" }}
            >
              <Icon size={12} /> {v.label}
            </button>
          );
        })}
      </div>

      {view === "theory" && (
        <div className="space-y-3">
          <p className="text-sm leading-relaxed" style={{ color: "var(--graphite)" }}>{note.body}</p>
        </div>
      )}

      {view === "formulas" && (
        note.formulas ? (
          <div className="space-y-2.5">
            {note.formulas.map((f, i) => (
              <div key={i} className="p-3 rounded border border-[var(--line)] bg-[var(--paper-2)]">
                <div className="eh-mono text-xs font-bold mb-1" style={{ color: t.fg }}>{f.name}</div>
                <div className="eh-mono text-xs p-2.5 rounded border border-[var(--line)] font-bold whitespace-pre-wrap" style={{ background: "var(--formula-bg)", color: "var(--formula-text)" }}>{f.formula}</div>
              </div>
            ))}
          </div>
        ) : <p className="text-xs italic text-[var(--muted)]">Formula sheet available in Theory section.</p>
      )}

      {view === "numericals" && (
        note.numericals ? (
          <div className="space-y-3">
            {note.numericals.map((n, i) => (
              <div key={i} className="eh-dash rounded p-3 bg-[var(--paper)]">
                <p className="eh-mono text-xs mb-1.5 font-bold" style={{ color: t.ring }}>Problem {i + 1}: {n.problem}</p>
                <div className="text-xs leading-relaxed whitespace-pre-wrap font-sans p-2.5 rounded border border-[var(--line)]" style={{ background: "var(--white)", color: "var(--graphite)" }}>{n.solution}</div>
              </div>
            ))}
          </div>
        ) : <p className="text-xs italic text-[var(--muted)]">No worked numericals for this topic yet.</p>
      )}

      {view === "examqs" && (
        note.examQuestions ? (
          <ul className="space-y-2">
            {note.examQuestions.map((q, i) => (
              <li key={i} className="text-xs flex items-start gap-2 p-2.5 rounded border border-[var(--line)]" style={{ background: "var(--paper)", color: "var(--graphite)" }}>
                <span className="eh-mono shrink-0 font-bold" style={{ color: t.ring }}>Q{i + 1}.</span>
                <span className="whitespace-pre-wrap">{q}</span>
              </li>
            ))}
          </ul>
        ) : <p className="text-xs italic text-[var(--muted)]">No exam questions added yet.</p>
      )}
    </div>
  );
}

/* APPLIED PHYSICS DERIVATIONS SECTION */
function DerivationsTab({ subject }) {
  const t = TRACE[subject.trace];
  const derivations = subject.derivations || [];

  return (
    <div className="space-y-4">
      <SectionLabel>Step-by-Step Mathematical Derivations</SectionLabel>
      {derivations.map((d, i) => (
        <div key={i} className="eh-card p-5 border-l-4" style={{ borderColor: t.ring }}>
          <h4 className="eh-display font-bold text-base mb-3" style={{ color: "var(--graphite)" }}>{d.title}</h4>
          <div className="space-y-2">
            {d.steps.map((step, idx) => (
              <div key={idx} className="p-3 rounded border border-[var(--line)] bg-[var(--paper-2)]">
                <div className="eh-mono text-[11px] font-bold uppercase mb-1" style={{ color: t.fg }}>Step {idx + 1}</div>
                <div className="eh-mono text-xs whitespace-pre-wrap leading-relaxed p-2.5 rounded border border-[var(--line)]" style={{ background: "var(--formula-bg)", color: "var(--formula-text)" }}>
                  {step}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function NotesTab({ subject, bookmarks = {}, toggleBookmark }) {
  const t = TRACE[subject.trace];
  return (
    <div>
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <SectionLabel>Structured Syllabus Notes & Formula Bank</SectionLabel>
        <button className="eh-mono text-xs px-3 py-1.5 rounded border border-[var(--line)] text-[var(--muted)] flex items-center gap-1.5 eh-focus" onClick={() => window.print()}>
          <FileText size={13} /> Print / Save as PDF
        </button>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {subject.notes.map((note, i) => (
          <NoteCard key={i} subject={subject} note={note} t={t} bookmarks={bookmarks} toggleBookmark={toggleBookmark} />
        ))}
      </div>
    </div>
  );
}

function VideoVaultTab({ subject }) {
  const t = TRACE[subject.trace];
  return (
    <div className="eh-card eh-dash p-8 text-center">
      <Video size={28} className="mx-auto mb-3" color={t.ring} />
      <h4 className="eh-display font-semibold mb-1">Video Vault for {subject.name}</h4>
      <p className="text-sm text-[var(--muted)]">Curated video lectures and worked numerical solutions.</p>
    </div>
  );
}

function QuizTab({ subject, onFinishQuiz }) {
  const t = TRACE[subject.trace];
  const [stage, setStage] = useState("start");
  const [questions, setQuestions] = useState([]);
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (stage !== "running") return;
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [stage]);

  const startQuiz = () => {
    const randomized = getRandomQuizQuestions(subject.id, 5);
    setQuestions(randomized);
    setStage("running");
    setQIdx(0);
    setSelected(null);
    setRevealed(false);
    setAnswers([]);
    setSeconds(0);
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
      if (onFinishQuiz) onFinishQuiz(subject.id, score, questions.length);
    } else {
      setQIdx((i) => i + 1);
      setSelected(null);
      setRevealed(false);
    }
  };

  const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  if (stage === "start") {
    return (
      <div className="eh-card eh-dash p-8 text-center max-w-md mx-auto">
        <HelpCircle size={26} className="mx-auto mb-3" color={t.ring} />
        <h4 className="eh-display font-semibold text-lg mb-1">{subject.name} Quiz</h4>
        <p className="text-sm text-[var(--muted)] mb-5">5 Randomized Questions · Instant Feedback.</p>
        <button onClick={startQuiz} className="eh-mono text-xs px-5 py-2.5 rounded text-white eh-focus inline-flex items-center gap-1.5" style={{ background: t.ring }}>
          <Play size={13} /> Start Quiz
        </button>
      </div>
    );
  }

  if (stage === "done") {
    const score = answers.filter(Boolean).length;
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="eh-card p-8 text-center max-w-md mx-auto">
        <Trophy size={26} className="mx-auto mb-3" color={t.ring} />
        <div className="eh-display text-3xl font-semibold">{score}/{questions.length}</div>
        <p className="text-sm text-[var(--muted)] mt-1 mb-5">{pct}% Correct · Finished in {fmtTime(seconds)}</p>
        <button onClick={startQuiz} className="eh-mono text-xs px-5 py-2.5 rounded border border-[var(--line)] eh-focus inline-flex items-center gap-1.5">
          <RotateCcw size={13} /> Retake Quiz (Fresh Shuffled Set)
        </button>
      </div>
    );
  }

  const currentQ = questions[qIdx];
  return (
    <div className="max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-3">
        <span className="eh-mono text-xs text-[var(--muted)]">Question {qIdx + 1} / {questions.length}</span>
        <span className="eh-mono text-xs flex items-center gap-1 text-[var(--muted)]"><Timer size={13} /> {fmtTime(seconds)}</span>
      </div>
      <div className="w-full h-1.5 rounded-full bg-[var(--paper-2)] mb-5 overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${((qIdx + 1) / questions.length) * 100}%`, background: t.ring }} />
      </div>
      <div className="eh-card p-5">
        <h4 className="font-medium mb-4">{currentQ.q}</h4>
        <div className="space-y-2">
          {currentQ.options.map((opt, i) => {
            const isCorrect = i === currentQ.answer;
            const isSelected = i === selected;
            let cls = "border-[var(--line)]";
            if (revealed && isCorrect) cls = "border-[var(--green)] bg-[#E4F6EC]";
            else if (revealed && isSelected && !isCorrect) cls = "border-[#D6678B] bg-[#FBE7ED]";
            return (
              <button key={i} onClick={() => pick(i)} className={`w-full text-left text-sm px-4 py-2.5 rounded border eh-focus flex items-center justify-between gap-2 ${cls}`}>
                {opt}
                {revealed && isCorrect && <CheckCircle2 size={15} color="#1F7A50" />}
                {revealed && isSelected && !isCorrect && <XCircle size={15} color="#9C3A56" />}
              </button>
            );
          })}
        </div>
        {revealed && (
          <div className="mt-4 p-3 rounded" style={{ background: t.bg }}>
            <p className="text-sm" style={{ color: t.fg }}>{currentQ.explain}</p>
          </div>
        )}
        <div className="flex justify-end mt-4">
          {revealed && (
            <button onClick={next} className="eh-mono text-xs px-4 py-2 rounded text-white eh-focus" style={{ background: t.ring }}>
              {qIdx + 1 >= questions.length ? "See Results" : "Next Question"}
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

  const tabs = [
    { id: "roadmap", label: "Roadmap", icon: ListChecks },
    { id: "notes", label: "Notes", icon: PenSquare },
    ...(subject.derivations ? [{ id: "derivations", label: "Derivations", icon: FileCode }] : []),
    { id: "widget", label: "Interactive Widget", icon: Zap },
    { id: "quiz", label: "Quiz", icon: HelpCircle },
    { id: "flashcards", label: "Flashcards", icon: Layers },
    { id: "questionbank", label: "Question Bank", icon: ListChecks },
    { id: "videos", label: "Video Vault", icon: Video },
  ];

  return (
    <div>
      <div className="eh-blueprint-bg rounded-b-lg px-6 sm:px-10 py-8 relative overflow-hidden">
        <button onClick={onBack} className="eh-mono text-xs text-white/60 hover:text-white/90 mb-4 eh-focus flex items-center gap-1">
          ← All Subjects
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

      <div className="sticky top-[53px] z-10 bg-[var(--paper)]/95 backdrop-blur border-b border-[var(--line)] px-6 sm:px-10">
        <div className="flex gap-1 overflow-x-auto eh-scrollbar">
          {tabs.map((tb) => {
            const TIcon = tb.icon;
            const activeTab = tab === tb.id;
            return (
              <button
                key={tb.id}
                onClick={() => setTab(tb.id)}
                className={`eh-tab flex items-center gap-1.5 px-3.5 py-3 border-b-2 whitespace-nowrap eh-focus ${activeTab ? "border-current" : "border-transparent text-[var(--muted)]"}`}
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
        {tab === "derivations" && <DerivationsTab subject={subject} />}
        {tab === "widget" && <Widget trace={subject.trace} subject={subject} />}
        {tab === "quiz" && <QuizTab subject={subject} onFinishQuiz={onFinishQuiz} />}
        {tab === "flashcards" && <FlashcardsTab subject={subject} />}
        {tab === "questionbank" && <QuestionBankTab subject={subject} />}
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
          <div className="eh-mono text-[11px] tracking-widest text-[var(--cyan)] uppercase mb-3">First-Year Engineering Portal</div>
          <h1 className="eh-display text-3xl sm:text-5xl font-semibold text-white leading-tight">EngiHub</h1>
          <p className="text-white/70 mt-3 text-base sm:text-lg max-w-lg">One drafting table for all seven first-year engineering subjects.</p>
          <div className="flex flex-wrap gap-3 mt-6">
            <span className="eh-mono text-xs px-3 py-1.5 rounded bg-white/10 text-white flex items-center gap-1.5"><Flame size={13} color="var(--amber)" /> {streak}-day streak</span>
            <span className="eh-mono text-xs px-3 py-1.5 rounded bg-white/10 text-white flex items-center gap-1.5"><Trophy size={13} color="var(--amber)" /> {quizzesTaken} quiz{quizzesTaken === 1 ? "" : "zes"} completed</span>
            <span className="eh-mono text-xs px-3 py-1.5 rounded bg-white/10 text-white flex items-center gap-1.5"><Sparkles size={13} color="var(--amber)" /> Ask EngiVoice Chatbot</span>
          </div>
        </div>
      </div>

      <div className="px-6 sm:px-10 py-8">
        <SectionLabel>Subject Hubs</SectionLabel>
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

/* ============================================================
   ENGIVOICE CHATBOT — DIRECT ANSWERING & BUG FIX
   ============================================================ */
function buildSyllabusKnowledge() {
  const bank = [];
  const clean = (v) => String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

  SUBJECTS.forEach((s) => {
    const subjectTerms = [s.id, s.name, ...(s.aliases || [])].map(clean).filter(Boolean);

    // Notes are the primary answer source. Each note is kept as a separate
    // topic so EngiVoice answers only the topic that matched the question.
    (s.notes || []).forEach((n) => {
      const aliases = (n.aliases || []).map(clean).filter(Boolean);
      const heading = clean(n.h);
      bank.push({
        subjectId: s.id,
        subjectName: s.name,
        h: n.h,
        body: n.body,
        aliases: [...new Set([heading, ...aliases])],
        subjectTerms
      });
    });

    // Add unit/topic names as lightweight routing entries. These do not dump
    // the whole unit into the answer; they only help locate the correct note.
    (s.units || []).forEach((u) => {
      const unitName = clean(u.title || u.name || u.h || "");
      (u.topics || []).forEach((topic) => {
        const topicName = clean(typeof topic === "string" ? topic : (topic.title || topic.name || ""));
        if (!topicName) return;
        bank.push({
          subjectId: s.id,
          subjectName: s.name,
          h: typeof topic === "string" ? topic : (topic.title || topic.name),
          body: "",
          aliases: [topicName, unitName].filter(Boolean),
          subjectTerms
        });
      });
    });
  });
  return bank;
}
const SYLLABUS_KNOWLEDGE = buildSyllabusKnowledge();

function normalizeVoiceText(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9+\-*/().%\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenizeVoiceText(text) {
  return normalizeVoiceText(text)
    .split(" ")
    .filter((w) => w.length > 2 && !["the","what","how","why","can","you","explain","tell","about","give","show","please","from","this","that","with","for","and","does","mean","define","is","are"].includes(w));
}

function findKnowledge(text, preferredSubjectId = null) {
  const normalized = normalizeVoiceText(text);
  const tokens = tokenizeVoiceText(text);
  let best = null;
  let bestScore = 0;

  for (const entry of SYLLABUS_KNOWLEDGE) {
    let score = 0;
    const aliases = entry.aliases || [];

    for (const alias of aliases) {
      if (!alias) continue;
      if (normalized.includes(alias)) {
        // Exact multi-word topic matches should dominate loose token matches.
        score += alias.split(" ").length * 12 + Math.min(alias.length, 24);
      } else {
        const aliasTokens = alias.split(" ").filter((x) => x.length > 2);
        const hits = aliasTokens.filter((x) => tokens.includes(x)).length;
        score += hits * 7;
      }
    }

    if (preferredSubjectId && entry.subjectId === preferredSubjectId) score += 8;

    // Do not allow a unit/topic routing entry to beat a real note when a note
    // matches equally well.
    if (entry.body) score += 2;

    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  return bestScore >= 9 ? best : null;
}

function findSubject(text) {
  const normalized = normalizeVoiceText(text);
  return SUBJECTS.find((s) => {
    if (normalized.includes(normalizeVoiceText(s.id)) || normalized.includes(normalizeVoiceText(s.name))) return true;
    return normalizeVoiceText(s.name).split(" ").some((w) => w.length > 3 && normalized.includes(w));
  });
}

function getTopicAnswer(entry, question) {
  if (!entry) return null;
  if (entry.body) {
    return `${entry.h}: ${entry.body}`;
  }
  return `I found the topic “${entry.h}”, but your syllabus data does not contain a note for it yet. I can navigate you to that topic instead.`;
}

const VOICE_BACKEND_URL =
  `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/ask-voice`;

async function askVoiceBackend(question, topicEntry = null) {
  try {
    const topicContext = topicEntry
      ? `\nSTRICT TOPIC CONTEXT:\nSubject: ${topicEntry.subjectName}\nTopic: ${topicEntry.h}\nSyllabus note: ${topicEntry.body || "No note available."}`
      : "";

    const prompt = `You are EngiVoice, a first-year engineering study assistant. Answer ONLY the student's specific question. Do NOT summarize the whole subject, unit, chapter, or syllabus. If a topic is supplied below, stay strictly within that topic. Be concise, student-friendly, and answer the exact doubt first. Use bullets or a tiny example only when useful. Do not introduce unrelated topics.${topicContext}\n\nSTUDENT QUESTION: ${question}`;

    const res = await fetch(VOICE_BACKEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: prompt, topic: topicEntry?.h || null, subject: topicEntry?.subjectName || null }),
    });
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    return { speak: data.answer || "I could not generate a focused answer." };
  } catch (err) {
    return {
      speak: topicEntry?.body
        ? getTopicAnswer(topicEntry, question)
        : "I could not find that exact topic in the syllabus data. Try naming the topic, such as eigenvalues, Newton's rings, molarity, photosynthesis, Python functions, probability, or BFS."
    };
  }
}

function resolveVoiceCommand(raw, preferredSubjectId = null) {
  const text = normalizeVoiceText(raw);

  if (/\b(quiz|test|mcq)\b/.test(text)) {
    const s = findSubject(text);
    if (s) return { type: "navigate", subjectId: s.id, tab: "quiz", speak: `Starting the ${s.name} quiz.` };
    return { type: "speak", speak: "Which subject quiz would you like to start?" };
  }

  if (/take me to|go to|open subject|show subject|open|show/.test(text)) {
    const s = findSubject(text);
    if (s) {
      const tab = /note|notes/.test(text) ? "notes" : /roadmap|syllabus/.test(text) ? "roadmap" : /video/.test(text) ? "videos" : /widget|solver|interactive|lab/.test(text) ? "widget" : "roadmap";
      return { type: "navigate", subjectId: s.id, tab, speak: `Opening ${s.name}.` };
    }
  }

  const k = findKnowledge(text, preferredSubjectId);
  if (k) {
    return { type: "speak", speak: getTopicAnswer(k, raw), topic: k };
  }

  return { type: "ask-backend" };
}

function EngiVoice({ onNavigate, currentSubjectId = null }) {
  const [supported, setSupported] = useState(true);
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [muted, setMuted] = useState(false);
  const [textInput, setTextinput] = useState("");
  const [reply, setReply] = useState("Ask me one topic or doubt at a time.");
  const [thinking, setThinking] = useState(false);
  const [micError, setMicError] = useState("");
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SR = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SR) { setSupported(false); return; }
    const rec = new SR();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = "en-US";
    rec.onresult = async (e) => {
      const said = e.results[0][0].transcript;
      setTextinput(said);
      await processQuery(said);
    };
    rec.onend = () => setListening(false);
    rec.onerror = (e) => {
      setListening(false);
      setMicError(e.error === "not-allowed" ? "Microphone access denied." : "Speech recognition error.");
    };
    recognitionRef.current = rec;
    return () => { try { rec.abort(); } catch (e) {} };
  }, [currentSubjectId]);

  const speak = (text) => {
    if (muted || typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1;
    utter.onstart = () => setSpeaking(true);
    utter.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(utter);
  };

  const processQuery = async (queryText) => {
    if (!queryText.trim()) return;
    const cmd = resolveVoiceCommand(queryText, currentSubjectId);
    if (cmd.type === "navigate") {
      onNavigate(cmd.subjectId, cmd.tab);
      setReply(cmd.speak);
      speak(cmd.speak);
      return;
    }

    if (cmd.type === "speak") {
      setReply(cmd.speak);
      speak(cmd.speak);
      return;
    }

    setThinking(true);
    setReply("Finding that exact topic…");
    const matchedTopic = findKnowledge(queryText, currentSubjectId);
    const result = await askVoiceBackend(queryText, matchedTopic);
    setThinking(false);
    setReply(result.speak);
    speak(result.speak);
  };

  const toggleListen = () => {
    if (!supported || !recognitionRef.current) return;
    if (listening) { recognitionRef.current.stop(); setListening(false); return; }
    setMicError("");
    setListening(true);
    try { recognitionRef.current.start(); } catch (e) {}
  };

  const handleTextSubmit = (e) => {
    e.preventDefault();
    processQuery(textInput);
  };

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-5 z-50 w-80 eh-card eh-modal-in p-4 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="eh-display font-semibold text-sm flex items-center gap-1.5"><Sparkles size={14} color="var(--amber)" /> EngiVoice Assistant</span>
            <button onClick={() => setMuted((m) => !m)} className="eh-focus">
              {muted ? <VolumeX size={16} color="var(--muted)" /> : <Volume2 size={16} color="var(--muted)" />}
            </button>
          </div>

          <div className="flex items-center justify-center gap-1 h-8 mb-2">
            {(listening || speaking) ? (
              [0,1,2,3,4].map((i) => (
                <span key={i} className="w-1.5 rounded-full" style={{ height: 20, background: "var(--amber)", animation: "eh-bar 0.9s ease-in-out infinite", animationDelay: `${i * 0.1}s` }} />
              ))
            ) : (
              <span className="text-[11px] text-[var(--muted)]">Ask one topic or one doubt</span>
            )}
          </div>

          {micError && <p className="text-xs mb-2 text-red-500">{micError}</p>}
          <div className="text-xs mb-3 p-3 rounded max-h-48 overflow-y-auto leading-relaxed border border-[var(--line)]" style={{ background: "var(--paper-2)", color: "var(--graphite)" }}>
            {thinking ? "Finding that exact topic…" : reply}
          </div>

          <form onSubmit={handleTextSubmit} className="flex gap-1.5 mb-2">
            <input
              value={textInput}
              onChange={(e) => setTextinput(e.target.value)}
              placeholder="e.g. Explain eigenvalues"
              className="flex-1 text-xs border border-[var(--line)] rounded px-2.5 py-1.5 outline-none focus:border-[var(--amber)]"
              style={{ background: "var(--paper)", color: "var(--graphite)" }}
            />
            <button type="submit" className="eh-mono text-xs px-3 py-1.5 rounded text-white bg-[var(--ink)]">Ask</button>
          </form>

          {supported && (
            <button
              onClick={toggleListen}
              className={`w-full eh-mono text-xs py-2 rounded text-white eh-focus flex items-center justify-center gap-1.5 ${listening ? "eh-pulse" : ""}`}
              style={{ background: listening ? "#B4423C" : "var(--amber)" }}
            >
              {listening ? <><MicOff size={13} /> Stop Listening</> : <><Mic size={13} /> Voice Input</>}
            </button>
          )}
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full text-white shadow-lg flex items-center justify-center eh-focus cursor-pointer"
        style={{ background: "var(--ink)" }}
        aria-label="Open EngiVoice Assistant"
      >
        <Sparkles size={20} color="var(--amber)" />
      </button>
    </>
  );
}

/* ============================================================
   COLLAPSIBLE SIDEBAR MENU & HEADER
   ============================================================ */
function Sidebar({ current, onSelect, open, onClose, streak, darkMode, onToggleDark }) {
  return (
    <>
      {open && <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />}
      <aside className={`fixed top-0 left-0 h-screen w-64 shrink-0 z-50 eh-blueprint-bg transition-transform duration-200 flex flex-col ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">
          <div className="flex items-center gap-2 text-white">
            <GraduationCap size={20} color="#E8940C" />
            <span className="eh-display font-semibold text-[15px]">EngiHub</span>
          </div>
          <button onClick={onClose} className="text-white/70 eh-focus"><X size={20} /></button>
        </div>

        <nav className="px-3 py-3 overflow-y-auto eh-scrollbar flex-1">
          <button
            onClick={() => onSelect("dashboard")}
            className={`eh-mono w-full text-left text-xs px-3 py-2.5 rounded mb-1 flex items-center gap-2 eh-focus ${current === "dashboard" ? "bg-white/10 text-white" : "text-white/60 hover:text-white/90"}`}
          >
            <BookOpen size={14} /> DASHBOARD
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
                className={`w-full text-left text-[13px] px-3 py-2.5 rounded mb-0.5 flex items-center gap-2.5 eh-focus ${active ? "bg-white/10 text-white" : "text-white/60 hover:text-white/90"}`}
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
          <button onClick={onToggleDark} className="text-white/60 hover:text-white/90 eh-focus flex items-center gap-1 eh-mono text-xs">
            {darkMode ? <><Sun size={15} /> Light</> : <><Moon size={15} /> Dark</>}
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
  const [openTab, setOpenTab] = useState("roadmap");
  const [tabToken, setTabToken] = useState(0);
  const [quizScores, setQuizScores] = useState({});
  const [streak, setStreak] = useState(1);

  const toggleUnit = (key) => setProgress((p) => ({ ...p, [key]: !p[key] }));
  const toggleBookmark = (key) => setBookmarks((b) => ({ ...b, [key]: !b[key] }));
  const subject = SUBJECTS.find((s) => s.id === current);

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

  return (
    <div className="eh-root" data-theme={darkMode ? "dark" : "light"}>
      <GlobalStyle />
      
      {/* Top Navbar with 3-line Menu Button */}
      <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--paper)]/95 backdrop-blur px-4 sm:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setNavOpen(true)} 
            className="p-1.5 rounded border border-[var(--line)] hover:bg-[var(--paper-2)] eh-focus"
            aria-label="Open Navigation Menu"
          >
            <Menu size={22} color="var(--graphite)" />
          </button>
          <div className="eh-display font-bold text-base flex items-center gap-1.5 cursor-pointer" onClick={() => navigate("dashboard")}>
            <GraduationCap size={20} color="var(--amber)" /> EngiHub
          </div>
        </div>

        <button 
          onClick={() => setDarkMode(!darkMode)} 
          className="p-1.5 rounded border border-[var(--line)] hover:bg-[var(--paper-2)] eh-focus text-xs eh-mono flex items-center gap-1.5"
        >
          {darkMode ? <><Sun size={15} /> Light</> : <><Moon size={15} /> Dark</>}
        </button>
      </header>

      {/* Main Container */}
      <main className="min-w-0">
        {subject ? (
          <SubjectHub
            subject={subject} progress={progress} toggleUnit={toggleUnit} onBack={() => navigate("dashboard")}
            onFinishQuiz={handleFinishQuiz} openTab={openTab} tabToken={tabToken}
            bookmarks={bookmarks} toggleBookmark={toggleBookmark}
          />
        ) : (
          <Dashboard progress={progress} onOpen={navigate} streak={streak} quizScores={quizScores} />
        )}

        <footer className="px-6 sm:px-10 py-8 border-t border-[var(--line)] mt-8">
          <p className="eh-mono text-[11px] text-[var(--muted)]">EngiHub · First-Year Engineering Portal</p>
        </footer>
      </main>

      <Sidebar
        current={current} onSelect={navigate} open={navOpen} onClose={() => setNavOpen(false)}
        streak={streak} darkMode={darkMode} onToggleDark={() => setDarkMode((d) => !d)}
      />

      <EngiVoice onNavigate={navigate} currentSubjectId={subject?.id || null} />
    </div>
  );
}