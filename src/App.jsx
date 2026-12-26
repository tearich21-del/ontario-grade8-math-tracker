import React, { useState, useEffect } from 'react';
import {
  Calculator,
  PlusCircle,
  CalendarRange,
  CheckSquare,
  Users,
  Lightbulb,
  ListChecks,
  UserCheck,
  UserPlus,
  Info,
  CheckCircle2,
  Sparkles,
  ClipboardX,
  Compass,
} from 'lucide-react';

const MASTER_EXPECTATIONS = [
  // STRAND B: NUMBER
  { code: 'B1.1', strand: 'Number', name: 'Scientific Notation', desc: 'Expresses large (>10^4) and small (<10^-1) numbers in scientific notation.' },
  { code: 'B1.2', strand: 'Number', name: 'Rational vs. Irrational', desc: 'Categorizes real numbers into rational and irrational numbers, and orders on a number line.' },
  { code: 'B1.3', strand: 'Number', name: 'Non-Perfect Square Roots', desc: 'Estimates non-perfect square roots to the nearest tenth without a calculator.' },
  { code: 'B1.4', strand: 'Number', name: 'Flexible Percents', desc: 'Converts flexibly between fractions, decimals, and percents (>100% and <1%).' },
  { code: 'B2.1', strand: 'Number', name: 'Order of Operations', desc: 'Applies BEDMAS to multi-step expressions with integers, fractions, and exponents.' },
  { code: 'B2.2', strand: 'Number', name: 'Square Roots Recall', desc: 'Recalls perfect squares up to 144 and their square roots from memory.' },
  { code: 'B2.3', strand: 'Number', name: 'Mental Powers of 10', desc: 'Multiplies and divides decimals/integers by powers of 10 mentally.' },
  { code: 'B2.4', strand: 'Number', name: 'Integer Add / Subtract', desc: 'Adds and subtracts integers flexibly in multi-step real-world problems.' },
  { code: 'B2.5', strand: 'Number', name: 'Fraction Add / Subtract', desc: 'Adds and subtracts positive/negative fractions and mixed numbers.' },
  { code: 'B2.6', strand: 'Number', name: 'Fraction Multiply / Divide', desc: 'Multiplies and divides fractions and mixed numbers using tools and algorithms.' },
  { code: 'B2.7', strand: 'Number', name: 'Integer Multiply / Divide', desc: 'Multiplies and divides integers using array models, zero pairs, and sign rules.' },
  { code: 'B2.8', strand: 'Number', name: 'Proportions & Rates', desc: 'Solves scale drawings, unit rates, and proportional relationships.' },

  // STRAND C: ALGEBRA
  { code: 'C1.1', strand: 'Algebra', name: 'Linear Patterning', desc: 'Compares growing and shrinking linear patterns using rate of change and initial value.' },
  { code: 'C1.2', strand: 'Algebra', name: 'Multi-Representations', desc: 'Translates between pattern rules, tables, graphs (4 quadrants), and y = mx + b.' },
  { code: 'C1.3', strand: 'Algebra', name: 'Pattern Unknowns', desc: 'Extends patterns with rational numbers and solves for unknown terms.' },
  { code: 'C2.1', strand: 'Algebra', name: 'Monomial & Binomial Ops', desc: 'Adds/subtracts linear monomials and binomials with integer coefficients.' },
  { code: 'C2.2', strand: 'Algebra', name: 'Evaluating Expressions', desc: 'Substitutes rational numbers into algebraic expressions and simplifies.' },
  { code: 'C2.3', strand: 'Algebra', name: 'Multi-Step Equations', desc: 'Solves equations with distribution, integer coefficients, and decimal constants.' },
  { code: 'C2.4', strand: 'Algebra', name: 'Linear Inequalities', desc: 'Solves linear inequalities with sign flip rules and graphs on a number line.' },
  { code: 'C3.1', strand: 'Algebra', name: 'Advanced Coding', desc: 'Writes code using subroutines, parameters, and nested conditional structures.' },
  { code: 'C3.2', strand: 'Algebra', name: 'Code Debugging & Math', desc: 'Alters and debugs code to dynamically model linear equations and geometry.' },
  { code: 'C4.1', strand: 'Algebra', name: 'Mathematical Modelling', desc: 'Applies the 4-step modelling process to real-life mathematical scenarios.' },

  // STRAND D: DATA
  { code: 'D1.1', strand: 'Data', name: '1 vs 2-Variable Data', desc: 'Distinguishes between 1-variable (distribution) and 2-variable (relationships) data.' },
  { code: 'D1.2', strand: 'Data', name: 'Continuous Data Collection', desc: 'Collects continuous data through measurement to answer real-life questions.' },
  { code: 'D1.3', strand: 'Data', name: 'Scatter Plots & Line of Best Fit', desc: 'Plots continuous 2-variable scatter plots and fits an accurate line of best fit.' },
  { code: 'D1.4', strand: 'Data', name: 'Infographics & Storytelling', desc: 'Constructs infographics using data from various sources to tell a clear story.' },
  { code: 'D1.5', strand: 'Data', name: 'Interpolation / Extrapolation', desc: 'Makes predictions by reading values within and beyond scatter plot data points.' },
  { code: 'D1.6', strand: 'Data', name: 'Data Bias & Causation', desc: 'Identifies sampling bias, misleading graphs, and correlation vs. causation.' },
  { code: 'D2.1', strand: 'Data', name: 'Compound Probability', desc: 'Determines theoretical probability of multiple independent/dependent events.' },
  { code: 'D2.2', strand: 'Data', name: 'Theoretical vs Experimental', desc: 'Compares theoretical probability with experimental trial results.' },

  // STRAND E: SPATIAL SENSE
  { code: 'E1.1', strand: 'Spatial', name: '3D Views & Isometric', desc: 'Draws top, front, side views and isometric representations of 3D objects.' },
  { code: 'E1.2', strand: 'Spatial', name: '4-Quadrant Transformations', desc: 'Performs translations, reflections, rotations, and dilations in 4 quadrants.' },
  { code: 'E1.3', strand: 'Spatial', name: 'Pythagorean Theorem', desc: 'Proves and calculates missing hypotenuse/legs using a^2 + b^2 = c^2.' },
  { code: 'E2.1', strand: 'Spatial', name: 'Surface Area of Prisms/Cylinders', desc: 'Calculates SA of right prisms and cylinders using net decompositions.' },
  { code: 'E2.2', strand: 'Spatial', name: 'Volume of Prisms/Cylinders', desc: 'Calculates volume of right prisms and cylinders using V = Base Area * height.' },
  { code: 'E2.3', strand: 'Spatial', name: 'Right Pyramids SA & Volume', desc: 'Calculates surface area and volume of right pyramids.' },
  { code: 'E2.4', strand: 'Spatial', name: 'Metric System Conversions', desc: 'Converts between units of volume (cm^3), capacity (mL/L), and mass (g/kg).' },

  // STRAND F & A: FINANCIAL & SEL
  { code: 'F1.1', strand: 'Financial', name: 'Simple vs Compound Interest', desc: 'Calculates simple interest (I=PRT) and compares with compound growth curves.' },
  { code: 'F1.2', strand: 'Financial', name: 'Financial Goal Planning', desc: 'Identifies factors affecting long-term financial plans (inflation, rates).' },
  { code: 'F1.3', strand: 'Financial', name: 'Personal Budgeting', desc: 'Creates and balances a personal budget with fixed/variable costs and savings.' },
  { code: 'F1.4', strand: 'Financial', name: 'Methods of Acquisition', desc: 'Compares cash, leasing, renting, and buying on credit.' },
  { code: 'F1.5', strand: 'Financial', name: 'Borrowing Costs', desc: 'Calculates total cost of borrowing accounting for fees and interest rates.' },
  { code: 'F1.6', strand: 'Financial', name: 'Unit Price & Best Value', desc: 'Compares unit prices ($/100g) across packaging to determine best value.' },
  { code: 'A1.1', strand: 'SEL', name: 'SEL & Mathematical Processes', desc: 'Applies positive identity, persistence, and mathematical processes in learning.' },
];

const INITIAL_DATA = {
  activeClassId: 'cls_1',
  classes: [
    {
      id: 'cls_1',
      name: 'Grade 8A Math',
      students: [
        { id: 'st_1', name: 'Aria Chen' },
        { id: 'st_2', name: 'Marcus Vance' },
        { id: 'st_3', name: 'Sofia Rodriguez' },
        { id: 'st_4', name: 'Liam Taylor' },
        { id: 'st_5', name: 'Ethan Patel' },
      ],
      planner: {
        'Term 1': ['B1.2', 'B2.4', 'B2.7', 'C2.1', 'C2.3'],
        'Term 2': ['B1.1', 'B2.5', 'B2.6', 'C1.2', 'C2.4', 'E1.3'],
        'Term 3': ['B2.8', 'D1.3', 'E2.1', 'E2.2', 'F1.1', 'F1.3'],
      },
      assessments: {
        'Term 1': {
          st_1: { 'B2.4': { k: 3.5, a: 3.8 }, 'C2.3': { k: 3.0, a: 3.2 } },
          st_2: { 'B2.4': { k: 1.5, a: 1.8 }, 'C2.3': { k: 1.2, a: 1.5 } },
          st_3: { 'B2.4': { k: 2.0, a: 2.2 }, 'C2.3': { k: 2.1, a: 2.0 } },
          st_4: { 'B2.4': { k: 2.2, a: 2.5 }, 'C2.3': { k: 1.8, a: 2.1 } },
          st_5: { 'B2.4': { k: 4.0, a: 4.0 }, 'C2.3': { k: 3.8, a: 3.9 } },
        },
        'Term 2': {},
        'Term 3': {},
      },
    },
  ],
};

const STORAGE_KEY = 'ontarioMath8_appData';
const STRANDS = ['Number', 'Algebra', 'Data', 'Spatial', 'Financial', 'SEL'];
const TERMS = ['Term 1', 'Term 2', 'Term 3'];

function calculateComposite(k, a) {
  if ((k === '' || k == null) && (a === '' || a == null)) return null;
  const kVal = parseFloat(k) || 0;
  const aVal = parseFloat(a) || 0;
  return 0.4 * kVal + 0.6 * aVal;
}

function LevelBadge({ score }) {
  if (score === null || isNaN(score)) {
    return <span className="text-slate-400 text-xs">—</span>;
  }
  if (score < 2.0) {
    return (
      <span className="px-2 py-0.5 rounded text-xs font-bold bg-red-100 text-red-800 border border-red-400">
        L1 ({score.toFixed(1)})
      </span>
    );
  }
  if (score < 3.0) {
    return (
      <span className="px-2 py-0.5 rounded text-xs font-bold bg-amber-100 text-amber-800 border border-amber-400">
        L2 ({score.toFixed(1)})
      </span>
    );
  }
  if (score <= 3.6) {
    return (
      <span className="px-2 py-0.5 rounded text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-400">
        L3 ({score.toFixed(1)})
      </span>
    );
  }
  return (
    <span className="px-2 py-0.5 rounded text-xs font-bold bg-blue-100 text-blue-800 border border-blue-400">
      L4 ({score.toFixed(1)})
    </span>
  );
}

export default function App() {
  const [appData, setAppData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_DATA;
    } catch {
      return INITIAL_DATA;
    }
  });
  const [activeTab, setActiveTab] = useState('planner');
  const [plannerTerm, setPlannerTerm] = useState('Term 1');
  const [assessTerm, setAssessTerm] = useState('Term 1');
  const [groupTerm, setGroupTerm] = useState('Term 1');
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  }, [appData]);

  const activeClass =
    appData.classes.find((c) => c.id === appData.activeClassId) || appData.classes[0];

  useEffect(() => {
    if (
      activeClass?.students?.length > 0 &&
      !activeClass.students.some((s) => s.id === selectedStudentId)
    ) {
      setSelectedStudentId(activeClass.students[0].id);
    }
  }, [activeClass, selectedStudentId]);

  const switchClass = (classId) => {
    setAppData((prev) => ({ ...prev, activeClassId: classId }));
  };

  const handleAddClass = () => {
    const name = window.prompt('Enter new Class Name (e.g., Grade 8B Math):');
    if (!name || !name.trim()) return;
    const newCls = {
      id: `cls_${Date.now()}`,
      name: name.trim(),
      students: [
        { id: `st_${Date.now()}_1`, name: 'Sample Student A' },
        { id: `st_${Date.now()}_2`, name: 'Sample Student B' },
      ],
      planner: { 'Term 1': ['B1.2', 'C2.3'], 'Term 2': [], 'Term 3': [] },
      assessments: { 'Term 1': {}, 'Term 2': {}, 'Term 3': {} },
    };
    setAppData((prev) => ({
      ...prev,
      activeClassId: newCls.id,
      classes: [...prev.classes, newCls],
    }));
  };

  const handleAddStudent = () => {
    const name = window.prompt('Enter Student Full Name:');
    if (!name || !name.trim()) return;
    const newStudent = { id: `st_${Date.now()}`, name: name.trim() };
    setAppData((prev) => ({
      ...prev,
      classes: prev.classes.map((c) =>
        c.id === activeClass.id ? { ...c, students: [...c.students, newStudent] } : c
      ),
    }));
    setSelectedStudentId(newStudent.id);
  };

  const togglePlannerExp = (term, code) => {
    setAppData((prev) => ({
      ...prev,
      classes: prev.classes.map((c) => {
        if (c.id !== activeClass.id) return c;
        const current = c.planner[term] || [];
        const updated = current.includes(code)
          ? current.filter((item) => item !== code)
          : [...current, code];
        return { ...c, planner: { ...c.planner, [term]: updated } };
      }),
    }));
  };

  const updateScore = (term, studentId, expCode, dim, value) => {
    setAppData((prev) => ({
      ...prev,
      classes: prev.classes.map((c) => {
        if (c.id !== activeClass.id) return c;
        const termData = c.assessments[term] || {};
        const studentData = termData[studentId] || {};
        const expData = studentData[expCode] || { k: '', a: '' };
        return {
          ...c,
          assessments: {
            ...c.assessments,
            [term]: {
              ...termData,
              [studentId]: {
                ...studentData,
                [expCode]: { ...expData, [dim]: value },
              },
            },
          },
        };
      }),
    }));
  };

  // Build automated groups of 3-5 students for groupTerm
  const buildGroups = () => {
    const selectedExps = activeClass.planner[groupTerm] || [];
    const termAss = activeClass.assessments[groupTerm] || {};
    const groups = [];

    selectedExps.forEach((code) => {
      const exp = MASTER_EXPECTATIONS.find((e) => e.code === code);
      const targetStudents = [];

      activeClass.students.forEach((st) => {
        const stScore = termAss[st.id]?.[code];
        if (!stScore) return;
        const comp = calculateComposite(stScore.k, stScore.a);
        if (comp !== null && comp < 3.0) {
          targetStudents.push({
            name: st.name,
            score: comp,
            level: comp < 2.0 ? 'Red' : 'Yellow',
          });
        }
      });

      for (let i = 0; i < targetStudents.length; i += 5) {
        groups.push({
          code,
          expName: exp ? exp.name : code,
          students: targetStudents.slice(i, i + 5),
        });
      }
    });

    return groups;
  };

  // Build HIIP diagnostic for selectedStudentId
  const selectedStudent = activeClass.students.find((s) => s.id === selectedStudentId);
  const studentGaps = [];
  if (selectedStudent) {
    TERMS.forEach((term) => {
      const stAss = activeClass.assessments[term]?.[selectedStudent.id] || {};
      Object.keys(stAss).forEach((code) => {
        const comp = calculateComposite(stAss[code].k, stAss[code].a);
        if (comp !== null) {
          studentGaps.push({
            term,
            code,
            k: parseFloat(stAss[code].k) || 0,
            a: parseFloat(stAss[code].a) || 0,
            comp,
          });
        }
      });
    });
    studentGaps.sort((x, y) => x.comp - y.comp);
  }
  const lowestGap = studentGaps[0] || null;
  const lowestExp = lowestGap
    ? MASTER_EXPECTATIONS.find((e) => e.code === lowestGap.code)
    : null;

  const tabs = [
    { id: 'planner', label: '1. Term Curriculum Planner', icon: CalendarRange },
    { id: 'assessment', label: '2. Student Evaluation', icon: CheckSquare },
    { id: 'grouping', label: '3. Automated Small Groups (3-5)', icon: Users },
    { id: 'hiip', label: '4. HIIP & Process Advisories', icon: Lightbulb },
  ];

  const plannerActiveList = activeClass.planner[plannerTerm] || [];
  const assessSelectedExps = activeClass.planner[assessTerm] || [];
  const groups = buildGroups();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header */}
      <header className="bg-indigo-900 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-700 p-2 rounded-lg flex items-center justify-center w-12 h-12 overflow-hidden">
              {!logoError ? (
                <img
                  src="/logo.png"
                  alt="App logo"
                  className="w-10 h-10 object-contain"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <Calculator className="w-7 h-7 text-amber-400" />
              )}
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">
                Ontario Grade 8 Math Assessment App
              </h1>
              <p className="text-xs text-indigo-200">
                Look-Fors • HIIP Interventions • Mathematical Processes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div>
              <label className="block text-xs text-indigo-200 font-medium mb-0.5">
                Active Class:
              </label>
              <select
                value={activeClass.id}
                onChange={(e) => switchClass(e.target.value)}
                className="bg-indigo-800 text-white text-sm rounded px-3 py-1.5 border border-indigo-600 focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                {appData.classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={handleAddClass}
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold text-xs px-3 py-2 rounded flex items-center gap-1 shadow transition"
            >
              <PlusCircle className="w-4 h-4" /> New Class
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 flex space-x-6 text-sm font-medium overflow-x-auto">
          {tabs.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`py-3.5 px-1 flex items-center gap-2 whitespace-nowrap border-b-[3px] transition ${
                  isActive
                    ? 'border-blue-600 text-blue-700 font-semibold'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" /> {label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* TAB 1: PLANNER */}
        {activeTab === 'planner' && (
          <section className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <ListChecks className="text-indigo-600 w-5 h-5" /> Term Expectations Scope &amp; Sequence
                </h2>
                <p className="text-sm text-slate-500">
                  Pre-select which Grade 8 &quot;Look-For&quot; expectations you are target teaching this term.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <label className="text-sm font-semibold text-slate-700">Select Term:</label>
                <select
                  value={plannerTerm}
                  onChange={(e) => setPlannerTerm(e.target.value)}
                  className="bg-slate-100 border border-slate-300 rounded-lg px-4 py-2 font-bold text-indigo-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {TERMS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {STRANDS.map((strand) => {
                const exps = MASTER_EXPECTATIONS.filter((e) => e.strand === strand);
                const coveredCount = exps.filter((e) => plannerActiveList.includes(e.code)).length;
                return (
                  <div
                    key={strand}
                    className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm"
                  >
                    <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-100">
                      <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" /> Strand: {strand}
                      </h3>
                      <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-semibold">
                        {coveredCount} Covered
                      </span>
                    </div>
                    <div className="space-y-2 max-h-60 overflow-y-auto text-xs">
                      {exps.map((e) => (
                        <label
                          key={e.code}
                          className="flex items-start gap-2.5 p-2 rounded hover:bg-slate-50 cursor-pointer border border-transparent hover:border-slate-200 transition"
                        >
                          <input
                            type="checkbox"
                            checked={plannerActiveList.includes(e.code)}
                            onChange={() => togglePlannerExp(plannerTerm, e.code)}
                            className="mt-0.5 rounded text-indigo-600 focus:ring-indigo-500"
                          />
                          <div>
                            <span className="font-bold text-indigo-900">
                              {e.code} - {e.name}
                            </span>
                            <p className="text-slate-500 text-[11px] leading-snug">{e.desc}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 2: ASSESSMENT MATRIX */}
        {activeTab === 'assessment' && (
          <section className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <UserCheck className="text-indigo-600 w-5 h-5" /> Look-Fors Scoring Matrix
                </h2>
                <p className="text-sm text-slate-500">
                  Assess Knowledge (K) and Application (A) on a 1.0–4.0 scale. Composite = 0.4K + 0.6A.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={assessTerm}
                  onChange={(e) => setAssessTerm(e.target.value)}
                  className="bg-slate-100 border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-800"
                >
                  {TERMS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <button
                  onClick={handleAddStudent}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 py-1.5 rounded-lg font-medium flex items-center gap-1"
                >
                  <UserPlus className="w-3.5 h-3.5" /> Add Student
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-medium">
              <div className="p-2.5 rounded-lg bg-red-100 text-red-800 border border-red-400 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-600" />
                <div>
                  <strong>Level 1 (1.0-1.9):</strong> Tier 3 Intensive
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-amber-100 text-amber-800 border border-amber-400 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <div>
                  <strong>Level 2 (2.0-2.9):</strong> Tier 2 Targeted
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-400 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-600" />
                <div>
                  <strong>Level 3 (3.0-3.6):</strong> Tier 1 Core On-Track
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-blue-100 text-blue-800 border border-blue-400 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-600" />
                <div>
                  <strong>Level 4 (3.7-4.0):</strong> Tier 1 Mastery
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
              {assessSelectedExps.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-sm">
                  <Info className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                  No expectations pre-selected for <strong>{assessTerm}</strong>.
                  <br />
                  Please select target expectations in the <strong>Term Curriculum Planner</strong> tab first.
                </div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-xs font-bold text-slate-700">
                      <th className="p-3 sticky left-0 bg-slate-100 z-10 w-48 shadow-sm">
                        Student Name
                      </th>
                      {assessSelectedExps.map((code) => {
                        const exp = MASTER_EXPECTATIONS.find((e) => e.code === code);
                        return (
                          <th
                            key={code}
                            className="p-3 text-center border-l border-slate-200 min-w-[140px]"
                          >
                            <div className="text-indigo-900">{code}</div>
                            <div className="text-[10px] text-slate-500 font-normal truncate max-w-[130px] mx-auto">
                              {exp ? exp.name : ''}
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs">
                    {activeClass.students.map((st) => {
                      const stAss = activeClass.assessments[assessTerm]?.[st.id] || {};
                      return (
                        <tr key={st.id} className="hover:bg-slate-50">
                          <td className="p-3 font-semibold text-slate-900 sticky left-0 bg-white shadow-sm">
                            {st.name}
                          </td>
                          {assessSelectedExps.map((code) => {
                            const scoreData = stAss[code] || { k: '', a: '' };
                            const comp = calculateComposite(scoreData.k, scoreData.a);
                            return (
                              <td
                                key={code}
                                className="p-2 border-l border-slate-200 text-center bg-white"
                              >
                                <div className="flex items-center justify-center gap-1 mb-1">
                                  <span className="text-[10px] font-bold text-slate-400">K:</span>
                                  <input
                                    type="number"
                                    min="1"
                                    max="4"
                                    step="0.1"
                                    value={scoreData.k ?? ''}
                                    onChange={(e) =>
                                      updateScore(assessTerm, st.id, code, 'k', e.target.value)
                                    }
                                    className="w-12 text-center bg-slate-50 border border-slate-300 rounded text-xs py-0.5 focus:ring-1 focus:ring-indigo-500"
                                  />
                                  <span className="text-[10px] font-bold text-slate-400 ml-1">
                                    A:
                                  </span>
                                  <input
                                    type="number"
                                    min="1"
                                    max="4"
                                    step="0.1"
                                    value={scoreData.a ?? ''}
                                    onChange={(e) =>
                                      updateScore(assessTerm, st.id, code, 'a', e.target.value)
                                    }
                                    className="w-12 text-center bg-slate-50 border border-slate-300 rounded text-xs py-0.5 focus:ring-1 focus:ring-indigo-500"
                                  />
                                </div>
                                <div className="mt-1">
                                  <LevelBadge score={comp} />
                                </div>
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </section>
        )}

        {/* TAB 3: AUTOMATED SMALL GROUPS */}
        {activeTab === 'grouping' && (
          <section className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Users className="text-indigo-600 w-5 h-5" /> Automated Guided Math Groups (3–5 Students)
                </h2>
                <p className="text-sm text-slate-500">
                  Clusters students with shared Tier 2 (Yellow) and Tier 3 (Red) learning gaps on specific expectations.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <label className="text-xs font-semibold text-slate-700">Term:</label>
                <select
                  value={groupTerm}
                  onChange={(e) => setGroupTerm(e.target.value)}
                  className="bg-slate-100 border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-semibold"
                >
                  {TERMS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {groups.length === 0 ? (
                <div className="col-span-1 md:col-span-2 bg-white p-8 rounded-xl border border-slate-200 text-center text-slate-500">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                  <h3 className="font-bold text-slate-800 text-base">
                    No Tier 2/3 Intervention Groups Needed
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    All assessed students for <strong>{groupTerm}</strong> are performing at Tier 1 (Level 3 or 4) across covered expectations!
                  </p>
                </div>
              ) : (
                groups.map((g, idx) => (
                  <div
                    key={`${g.code}-${idx}`}
                    className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <span className="bg-indigo-100 text-indigo-800 font-bold text-xs px-2.5 py-1 rounded-md">
                            Group {idx + 1}
                          </span>
                          <h3 className="font-bold text-slate-900 text-sm mt-2">
                            {g.code}: {g.expName}
                          </h3>
                        </div>
                        <span className="text-xs bg-amber-50 text-amber-700 font-semibold px-2 py-0.5 rounded border border-amber-200">
                          {g.students.length} Students
                        </span>
                      </div>

                      <div className="space-y-2 mb-4">
                        {g.students.map((s) => (
                          <div
                            key={s.name}
                            className={`flex justify-between items-center p-2 rounded text-xs ${
                              s.level === 'Red'
                                ? 'bg-red-100 text-red-800 border border-red-400'
                                : 'bg-amber-100 text-amber-800 border border-amber-400'
                            }`}
                          >
                            <span className="font-semibold">{s.name}</span>
                            <span className="font-bold">
                              {s.score.toFixed(1)} ({s.level === 'Red' ? 'Tier 3' : 'Tier 2'})
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs space-y-1">
                      <strong className="text-indigo-900 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" /> High-Impact Focus:
                      </strong>
                      <p className="text-slate-600 text-[11px] leading-tight">
                        Facilitate a 10-min guided task at Vertical Non-Permanent Surfaces (VNPS) using concrete tools and targeted questioning.
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {/* TAB 4: HIIP & PROCESS ADVISORIES */}
        {activeTab === 'hiip' && (
          <section className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="text-indigo-600 w-5 h-5" /> High-Impact Practices &amp; Process Coaching Engine
                </h2>
                <p className="text-sm text-slate-500">
                  Select a student to generate custom Ontario HIIP strategies and Mathematical Processes coaching prompts.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <label className="text-xs font-semibold text-slate-700">Student:</label>
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="bg-slate-100 border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-semibold text-indigo-900"
                >
                  {activeClass.students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {!selectedStudent || !lowestGap ? (
              <div className="bg-white p-6 rounded-xl border border-slate-200 text-center text-slate-500 text-sm">
                <ClipboardX className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                No evaluations recorded yet for <strong>{selectedStudent?.name || 'this student'}</strong>. Enter scores in the <strong>Student Evaluation</strong> tab to generate custom HIIP advisories.
              </div>
            ) : (
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-5">
                <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                  <div>
                    <span className="text-xs text-indigo-600 font-bold uppercase tracking-wider">
                      Individual Diagnostic Report
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">{selectedStudent.name}</h3>
                  </div>
                  <LevelBadge score={lowestGap.comp} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <span className="text-xs font-bold text-slate-500 uppercase">
                      Target Need Area
                    </span>
                    <div className="text-sm font-bold text-indigo-900 mt-1">
                      {lowestGap.code} - {lowestExp?.name || ''} ({lowestGap.term})
                    </div>
                    <div className="text-xs text-slate-600 mt-1">
                      Knowledge (K): <strong>{lowestGap.k.toFixed(1)}</strong> | Application (A):{' '}
                      <strong>{lowestGap.a.toFixed(1)}</strong>
                    </div>
                  </div>

                  <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
                    <span className="text-xs font-bold text-indigo-700 uppercase">
                      Intervention Level
                    </span>
                    <div className="text-sm font-bold text-indigo-900 mt-1">
                      {lowestGap.comp < 2.0
                        ? 'Tier 3 Intensive Intervention'
                        : lowestGap.comp < 3.0
                        ? 'Tier 2 Targeted Guided Math'
                        : 'Tier 1 Core On-Track'}
                    </div>
                    <div className="text-xs text-indigo-700 mt-1">
                      Composite Score: {lowestGap.comp.toFixed(2)} / 4.0
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50/60 p-4 rounded-lg border border-amber-200">
                  <h4 className="font-bold text-amber-900 text-sm flex items-center gap-2 mb-2">
                    <Lightbulb className="w-4 h-4 text-amber-600" /> High-Impact Instructional Practice Recommendation
                  </h4>
                  <p className="text-xs text-amber-950 leading-relaxed">
                    {lowestGap.k < 2.5 && lowestGap.a >= lowestGap.k ? (
                      <>
                        <strong>Direct Instruction &amp; Tools/Representations:</strong> Target explicit mini-lessons on core mathematical definitions and rules. Utilize concrete manipulatives (e.g., algebra tiles, integer counters) before abstract computation.
                      </>
                    ) : lowestGap.a < 2.5 ? (
                      <>
                        <strong>Problem-Solving Tasks &amp; Experiences / Small-Group Instruction:</strong> Engage in rich, open-ended context tasks. Facilitate guided math small groups at Vertical Non-Permanent Surfaces (VNPS) with peer problem-solving.
                      </>
                    ) : (
                      <>
                        <strong>Deliberate Practice &amp; Spiralling:</strong> Integrate spaced, interleaved practice warm-ups across the term to consolidate fluency and problem-solving flexibility.
                      </>
                    )}
                  </p>
                </div>

                <div className="bg-blue-50/60 p-4 rounded-lg border border-blue-200">
                  <h4 className="font-bold text-blue-900 text-sm flex items-center gap-2 mb-2">
                    <Compass className="w-4 h-4 text-blue-600" /> Reinforcing Ontario Mathematical Processes
                  </h4>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-700">
                    <li>
                      <strong>Selecting Tools &amp; Strategies:</strong> Provide physical and digital representations (e.g., balance scales, graph generators) to ground abstract concepts in concrete form.
                    </li>
                    <li>
                      <strong>Representing &amp; Communicating:</strong> Prompt {selectedStudent.name}:{' '}
                      <em>&quot;Can you explain your thinking step-by-step or draw a diagram representing this problem?&quot;</em>
                    </li>
                    <li>
                      <strong>Reflecting &amp; Reasoning:</strong> Ask:{' '}
                      <em>&quot;Does your answer make sense in the context of the problem? How can you double-check your result?&quot;</em>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
