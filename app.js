/* ═══════════════════════════════════════════════════════════
   EduBridge AI – app.js
   Notes Engine + Quiz + Subjects + Lang Switcher + Analytics
   ═══════════════════════════════════════════════════════════ */

// ── NAVBAR ─────────────────────────────────────────────────
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 30));
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// ── COUNTER ANIMATION ──────────────────────────────────────
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    let current = 0, step = target / (1800 / 16);
    const t = setInterval(() => { current = Math.min(current + step, target); el.textContent = Math.floor(current); if (current >= target) clearInterval(t); }, 16);
  });
}
new IntersectionObserver(e => { if (e[0].isIntersecting) { animateCounters(); } }, { threshold: 0.3 }).observe(document.getElementById('hero'));

// ── ANALYTICS RING ─────────────────────────────────────────
new IntersectionObserver(e => {
  if (e[0].isIntersecting) {
    const c = document.getElementById('scoreCircle');
    if (c) { c.style.transition = 'stroke-dashoffset 1.8s cubic-bezier(0.4,0,0.2,1)'; c.style.strokeDashoffset = 314 - (74 / 100) * 314; }
  }
}, { threshold: 0.4 }).observe(document.getElementById('analytics'));

// ════════════════════════════════════════════════════════════
//  NOTES DATABASE — Pre-stored syllabus-aligned notes
// ════════════════════════════════════════════════════════════
const notesDB = {

  // ── PHYSICS ──────────────────────────────────────────────
  'physics|Laws of Motion': {
    title: 'Laws of Motion', subject: 'Physics', class: 'Class 11', chapter: 'Chapter 2',
    sections: [
      { heading: '📖 Overview', content: 'Newton\'s Laws of Motion form the foundation of classical mechanics. They describe the relationship between a body and the forces acting on it, and its motion in response to those forces.' },
      {
        heading: '📌 Key Definitions', list: [
          '<strong>Inertia:</strong> The property of a body to resist any change in its state of rest or uniform motion.',
          '<strong>Force (F):</strong> An external agent capable of changing the state of rest or motion of a body. Unit: Newton (N).',
          '<strong>Momentum (p):</strong> Product of mass and velocity. p = mv. Unit: kg·m/s.',
          '<strong>Impulse (J):</strong> Change in momentum. J = F·Δt = Δp.'
        ]
      },
      {
        heading: '⚖️ Newton\'s Three Laws', list: [
          '<strong>First Law (Law of Inertia):</strong> A body stays at rest or moves uniformly unless acted upon by an external net force.',
          '<strong>Second Law (F = ma):</strong> The rate of change of momentum of a body is proportional to the applied force and occurs in the direction of force.',
          '<strong>Third Law (Action-Reaction):</strong> For every action there is an equal and opposite reaction. Forces act on different bodies.'
        ]
      },
      {
        heading: '🔢 Key Formulae', formulas: [
          { expr: 'F = ma', desc: 'Newton\'s 2nd Law — Force = mass × acceleration' },
          { expr: 'p = mv', desc: 'Momentum = mass × velocity' },
          { expr: 'J = F·Δt = Δp', desc: 'Impulse = change in momentum' },
          { expr: 'F₁₂ = −F₂₁', desc: 'Newton\'s 3rd Law — action-reaction pair' }
        ]
      },
      {
        heading: '💡 Worked Example', example: {
          label: 'Numerical Problem',
          text: 'A 5 kg object accelerates from rest to 20 m/s in 4 seconds. Find the net force.<br/><strong>Solution:</strong> a = (20−0)/4 = 5 m/s². F = ma = 5 × 5 = <strong>25 N</strong>.'
        }
      },
      {
        heading: '🎯 Exam Tips', tips: [
          'Always identify all forces on a Free Body Diagram before writing equations.',
          'Newton\'s 3rd Law forces act on DIFFERENT bodies — never cancel each other.',
          'Check units: if mass is in grams, convert to kg before using F = ma.'
        ]
      }
    ]
  },

  // ── Study Plan: Day 1 ────────────────────────────────────
  "physics|Newton's Laws – Conceptual Review": {
    title: "Newton's Laws – Conceptual Review", subject: 'Physics', class: 'Class 11', chapter: 'Chapter 2 · Day 1',
    sections: [
      { heading: '📖 What to Focus Today', content: 'Today\'s goal is to <strong>build a rock-solid conceptual understanding</strong> of all three of Newton\'s Laws — no numericals yet. Understand the "why" before the "how".' },
      {
        heading: '⚖️ Newton\'s First Law — Law of Inertia', list: [
          '<strong>Statement:</strong> An object at rest stays at rest, and an object in motion stays in motion at constant velocity, unless an unbalanced external force acts on it.',
          '<strong>Inertia:</strong> The tendency of a body to resist a change in its state. Heavier objects have greater inertia.',
          '<strong>Real-life examples:</strong> Passenger lurches forward when bus brakes suddenly (inertia of motion). Dust flies off a carpet when beaten (inertia of rest).',
          '<strong>Key insight:</strong> No net force → No acceleration → Constant velocity (can be zero).'
        ]
      },
      {
        heading: '⚖️ Newton\'s Second Law — F = ma', list: [
          '<strong>Statement:</strong> The net force on a body equals the rate of change of its momentum. For constant mass: F = ma.',
          '<strong>Direction matters:</strong> Force and acceleration are both vectors — always in the same direction.',
          '<strong>Net force:</strong> When multiple forces act, F in F=ma means the vector SUM of all forces.',
          '<strong>Real-life example:</strong> Pushing a shopping cart — more force → more acceleration. Heavier cart → less acceleration for same force.'
        ]
      },
      {
        heading: '⚖️ Newton\'s Third Law — Action & Reaction', list: [
          '<strong>Statement:</strong> For every action force, there is an equal and opposite reaction force.',
          '<strong>Critical point:</strong> Action-reaction pairs act on DIFFERENT bodies — they never cancel each other.',
          '<strong>Example 1:</strong> You push a wall (action) → wall pushes you back (reaction).',
          '<strong>Example 2:</strong> Rocket expels gas downward (action) → gas pushes rocket upward (reaction).',
          '<strong>Walking:</strong> Foot pushes ground backward → ground pushes foot forward.'
        ]
      },
      {
        heading: '🧠 Conceptual MCQ Practice', list: [
          'Q: A body is moving at constant velocity. Is a force acting on it? → <strong>No net force.</strong> Forces may exist but they balance out.',
          'Q: Can a body have momentum without a net force? → <strong>Yes.</strong> Constant velocity = constant momentum, zero net force.',
          'Q: When a bat hits a ball, which force is greater — bat on ball or ball on bat? → <strong>Equal</strong> (Newton\'s 3rd Law).',
          'Q: Why is it easier to stop a bicycle than a truck moving at the same speed? → Truck has greater <strong>inertia</strong> (more mass).'
        ]
      },
      {
        heading: '🎯 Exam Tips', tips: [
          'Newton\'s 1st Law is a special case of the 2nd Law (F=0 → a=0).',
          'In conceptual questions, always ask "what is the NET force?" not just "is there a force?"',
          'Free Body Diagrams are mandatory in board exams — draw them for every problem.',
          'CBSE frequently asks: "State Newton\'s 2nd Law and derive F=ma." — Practice this derivation.'
        ]
      }
    ]
  },

  // ── Study Plan: Day 2 ────────────────────────────────────
  "physics|Numericals – F=ma Problems": {
    title: 'Numericals – F=ma Problems', subject: 'Physics', class: 'Class 11', chapter: 'Chapter 2 · Day 2',
    sections: [
      { heading: '📖 Today\'s Goal', content: 'Master the numerical application of <strong>F = ma</strong>. Work through these solved problems step-by-step. Always: identify knowns → write formula → substitute → solve → check units.' },
      {
        heading: '🔢 Essential Formulae', formulas: [
          { expr: 'F = ma', desc: 'Net Force = mass × acceleration' },
          { expr: 'a = (v − u) / t', desc: 'Acceleration from initial/final velocity and time' },
          { expr: 'F = Δp / Δt', desc: 'Force = rate of change of momentum' },
          { expr: 'p = mv', desc: 'Momentum = mass × velocity' },
          { expr: 'W = mg', desc: 'Weight = mass × g (g = 9.8 m/s² ≈ 10 m/s²)' }
        ]
      },
      {
        heading: '💡 Solved Problem 1 — Basic F=ma', example: {
          label: 'Easy · 2 Marks',
          text: '<strong>Q:</strong> A car of mass 1200 kg accelerates from 0 to 72 km/h in 10 s. Find the net force.<br/><strong>Step 1:</strong> Convert speed: 72 km/h = 72×1000/3600 = <strong>20 m/s</strong><br/><strong>Step 2:</strong> a = (v−u)/t = (20−0)/10 = <strong>2 m/s²</strong><br/><strong>Step 3:</strong> F = ma = 1200 × 2 = <strong>2400 N</strong> ✅'
        }
      },
      {
        heading: '💡 Solved Problem 2 — Finding Mass', example: {
          label: 'Medium · 2 Marks',
          text: '<strong>Q:</strong> A force of 50 N produces an acceleration of 5 m/s² in a body. Find its mass and weight.<br/><strong>m = F/a</strong> = 50/5 = <strong>10 kg</strong><br/><strong>W = mg</strong> = 10 × 9.8 = <strong>98 N</strong> ✅'
        }
      },
      {
        heading: '💡 Solved Problem 3 — Two Forces', example: {
          label: 'Medium · 3 Marks',
          text: '<strong>Q:</strong> Two forces 30 N and 10 N act on a 4 kg body in opposite directions. Find acceleration.<br/><strong>Net F</strong> = 30 − 10 = <strong>20 N</strong> (in direction of 30 N)<br/><strong>a = F/m</strong> = 20/4 = <strong>5 m/s²</strong> ✅'
        }
      },
      {
        heading: '💡 Solved Problem 4 — Momentum & Impulse', example: {
          label: 'Hard · 5 Marks',
          text: '<strong>Q:</strong> A 0.15 kg cricket ball moving at 30 m/s is hit and returns at 40 m/s in 0.01 s. Find the force exerted by bat.<br/><strong>Δp</strong> = m(v₂ − v₁) = 0.15 × (40 − (−30)) = 0.15 × 70 = <strong>10.5 kg·m/s</strong><br/><strong>F = Δp/Δt</strong> = 10.5 / 0.01 = <strong>1050 N</strong> ✅<br/><em>Note: Taking return direction as positive, initial velocity is −30 m/s.</em>'
        }
      },
      {
        heading: '📝 Practice Problems (Try Yourself)', list: [
          'A 5 kg block on a frictionless surface accelerates at 3 m/s². Find the applied force. [Ans: 15 N]',
          'What force is needed to stop a 10 kg object moving at 20 m/s in 4 seconds? [Ans: 50 N]',
          'A 60 kg person stands on a scale in a lift accelerating upward at 2 m/s². Find the reading. [Ans: 708 N]',
          'Two objects of mass 2 kg and 3 kg are connected. A 10 N force acts on the system. Find acceleration and tension. [Ans: a = 2 m/s², T = 4 N]'
        ]
      },
      {
        heading: '🎯 Exam Tips', tips: [
          'Always convert km/h → m/s (divide by 3.6) before substituting.',
          'Sign convention: Choose positive direction first. Stick to it throughout the problem.',
          'In "lift problems": Apparent weight = m(g+a) going up, m(g−a) going down.',
          'If acceleration is not given, derive it using equations of motion (v=u+at) first.'
        ]
      }
    ]
  },


  'physics|Physical World & Measurement': {
    title: 'Physical World & Measurement', subject: 'Physics', class: 'Class 11', chapter: 'Chapter 1',
    sections: [
      { heading: '📖 Overview', content: 'This chapter introduces the scope of physics, fundamental forces of nature, and the SI system of units used for scientific measurement.' },
      {
        heading: '📌 Fundamental Forces of Nature', list: [
          '<strong>Gravitational Force:</strong> Weakest; acts between all masses; infinite range.',
          '<strong>Electromagnetic Force:</strong> Acts between charged particles; responsible for chemistry and light.',
          '<strong>Strong Nuclear Force:</strong> Holds protons and neutrons in the nucleus; strongest force.',
          '<strong>Weak Nuclear Force:</strong> Responsible for radioactive beta decay.'
        ]
      },
      {
        heading: '🔢 SI Base Units', formulas: [
          { expr: 'Length — Metre (m)', desc: 'Distance light travels in 1/299,792,458 s' },
          { expr: 'Mass — Kilogram (kg)', desc: 'Defined by Planck\'s constant' },
          { expr: 'Time — Second (s)', desc: '9,192,631,770 periods of Cs-133 radiation' },
          { expr: 'Temperature — Kelvin (K)', desc: '0 K = absolute zero' }
        ]
      },
      {
        heading: '📐 Dimensional Analysis', list: [
          '<strong>Dimension of Velocity:</strong> [LT⁻¹]',
          '<strong>Dimension of Force:</strong> [MLT⁻²]',
          '<strong>Dimension of Energy:</strong> [ML²T⁻²]',
          '<strong>Use:</strong> To check correctness of equations and derive relations.'
        ]
      },
      {
        heading: '🎯 Exam Tips', tips: [
          'Dimensional analysis cannot determine dimensionless constants.',
          'Always write units alongside every numerical answer.',
          'Significant figures: final answer should match least precise measurement.'
        ]
      }
    ]
  },

  'physics|Work, Energy & Power': {
    title: 'Work, Energy & Power', subject: 'Physics', class: 'Class 11', chapter: 'Chapter 3',
    sections: [
      { heading: '📖 Overview', content: 'This chapter covers the scalar quantities Work, Energy, and Power, and establishes the Work-Energy Theorem — one of the most important tools in mechanics.' },
      {
        heading: '📌 Key Definitions', list: [
          '<strong>Work (W):</strong> W = F·d·cosθ. Work is done only when displacement occurs in the direction of force.',
          '<strong>Kinetic Energy (KE):</strong> Energy possessed by a body due to its motion. KE = ½mv².',
          '<strong>Potential Energy (PE):</strong> Energy stored due to position. PE = mgh (gravitational).',
          '<strong>Power (P):</strong> Rate of doing work. P = W/t = F·v. Unit: Watt (W).'
        ]
      },
      {
        heading: '🔢 Key Formulae', formulas: [
          { expr: 'W = F·d·cosθ', desc: 'Work done by force F over displacement d' },
          { expr: 'KE = ½mv²', desc: 'Kinetic Energy' },
          { expr: 'PE = mgh', desc: 'Gravitational Potential Energy' },
          { expr: 'W = ΔKE', desc: 'Work-Energy Theorem' },
          { expr: 'P = W/t = Fv', desc: 'Power' }
        ]
      },
      {
        heading: '💡 Worked Example', example: {
          label: 'Numerical',
          text: 'A 2 kg ball falls from 10 m height. Find its speed just before hitting the ground.<br/><strong>Solution:</strong> PE = mgh = 2×10×10 = 200 J. At ground, KE = 200 J. ½mv² = 200. v² = 200. v = <strong>√200 ≈ 14.1 m/s</strong>.'
        }
      },
      {
        heading: '🎯 Exam Tips', tips: [
          'W = 0 when force is perpendicular to displacement (θ = 90°).',
          'Mechanical energy (KE + PE) is conserved in the absence of friction.',
          '1 kWh = 3.6 × 10⁶ J — remember for electricity problems.'
        ]
      }
    ]
  },

  'physics|Gravitation': {
    title: 'Gravitation', subject: 'Physics', class: 'Class 11', chapter: 'Chapter 4',
    sections: [
      { heading: '📖 Overview', content: 'Gravitation describes the universal attractive force between any two masses. Newton\'s Law of Gravitation governs planetary motion, satellite orbits, and weight on Earth.' },
      {
        heading: '📌 Key Definitions', list: [
          '<strong>Gravitational Force:</strong> F = Gm₁m₂/r². Always attractive.',
          '<strong>G (Universal Gravitational Constant):</strong> 6.674 × 10⁻¹¹ N·m²/kg².',
          '<strong>g (Acceleration due to gravity):</strong> 9.8 m/s² at Earth\'s surface.',
          '<strong>Escape Velocity:</strong> Minimum speed to escape gravitational pull. vₑ = √(2gR).',
          '<strong>Orbital Velocity:</strong> vₒ = √(gR) for near-Earth orbit.'
        ]
      },
      {
        heading: '🔢 Key Formulae', formulas: [
          { expr: 'F = Gm₁m₂/r²', desc: 'Newton\'s Law of Gravitation' },
          { expr: 'g = GM/R²', desc: 'Gravitational acceleration at surface' },
          { expr: 'vₑ = √(2gR)', desc: 'Escape velocity ≈ 11.2 km/s for Earth' },
          { expr: 'T² ∝ r³', desc: 'Kepler\'s Third Law — period² ∝ orbital radius³' }
        ]
      },
      {
        heading: '🎯 Exam Tips', tips: [
          'g decreases with altitude and depth (different formulas for each).',
          'Geo-stationary satellites have T = 24 hrs and altitude ≈ 36,000 km.',
          'Weight = mg; Mass is constant everywhere but Weight changes with location.'
        ]
      }
    ]
  },

  // ── MATHEMATICS ──────────────────────────────────────────
  'math|Trigonometry': {
    title: 'Trigonometry', subject: 'Mathematics', class: 'Class 11', chapter: 'Chapter 2',
    sections: [
      { heading: '📖 Overview', content: 'Trigonometry is the study of relationships between angles and sides of triangles. It forms the basis for calculus, waves, and engineering applications.' },
      {
        heading: '📌 Trigonometric Ratios (Right Triangle)', list: [
          '<strong>sin θ</strong> = Opposite / Hypotenuse',
          '<strong>cos θ</strong> = Adjacent / Hypotenuse',
          '<strong>tan θ</strong> = Opposite / Adjacent = sin θ / cos θ',
          '<strong>cosec θ</strong> = 1/sin θ, <strong>sec θ</strong> = 1/cos θ, <strong>cot θ</strong> = 1/tan θ'
        ]
      },
      {
        heading: '🔢 Key Identities', formulas: [
          { expr: 'sin²θ + cos²θ = 1', desc: 'Pythagorean identity (most important)' },
          { expr: '1 + tan²θ = sec²θ', desc: 'Derived from dividing by cos²θ' },
          { expr: '1 + cot²θ = cosec²θ', desc: 'Derived from dividing by sin²θ' },
          { expr: 'sin(A±B) = sinAcosB ± cosAsinB', desc: 'Compound angle formula' },
          { expr: 'cos(A±B) = cosAcosB ∓ sinAsinB', desc: 'Compound angle formula' }
        ]
      },
      {
        heading: '📐 Standard Angle Values', list: [
          'sin 0° = 0, sin 30° = ½, sin 45° = 1/√2, sin 60° = √3/2, sin 90° = 1',
          'cos 0° = 1, cos 30° = √3/2, cos 45° = 1/√2, cos 60° = ½, cos 90° = 0',
          'tan 0° = 0, tan 30° = 1/√3, tan 45° = 1, tan 60° = √3, tan 90° = undefined'
        ]
      },
      {
        heading: '💡 Worked Example', example: {
          label: 'Problem',
          text: 'Prove: (sin θ + cos θ)² = 1 + 2sin θ cos θ<br/><strong>Proof:</strong> LHS = sin²θ + 2sinθcosθ + cos²θ = (sin²θ + cos²θ) + 2sinθcosθ = 1 + 2sinθcosθ = RHS ✓'
        }
      },
      {
        heading: '🎯 Exam Tips', tips: [
          'Memorise the sin²θ + cos²θ = 1 family — derive the others from it.',
          'ASTC rule: All→Sine→Tan→Cos positive in Quadrants I,II,III,IV.',
          'sin 2θ = 2sinθcosθ and cos 2θ = 1 − 2sin²θ = 2cos²θ − 1 are frequently tested.'
        ]
      }
    ]
  },

  'math|Sets & Relations': {
    title: 'Sets & Relations', subject: 'Mathematics', class: 'Class 11', chapter: 'Chapter 1',
    sections: [
      { heading: '📖 Overview', content: 'A Set is a well-defined collection of distinct objects. Relations describe how elements of one set are paired with elements of another.' },
      {
        heading: '📌 Types of Sets', list: [
          '<strong>Empty Set (∅):</strong> No elements. e.g., {x : x² = −1, x ∈ ℝ}.',
          '<strong>Finite Set:</strong> Countable elements. e.g., {1, 2, 3}.',
          '<strong>Infinite Set:</strong> Uncountable. e.g., ℕ = {1, 2, 3, ...}.',
          '<strong>Universal Set (U):</strong> The set containing all relevant elements.',
          '<strong>Power Set P(A):</strong> Set of all subsets of A. If |A|=n, |P(A)|=2ⁿ.'
        ]
      },
      {
        heading: '🔢 Set Operations', formulas: [
          { expr: 'A ∪ B', desc: 'Union — elements in A or B or both' },
          { expr: 'A ∩ B', desc: 'Intersection — elements in both A and B' },
          { expr: "A'  =  U − A", desc: 'Complement — elements in U but not in A' },
          { expr: 'n(A∪B) = n(A)+n(B)−n(A∩B)', desc: 'Inclusion-Exclusion Principle' }
        ]
      },
      {
        heading: '🎯 Exam Tips', tips: [
          'De Morgan\'s Laws: (A∪B)\' = A\'∩B\' and (A∩B)\' = A\'∪B\'.',
          'A relation from A to B is a subset of A × B (Cartesian product).',
          'Equivalence relation must be Reflexive, Symmetric, and Transitive (RST).'
        ]
      }
    ]
  },

  'math|Calculus': {
    title: 'Calculus – Limits, Derivatives & Integration', subject: 'Mathematics', class: 'Class 12', chapter: 'Chapters 5-7',
    sections: [
      { heading: '📖 Overview', content: 'Calculus studies continuous change. Differential calculus finds rates of change (derivatives); Integral calculus finds accumulations (areas, totals).' },
      {
        heading: '📌 Limits', list: [
          'lim(x→a) f(x) = L means f(x) approaches L as x approaches a.',
          '<strong>Standard limit:</strong> lim(x→0) (sin x)/x = 1',
          '<strong>Standard limit:</strong> lim(x→0) (eˣ−1)/x = 1',
          'A function is continuous at x=a if: lim(x→a) f(x) = f(a).'
        ]
      },
      {
        heading: '🔢 Derivative Formulae', formulas: [
          { expr: 'd/dx (xⁿ) = nxⁿ⁻¹', desc: 'Power rule' },
          { expr: 'd/dx (sin x) = cos x', desc: 'Trigonometric derivatives' },
          { expr: 'd/dx (eˣ) = eˣ', desc: 'Exponential derivative' },
          { expr: 'd/dx (ln x) = 1/x', desc: 'Logarithm derivative' },
          { expr: '(uv)\' = u\'v + uv\'', desc: 'Product rule' }
        ]
      },
      {
        heading: '🔢 Integration Formulae', formulas: [
          { expr: '∫xⁿ dx = xⁿ⁺¹/(n+1) + C', desc: 'Power rule of integration' },
          { expr: '∫sin x dx = −cos x + C', desc: '' },
          { expr: '∫eˣ dx = eˣ + C', desc: '' }
        ]
      },
      {
        heading: '🎯 Exam Tips', tips: [
          'Always add +C (constant of integration) for indefinite integrals.',
          'Chain rule: d/dx f(g(x)) = f\'(g(x))·g\'(x).',
          'Definite integral = area under curve between limits a and b.'
        ]
      }
    ]
  },

  // ── CHEMISTRY ────────────────────────────────────────────
  'chemistry|Atomic Structure': {
    title: 'Atomic Structure', subject: 'Chemistry', class: 'Class 11', chapter: 'Chapter 2',
    sections: [
      { heading: '📖 Overview', content: 'Atomic structure explains how matter is organised at the subatomic level. Understanding atomic models, quantum numbers, and electronic configuration is fundamental to all chemistry.' },
      {
        heading: '📌 Subatomic Particles', list: [
          '<strong>Proton:</strong> +1 charge, mass ≈ 1 amu, found in nucleus.',
          '<strong>Neutron:</strong> No charge, mass ≈ 1 amu, found in nucleus.',
          '<strong>Electron:</strong> −1 charge, mass ≈ 1/1836 amu, orbits nucleus.',
          '<strong>Atomic Number (Z):</strong> Number of protons. <strong>Mass Number (A):</strong> Protons + Neutrons.'
        ]
      },
      {
        heading: '📐 Quantum Numbers', list: [
          '<strong>Principal (n):</strong> Shell number. n = 1,2,3... Determines energy and size.',
          '<strong>Azimuthal (l):</strong> Subshell. l = 0(s), 1(p), 2(d), 3(f).',
          '<strong>Magnetic (mₗ):</strong> Orbital orientation. mₗ = −l to +l.',
          '<strong>Spin (mₛ):</strong> Electron spin. mₛ = +½ or −½.'
        ]
      },
      {
        heading: '🔢 Key Formulae', formulas: [
          { expr: 'E = hν = hc/λ', desc: 'Energy of a photon (Planck\'s equation)' },
          { expr: 'λ = h/mv', desc: 'de Broglie wavelength — wave nature of matter' },
          { expr: 'Eₙ = −13.6/n² eV', desc: 'Energy of nth Bohr orbit in hydrogen' }
        ]
      },
      {
        heading: '📋 Electronic Config Rules', list: [
          '<strong>Aufbau Principle:</strong> Fill orbitals from lowest to highest energy (1s → 2s → 2p → 3s...).',
          '<strong>Pauli Exclusion:</strong> No two electrons can have all four quantum numbers the same.',
          '<strong>Hund\'s Rule:</strong> Electrons occupy separate orbitals of same energy before pairing.'
        ]
      },
      {
        heading: '🎯 Exam Tips', tips: [
          'Electronic config of Cr is [Ar] 3d⁵ 4s¹ (NOT 3d⁴ 4s²) — half-filled stability.',
          'Number of orbitals in nth shell = n². Number of electrons = 2n².',
          'Wavelength and frequency are inversely proportional: ν = c/λ.'
        ]
      }
    ]
  },

  'chemistry|Chemical Bonding': {
    title: 'Chemical Bonding', subject: 'Chemistry', class: 'Class 11', chapter: 'Chapter 4',
    sections: [
      { heading: '📖 Overview', content: 'Chemical bonding explains how atoms combine to form molecules. The type of bond determines the physical and chemical properties of substances.' },
      {
        heading: '📌 Types of Bonds', list: [
          '<strong>Ionic Bond:</strong> Transfer of electrons between metal and non-metal. Electrostatic attraction. e.g., NaCl.',
          '<strong>Covalent Bond:</strong> Sharing of electrons between non-metals. e.g., H₂, CO₂, CH₄.',
          '<strong>Coordinate (Dative) Bond:</strong> Both electrons shared from one atom. e.g., NH₄⁺.',
          '<strong>Metallic Bond:</strong> Sea of delocalised electrons in metals.'
        ]
      },
      {
        heading: '📐 VSEPR Theory', list: [
          'Electron pairs around central atom repel each other and arrange to minimise repulsion.',
          '<strong>2 bond pairs:</strong> Linear (180°) — e.g., BeCl₂',
          '<strong>3 bond pairs:</strong> Trigonal planar (120°) — e.g., BF₃',
          '<strong>4 bond pairs:</strong> Tetrahedral (109.5°) — e.g., CH₄',
          '<strong>3 BP + 1 LP:</strong> Pyramidal (~107°) — e.g., NH₃'
        ]
      },
      {
        heading: '🎯 Exam Tips', tips: [
          'Electronegativity difference > 1.7 → ionic bond; < 1.7 → covalent bond.',
          'Bond order = (Bonding e⁻ − Anti-bonding e⁻) / 2 in Molecular Orbital Theory.',
          'Greater bond order = shorter bond length = stronger bond.'
        ]
      }
    ]
  },

  // ── COMPUTER SCIENCE ─────────────────────────────────────
  'cs|Python Fundamentals': {
    title: 'Python Fundamentals', subject: 'Computer Science', class: 'Class 11', chapter: 'Chapter 1',
    sections: [
      { heading: '📖 Overview', content: 'Python is a high-level, interpreted, general-purpose programming language. It emphasises code readability and simplicity. Python is the most widely used language in AI, data science, and automation.' },
      {
        heading: '📌 Data Types', list: [
          '<strong>int:</strong> Integer. e.g., x = 10',
          '<strong>float:</strong> Decimal. e.g., pi = 3.14',
          '<strong>str:</strong> String (text). e.g., name = "Arjun"',
          '<strong>bool:</strong> True / False',
          '<strong>list:</strong> Ordered, mutable. e.g., [1, 2, 3]',
          '<strong>tuple:</strong> Ordered, immutable. e.g., (1, 2, 3)',
          '<strong>dict:</strong> Key-value pairs. e.g., {"name": "Priya", "age": 17}'
        ]
      },
      {
        heading: '🔢 Operators', formulas: [
          { expr: '+  −  *  /  //  %  **', desc: 'Arithmetic: add, sub, mul, div, floor-div, mod, power' },
          { expr: '==  !=  >  <  >=  <=', desc: 'Comparison operators — return True/False' },
          { expr: 'and  or  not', desc: 'Logical operators' }
        ]
      },
      {
        heading: '💻 Control Flow', list: [
          '<strong>if / elif / else:</strong> Conditional execution based on boolean expressions.',
          '<strong>for loop:</strong> Iterate over a sequence. e.g., for i in range(5): print(i)',
          '<strong>while loop:</strong> Repeat while condition is True.',
          '<strong>break / continue:</strong> Exit loop or skip to next iteration.'
        ]
      },
      {
        heading: '💡 Worked Example', example: {
          label: 'Python Code',
          text: `# Find factorial of n<br/>
n = int(input("Enter n: "))<br/>
fact = 1<br/>
for i in range(1, n+1):<br/>
&nbsp;&nbsp;&nbsp;&nbsp;fact *= i<br/>
print("Factorial:", fact)`
        }
      },
      {
        heading: '🎯 Exam Tips', tips: [
          'Python uses indentation (4 spaces) to define blocks — no curly braces.',
          'range(n) gives 0 to n−1. range(a, b) gives a to b−1.',
          'type() returns the data type. int("12") converts string to integer.'
        ]
      }
    ]
  },

  'cs|Functions & Modules': {
    title: 'Functions & Modules', subject: 'Computer Science', class: 'Class 11', chapter: 'Chapter 2',
    sections: [
      { heading: '📖 Overview', content: 'Functions allow code to be reused and organised. Modules are Python files containing functions, classes, and variables that can be imported into other programs.' },
      {
        heading: '📌 Defining Functions', list: [
          'Syntax: <strong>def function_name(parameters):</strong>',
          'Use <strong>return</strong> to send back a value.',
          '<strong>Default argument:</strong> def greet(name="Student"): — used if argument not passed.',
          '<strong>*args:</strong> Accept variable number of positional arguments.',
          '<strong>**kwargs:</strong> Accept variable number of keyword arguments.'
        ]
      },
      {
        heading: '💡 Worked Example', example: {
          label: 'Function + Module',
          text: `# user-defined function<br/>
def calculate_grade(score):<br/>
&nbsp;&nbsp;&nbsp;&nbsp;if score >= 90: return "A"<br/>
&nbsp;&nbsp;&nbsp;&nbsp;elif score >= 75: return "B"<br/>
&nbsp;&nbsp;&nbsp;&nbsp;else: return "C"<br/>
<br/>
# Using math module<br/>
import math<br/>
print(math.sqrt(144))  # Output: 12.0`
        }
      },
      {
        heading: '📦 Common Built-in Modules', list: [
          '<strong>math:</strong> sqrt(), pow(), floor(), ceil(), pi, e',
          '<strong>random:</strong> random(), randint(a,b), choice(list)',
          '<strong>os:</strong> getcwd(), listdir(), path.exists()',
          '<strong>datetime:</strong> datetime.now(), date.today()'
        ]
      },
      {
        heading: '🎯 Exam Tips', tips: [
          'Local variables exist only inside the function; global variables are accessible everywhere.',
          'Lambda function: square = lambda x: x**2. Used for short, anonymous functions.',
          'A function without return statement returns None by default.'
        ]
      }
    ]
  },

  // ── BIOLOGY ──────────────────────────────────────────────
  'biology|Cell Biology': {
    title: 'Cell Biology', subject: 'Biology', class: 'Class 11', chapter: 'Chapter 8',
    sections: [
      { heading: '📖 Overview', content: 'The cell is the basic structural and functional unit of all living organisms. Cell biology studies the structure, function, and behaviour of cells.' },
      {
        heading: '📌 Cell Theory', list: [
          'All living organisms are made of one or more cells.',
          'The cell is the basic unit of structure and function in organisms.',
          'All cells arise from pre-existing cells (Virchow, 1855).',
          'Modern addition: Cells contain hereditary information (DNA) passed on during division.'
        ]
      },
      {
        heading: '📐 Prokaryotic vs Eukaryotic', list: [
          '<strong>Prokaryotic (bacteria):</strong> No membrane-bound nucleus. DNA is circular, in nucleoid. No membrane-bound organelles. e.g., E. coli.',
          '<strong>Eukaryotic (plants, animals, fungi):</strong> Has membrane-bound nucleus. Linear DNA with histones. Has organelles (mitochondria, ER, Golgi).'
        ]
      },
      {
        heading: '🔬 Key Cell Organelles', list: [
          '<strong>Nucleus:</strong> Control centre — contains DNA and directs cell activities.',
          '<strong>Mitochondria:</strong> "Powerhouse of the cell" — site of aerobic respiration (ATP production).',
          '<strong>Ribosome:</strong> Site of protein synthesis. Found free or on rough ER.',
          '<strong>Chloroplast:</strong> Site of photosynthesis in plant cells. Contains chlorophyll.',
          '<strong>Golgi Apparatus:</strong> Packages and dispatches proteins and lipids.',
          '<strong>Lysosome:</strong> Contains digestive enzymes — destroys old organelles.'
        ]
      },
      {
        heading: '📋 Cell Division', list: [
          '<strong>Mitosis:</strong> 1 cell → 2 diploid daughter cells. For growth and repair. 4 phases: Prophase, Metaphase, Anaphase, Telophase.',
          '<strong>Meiosis:</strong> 1 cell → 4 haploid gametes. For sexual reproduction. Involves crossing-over for genetic variation.'
        ]
      },
      {
        heading: '🎯 Exam Tips', tips: [
          'Mitochondria and Chloroplasts have their own DNA — supports endosymbiotic theory.',
          '"PMAT" — remember phases of mitosis: Prophase, Metaphase, Anaphase, Telophase.',
          'Plant cells have cell wall, central vacuole, and chloroplasts; animal cells do NOT.'
        ]
      }
    ]
  },

  'biology|Genetics': {
    title: 'Genetics', subject: 'Biology', class: 'Class 12', chapter: 'Chapter 5',
    sections: [
      { heading: '📖 Overview', content: 'Genetics is the study of heredity — how traits are passed from parents to offspring via genes. Mendel\'s laws form the foundation of classical genetics.' },
      {
        heading: '📌 Mendel\'s Laws', list: [
          '<strong>Law of Dominance:</strong> In a cross, the dominant trait masks the recessive trait in F1 hybrids.',
          '<strong>Law of Segregation:</strong> Alleles separate during gamete formation — each gamete gets one allele.',
          '<strong>Law of Independent Assortment:</strong> Genes for different traits are inherited independently (when on different chromosomes).'
        ]
      },
      {
        heading: '🔢 Key Terms', formulas: [
          { expr: 'Genotype', desc: 'Genetic makeup — e.g., TT, Tt, tt' },
          { expr: 'Phenotype', desc: 'Observable trait — e.g., Tall, Short' },
          { expr: 'Homozygous', desc: 'Same alleles — TT or tt' },
          { expr: 'Heterozygous', desc: 'Different alleles — Tt' }
        ]
      },
      {
        heading: '💡 Worked Example — Monohybrid Cross', example: {
          label: 'Punnett Square',
          text: 'Tt × Tt cross (Tall hybrid × Tall hybrid):<br/>Offspring: TT : Tt : tt = 1:2:1 (Genotypic ratio), Tall:Short = 3:1 (Phenotypic ratio).'
        }
      },
      {
        heading: '🎯 Exam Tips', tips: [
          'Phenotypic ratio in monohybrid cross = 3:1. Dihybrid = 9:3:3:1.',
          'Incomplete dominance: F1 has intermediate phenotype (e.g., red × white → pink).',
          'Sex-linked traits (like haemophilia) are carried on X chromosome.'
        ]
      }
    ]
  }
};

// ════════════════════════════════════════════════════════════
//  AUTO-GENERATE NOTES for topics NOT in the database
// ════════════════════════════════════════════════════════════
function generateNotes(subject, chapter, topic) {
  return {
    title: topic,
    subject: subject.charAt(0).toUpperCase() + subject.slice(1),
    class: 'Class 11–12',
    chapter: chapter,
    generated: true,
    sections: [
      { heading: '📖 Overview', content: `<strong>${topic}</strong> is a key chapter in ${subject}. These notes have been generated by EduBridge AI aligned with the NCERT/CBSE syllabus.` },
      {
        heading: '📌 Core Concepts', list: [
          `Introduction to ${topic} — scope, definition, and importance in ${subject}.`,
          'Fundamental principles and underlying theory.',
          'Classification and types (where applicable).',
          'Real-world applications of this chapter.'
        ]
      },
      {
        heading: '🔢 Important Formulae / Rules', formulas: [
          { expr: 'Refer NCERT Textbook', desc: `Chapter on ${topic} — all derivations are exam-important` },
          { expr: 'Key Formula 1', desc: 'Provided in standard textbook — practice with numericals' },
          { expr: 'Key Formula 2', desc: 'Apply in context — dimensional analysis recommended' }
        ]
      },
      {
        heading: '💡 Worked Example', example: {
          label: 'Typical Exam Question',
          text: `A standard problem on <strong>${topic}</strong>: State the key principle, identify known and unknown quantities, apply the correct formula, and verify units in your final answer.`
        }
      },
      {
        heading: '🎯 Exam Tips', tips: [
          `Focus on definitions — CBSE frequently asks "define ${topic}" for 1-2 marks.`,
          'Draw diagrams wherever applicable — they carry marks.',
          'Practise NCERT exercises and NCERT Exemplar for higher-order questions.'
        ]
      }
    ]
  };
}

// ════════════════════════════════════════════════════════════
//  NOTES RENDERER — builds HTML from a notes object
// ════════════════════════════════════════════════════════════
function renderNotesHTML(notes) {
  let html = `
    <div class="nm-title">${notes.title}</div>
    <div class="nm-meta">
      <span class="nm-tag">${notes.subject}</span>
      <span class="nm-tag">${notes.class}</span>
      <span class="nm-tag">${notes.chapter}</span>
      ${notes.generated ? '<span class="nm-tag" style="background:rgba(16,185,129,0.12);border-color:rgba(16,185,129,0.3);color:#34d399;">🤖 AI Generated</span>' : '<span class="nm-tag" style="background:rgba(245,158,11,0.1);border-color:rgba(245,158,11,0.25);color:#fbbf24;">📚 Stored Notes</span>'}
    </div>
  `;

  for (const section of notes.sections) {
    html += `<div class="nm-section"><div class="nm-section-title">${section.heading}</div>`;
    if (section.content) html += `<p>${section.content}</p>`;
    if (section.list) {
      html += '<ul class="nm-list">' + section.list.map(item => `<li>${item}</li>`).join('') + '</ul>';
    }
    if (section.formulas) {
      html += '<div class="nm-formula-box">' +
        section.formulas.map(f => `<div class="nm-formula-row"><span class="nm-formula-expr">${f.expr}</span><span class="nm-formula-desc">${f.desc}</span></div>`).join('') +
        '</div>';
    }
    if (section.example) {
      html += `<div class="nm-example"><span class="nm-example-label">💡 ${section.example.label}</span><p>${section.example.text}</p></div>`;
    }
    if (section.tips) {
      html += section.tips.map(t => `<div class="nm-exam-tip">${t}</div>`).join('');
    }
    html += '</div>';
  }
  html += '<div class="nm-ai-badge">🤖 EduBridge AI • NCERT/CBSE Aligned • Updated 2025</div>';
  return html;
}

// ════════════════════════════════════════════════════════════
//  OPEN NOTES — main entry point (called from chapter cards)
// ════════════════════════════════════════════════════════════
const overlay = document.getElementById('notesOverlay');
const nmBody = document.getElementById('nmBody');
const nmBreadcrumb = document.getElementById('nmBreadcrumb');
const nmLoading = document.getElementById('nmLoading');
const nmTopicSpan = document.getElementById('nmTopicSpan');

function openNotes(subject, chapter, topic) {
  // Show modal with loading state
  overlay.classList.add('open');
  nmBody.classList.add('hidden');
  nmLoading.classList.remove('hidden');
  nmTopicSpan.textContent = topic;
  nmBreadcrumb.textContent = `${subject.charAt(0).toUpperCase() + subject.slice(1)} → ${chapter}`;
  document.body.style.overflow = 'hidden';

  // Check database first, auto-generate if missing — simulated 600ms "fetch" delay
  setTimeout(() => {
    const key = `${subject}|${chapter}`;
    const notes = notesDB[key] || generateNotes(subject, chapter, topic);
    nmBody.innerHTML = renderNotesHTML(notes);
    nmLoading.classList.add('hidden');
    nmBody.classList.remove('hidden');
    nmBody.scrollTop = 0;
  }, 600);
}
window.openNotes = openNotes;

function closeNotes() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
  // Stop TTS if running
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}

document.getElementById('nmClose').addEventListener('click', closeNotes);
overlay.addEventListener('click', e => { if (e.target === overlay) closeNotes(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNotes(); });

// ── TEXT-TO-SPEECH ─────────────────────────────────────────
document.getElementById('nmTtsBtn').addEventListener('click', () => {
  if (!window.speechSynthesis) return alert('TTS not supported in this browser.');
  if (window.speechSynthesis.speaking) { window.speechSynthesis.cancel(); document.getElementById('nmTtsBtn').textContent = '🔊 Read'; return; }
  const text = nmBody.innerText.replace(/[🎯💡🔢📌📖📐💻📋📦⚖️]/g, '');
  const utt = new SpeechSynthesisUtterance(text.substring(0, 4000));
  utt.rate = 0.9; utt.lang = 'en-IN';
  utt.onend = () => { document.getElementById('nmTtsBtn').textContent = '🔊 Read'; };
  window.speechSynthesis.speak(utt);
  document.getElementById('nmTtsBtn').textContent = '⏹ Stop';
});

// ── DOWNLOAD AS TEXT ───────────────────────────────────────
document.getElementById('nmDownloadBtn').addEventListener('click', () => {
  const text = nmBody.innerText;
  const title = document.querySelector('.nm-title')?.innerText || 'notes';
  const blob = new Blob([text], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `EduBridge_${title.replace(/\s+/g, '_')}.txt`;
  a.click();
});

// ════════════════════════════════════════════════════════════
//  SUBJECTS — with "Open Notes" button on each chapter card
// ════════════════════════════════════════════════════════════
const subjectsData = {
  physics: [
    { label: 'Chapter 1', title: 'Physical World & Measurement', topics: ['Nature of Physical Laws', 'SI Units & Errors', 'Dimensional Analysis', 'Significant Figures'] },
    { label: 'Chapter 2', title: 'Laws of Motion', topics: ["Newton's 1st, 2nd & 3rd Laws", "Free Body Diagrams", "Friction & Circular Motion", "Momentum & Impulse"] },
    { label: 'Chapter 3', title: 'Work, Energy & Power', topics: ['Work-Energy Theorem', 'Conservative Forces', 'Potential & Kinetic Energy', 'Elastic & Inelastic Collisions'] },
    { label: 'Chapter 4', title: 'Gravitation', topics: ["Universal Law of Gravitation", "Kepler's Laws", "Orbital & Escape Velocity", "Satellites & Weightlessness"] }
  ],
  math: [
    { label: 'Chapter 1', title: 'Sets & Relations', topics: ['Types of Sets', 'Union & Intersection', 'Relations & Functions', 'Equivalence Relations'] },
    { label: 'Chapter 2', title: 'Trigonometry', topics: ['Trigonometric Ratios', 'Compound Angles', 'Sum & Product Formulas', 'Inverse Trigonometry'] },
    { label: 'Chapter 3', title: 'Coordinate Geometry', topics: ['Straight Lines', 'Circles', 'Parabola & Ellipse', 'Hyperbola'] },
    { label: 'Chapter 4', title: 'Calculus', topics: ['Limits & Continuity', 'Derivatives', 'Integration', 'Differential Equations'] }
  ],
  chemistry: [
    { label: 'Chapter 1', title: 'Atomic Structure', topics: ["Bohr's Model", "Quantum Numbers", "Electronic Configuration", "Periodic Trends"] },
    { label: 'Chapter 2', title: 'Chemical Bonding', topics: ['Ionic & Covalent Bonds', 'VSEPR Theory', 'Hybridisation', 'Molecular Orbital Theory'] },
    { label: 'Chapter 3', title: 'States of Matter', topics: ['Gas Laws', 'Kinetic Theory', "Van der Waals Equation", "Real vs Ideal Gas"] },
    { label: 'Chapter 4', title: 'Thermodynamics', topics: ['System & Surroundings', 'Enthalpy & Entropy', 'Gibbs Free Energy', "Hess's Law"] }
  ],
  cs: [
    { label: 'Chapter 1', title: 'Python Fundamentals', topics: ['Data Types & Variables', 'Operators & Expressions', 'Control Flow (if/else)', 'Loops (for/while)'] },
    { label: 'Chapter 2', title: 'Functions & Modules', topics: ['Defining Functions', 'Arguments & Return Values', 'Lambda Functions', 'Modules & Packages'] },
    { label: 'Chapter 3', title: 'Data Structures', topics: ['Lists, Tuples & Sets', 'Dictionaries', 'Stacks & Queues', 'Recursion'] },
    { label: 'Chapter 4', title: 'OOP in Python', topics: ['Classes & Objects', 'Inheritance', 'Polymorphism', 'Encapsulation & Abstraction'] }
  ],
  biology: [
    { label: 'Chapter 1', title: 'Cell Biology', topics: ['Cell Theory', 'Prokaryotic vs Eukaryotic', 'Cell Organelles', 'Cell Division (Mitosis/Meiosis)'] },
    { label: 'Chapter 2', title: 'Genetics', topics: ["Mendel's Laws", "Inheritance Patterns", "DNA Structure & Replication", "Mutations & Genetic Disorders"] },
    { label: 'Chapter 3', title: 'Human Physiology', topics: ['Digestive System', 'Circulatory System', 'Respiratory System', 'Excretory System'] },
    { label: 'Chapter 4', title: 'Ecology', topics: ['Ecosystems & Biomes', 'Food Chains & Webs', 'Nutrient Cycles', 'Biodiversity & Conservation'] }
  ]
};

function renderSubjects(key) {
  const container = document.getElementById('subjectsContent');
  container.innerHTML = subjectsData[key].map(ch => `
    <div class="subject-chapter">
      <div class="chapter-label">${ch.label}</div>
      <div class="chapter-title">${ch.title}</div>
      <ul class="chapter-topics">
        ${ch.topics.map(t => `<li>${t}</li>`).join('')}
      </ul>
      <div class="chapter-card-footer">
        <button class="btn-open-notes" onclick="openNotes('${key}','${ch.title}','${ch.title}')">
          📄 Open Notes
        </button>
      </div>
    </div>
  `).join('');
}

document.getElementById('subjectTabs').addEventListener('click', e => {
  const btn = e.target.closest('.tab-btn');
  if (!btn) return;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderSubjects(btn.dataset.subject);
});
renderSubjects('physics');

// ════════════════════════════════════════════════════════════
//  LANGUAGE SWITCHER
// ════════════════════════════════════════════════════════════
const langContent = {
  en: { title: "Newton's Second Law – English", text: `<strong>Newton's Second Law</strong> states that force is directly proportional to acceleration.<br/><br/><strong>Formula:</strong> <span style="font-family:monospace;color:#818cf8;font-size:1.05rem;">F = m × a</span><br/><br/><em>Example:</em> 5 kg at 3 m/s² → F = 5×3 = <strong>15 N</strong>.` },
  hi: { title: "न्यूटन का दूसरा नियम – हिंदी", text: `<strong>न्यूटन का दूसरा नियम:</strong> F = ma (बल = द्रव्यमान × त्वरण)<br/><br/>उदाहरण: 5 kg वस्तु पर 3 m/s² का त्वरण → F = 5×3 = <strong>15 न्यूटन</strong>` },
  te: { title: "న్యూటన్ రెండవ నియమం – తెలుగు", text: `<strong>న్యూటన్ రెండవ నియమం:</strong> F = ma (బలం = ద్రవ్యరాశి × త్వరణం)<br/><br/>ఉదాహరణ: 5 kg వస్తువు, 3 m/s² త్వరణం → F = <strong>15 న్యూటన్లు</strong>` },
  ta: { title: "நியூட்டனின் இரண்டாம் விதி – தமிழ்", text: `<strong>நியூட்டனின் 2ஆம் விதி:</strong> F = ma (விசை = நிறை × முடுக்கம்)<br/><br/>எடுத்துக்காட்டு: 5 kg, 3 m/s² → F = <strong>15 நியூட்டன்</strong>` }
};
function renderLangContent(lang) {
  const c = langContent[lang];
  document.getElementById('langContentBox').innerHTML = `<div class="lang-content"><span class="topic-label">${c.title}</span><p>${c.text}</p></div>`;
}
renderLangContent('en');
document.querySelectorAll('.lang-tab').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.lang-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderLangContent(btn.dataset.lang);
}));

// ════════════════════════════════════════════════════════════
//  QUIZ ENGINE
// ════════════════════════════════════════════════════════════
const quizQuestions = [
  { q: "According to Newton's First Law, an object at rest will remain at rest unless:", options: ['It is moving fast', 'An unbalanced external force acts on it', 'Friction is removed', 'It gains momentum'], correct: 1, difficulty: 'easy', explanation: "✅ Newton's First Law (Law of Inertia): A body stays at rest or uniform motion unless an unbalanced external force acts on it." },
  { q: "A 10 kg object experiences a net force of 50 N. What is its acceleration?", options: ['2 m/s²', '5 m/s²', '500 m/s²', '0.2 m/s²'], correct: 1, difficulty: 'medium', explanation: "✅ a = F/m = 50/10 = 5 m/s². Direct application of Newton's 2nd Law." },
  { q: "Which of the following is NOT a vector quantity?", options: ['Force', 'Velocity', 'Acceleration', 'Speed'], correct: 3, difficulty: 'easy', explanation: "✅ Speed is a scalar (magnitude only). Force, Velocity, and Acceleration are vectors." },
  { q: "A cricket ball of mass 0.15 kg moves at 40 m/s. What is its momentum?", options: ['6 kg·m/s', '0.0037 kg·m/s', '266 kg·m/s', '40.15 kg·m/s'], correct: 0, difficulty: 'medium', explanation: "✅ p = mv = 0.15 × 40 = 6 kg·m/s." },
  { q: "Newton's 3rd Law is consistent with which conservation principle?", options: ['Conservation of energy', 'Conservation of momentum', 'Neither', 'Both'], correct: 1, difficulty: 'hard', explanation: "✅ Action-reaction pairs are equal and opposite on different bodies — total momentum of system is conserved." }
];
let currentQ = 0, score = 0, userAnswers = [], timerInterval = null, timeLeft = 300;
const startQuizBtn = document.getElementById('startQuizBtn'), quizStart = document.getElementById('quizStart'),
  quizGame = document.getElementById('quizGame'), quizResult = document.getElementById('quizResult'),
  qCounter = document.getElementById('qCounter'), qProgressFill = document.getElementById('qProgressFill'),
  qBox = document.getElementById('qBox'), qOptions = document.getElementById('qOptions'),
  qFeedback = document.getElementById('qFeedback'), nextBtn = document.getElementById('nextBtn'),
  qTimer = document.getElementById('qTimer');

startQuizBtn.addEventListener('click', startQuiz);
function startQuiz() {
  currentQ = 0; score = 0; userAnswers = []; timeLeft = 300;
  quizStart.classList.add('hidden'); quizResult.classList.add('hidden'); quizGame.classList.remove('hidden');
  renderQuestion(); startTimer();
}
function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timeLeft--;
    const m = Math.floor(timeLeft / 60), s = timeLeft % 60;
    qTimer.textContent = `⏱ ${m}:${s.toString().padStart(2, '0')}`;
    qTimer.classList.toggle('danger', timeLeft <= 60);
    if (timeLeft <= 0) { clearInterval(timerInterval); showResults(); }
  }, 1000);
}
function renderQuestion() {
  const q = quizQuestions[currentQ];
  qCounter.textContent = `Question ${currentQ + 1}/${quizQuestions.length}`;
  qProgressFill.style.width = `${(currentQ / quizQuestions.length) * 100}%`;
  qBox.innerHTML = `<div class="q-difficulty ${q.difficulty}">${q.difficulty.charAt(0).toUpperCase() + q.difficulty.slice(1)}</div><div class="q-text">${q.q}</div>`;
  qOptions.innerHTML = q.options.map((opt, i) => `<button class="q-option" data-index="${i}"><span class="option-letter">${'ABCD'[i]}</span>${opt}</button>`).join('');
  qFeedback.className = 'q-feedback hidden'; nextBtn.classList.add('hidden');
  qOptions.querySelectorAll('.q-option').forEach(btn => btn.addEventListener('click', () => handleAnswer(parseInt(btn.dataset.index))));
}
function handleAnswer(chosen) {
  const q = quizQuestions[currentQ], correct = q.correct;
  userAnswers.push({ chosen, correct, isRight: chosen === correct });
  if (chosen === correct) score++;
  qOptions.querySelectorAll('.q-option').forEach((btn, i) => {
    btn.disabled = true;
    if (i === correct) btn.classList.add('correct');
    if (i === chosen && chosen !== correct) btn.classList.add('wrong');
    if (i === chosen) btn.classList.add('selected');
  });
  qFeedback.classList.remove('hidden');
  qFeedback.className = `q-feedback ${chosen === correct ? 'correct-fb' : 'wrong-fb'}`;
  qFeedback.innerHTML = chosen === correct ? q.explanation : `❌ Incorrect. Correct: <strong>${q.options[correct]}</strong>.<br/>${q.explanation.replace('✅ ', '')}`;
  nextBtn.classList.remove('hidden');
  nextBtn.textContent = currentQ < quizQuestions.length - 1 ? 'Next Question →' : 'See Results 🎯';
}
nextBtn.addEventListener('click', () => { currentQ++; if (currentQ < quizQuestions.length) renderQuestion(); else { clearInterval(timerInterval); showResults(); } });
function showResults() {
  quizGame.classList.add('hidden'); quizResult.classList.remove('hidden'); qProgressFill.style.width = '100%';
  const total = quizQuestions.length, pct = Math.round((score / total) * 100), pass = pct >= 60,
    emoji = pct >= 90 ? '🏆' : pct >= 70 ? '🎉' : pct >= 50 ? '📚' : '💪';
  quizResult.innerHTML = `
    <div class="result-header">
      <span class="result-emoji">${emoji}</span>
      <div class="result-score" style="color:${pass ? '#10b981' : '#f59e0b'}">${score}/${total}</div>
      <div class="result-pct">${pct}%</div>
      <div class="result-verdict ${pass ? 'verdict-pass' : 'verdict-fail'}">${pass ? '✅ PASSED' : '❌ NEEDS IMPROVEMENT'}</div>
    </div>
    <div class="result-breakdown">
      <h4>Question Review</h4>
      ${userAnswers.map((a, i) => `<div class="result-q-row"><div class="r-num ${a.isRight ? 'r-correct' : 'r-wrong'}">${a.isRight ? '✓' : '✗'}</div><div class="r-text">Q${i + 1}: ${quizQuestions[i].q.substring(0, 55)}…</div><span style="font-size:.8rem;font-weight:700;color:${a.isRight ? '#10b981' : '#ef4444'}">${a.isRight ? 'Correct' : 'Wrong'}</span></div>`).join('')}
    </div>
    ${pct < 70 ? `<div class="suggestion-bubble" style="margin-bottom:1.25rem">🤖 <strong>AI Recommendation:</strong> Revise <em>Newton's Laws numericals</em>. Focus on <strong>F=ma applications</strong> and <strong>momentum problems</strong>.</div>` : ''}
    <div class="result-actions">
      <button class="btn-retry" onclick="retryQuiz()">🔄 Try Again</button>
      <a href="#notes" class="btn-study">📚 Study Notes</a>
    </div>`;
}
function retryQuiz() { quizResult.classList.add('hidden'); quizStart.classList.remove('hidden'); }
window.retryQuiz = retryQuiz;

// ── SCROLL ANIMATIONS ──────────────────────────────────────
const fadeEls = document.querySelectorAll('.feature-card,.testimonial-card,.future-card,.plan-day,.subject-chapter,.analytics-card');
const fadeObs = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) { e.target.style.opacity = '0'; e.target.style.transform = 'translateY(24px)'; setTimeout(() => { e.target.style.transition = 'opacity .5s ease,transform .5s ease'; e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; }, 80); fadeObs.unobserve(e.target); } }); }, { threshold: 0.1 });
fadeEls.forEach(el => { el.style.opacity = '0'; fadeObs.observe(el); });

// ── ACTIVE NAV ─────────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => { let cur = ''; sections.forEach(s => { if (window.scrollY >= s.offsetTop - 140) cur = s.id; }); document.querySelectorAll('.nav-links a').forEach(a => { a.style.color = a.getAttribute('href') === `#${cur}` ? 'var(--primary-light)' : ''; }); }, { passive: true });
