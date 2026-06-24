/* ============================================================
   Shared JS for Claude's Statistics course.
   - STATS_CHAPTERS: single source of truth for chapter metadata
     (used by both the index landing page and the sticky nav).
   - injectNav(): builds the sticky Back / Prev / Next bar on every
     chapter page from <body data-chapter="N">.
   - renderIndex(): builds the colour-coded chapter grid on index.html.
   ============================================================ */

const STATS_CHAPTERS = [
  {n:1,  part:'I',  icon:'📋', title:'Statistical Attributes & Variables', desc:'Populations, scales (nominal/ordinal/cardinal), frequencies, the empirical CDF, and histograms with unequal classes.'},
  {n:2,  part:'I',  icon:'📏', title:'Measures of Location & Dispersion',  desc:'Mean (AM/GM/HM), variance & Steiner, coefficient of variation, median, quantiles, box plots.'},
  {n:3,  part:'I',  icon:'🧩', title:'Two-Dimensional Distributions',      desc:'Contingency tables, marginal/conditional distributions, independence, covariance, correlation, Spearman.'},
  {n:4,  part:'I',  icon:'📈', title:'Linear Regression',                  desc:'Least squares, normal equations, R², variance decomposition, and nonlinear (log/semi-log/quadratic) models.'},
  {n:5,  part:'II', icon:'🔢', title:'Combinatorics & Counting',          desc:'Factorials, binomial coefficients, the product rule, permutations, variations, combinations.'},
  {n:6,  part:'II', icon:'🎲', title:'Fundamentals of Probability',       desc:'Events, Kolmogorov’s axioms, conditional probability, independence, total probability, Bayes.'},
  {n:7,  part:'II', icon:'🎯', title:'Random Variables (1D)',             desc:'Distributions, expectation, variance, standardization, Chebyshev, moments, quantiles.'},
  {n:8,  part:'II', icon:'🧮', title:'Multidimensional Random Variables', desc:'Joint/marginal/conditional, independence, covariance/correlation, sums, the √n-law.'},
  {n:9,  part:'II', icon:'🔔', title:'Special Distributions',             desc:'Uniform, Bernoulli, binomial and the normal distribution; standardizing to the z-table.'},
  {n:10, part:'II', icon:'🌐', title:'Limit Theorems',                    desc:'Law of large numbers, the central limit theorem, de Moivre–Laplace, normal approximation.'},
  {n:11, part:'III',icon:'📍', title:'Point Estimators',                  desc:'Unbiasedness, efficiency, the n−1 correction, consistency, MSE = variance + bias².'},
  {n:12, part:'III',icon:'📐', title:'Interval Estimators',               desc:'Confidence intervals for μ and σ²; the χ² and Student-t distributions.'},
  {n:13, part:'III',icon:'⚖️', title:'Statistical Testing',               desc:'Gauss test, t-test, χ²-test, correlation test; Type 1/2 errors and one/two-sided tests.'},
];

const STATS_PARTS = {
  I:  {label:'Part I · Descriptive Statistics',  accent:'#b8860b'},
  II: {label:'Part II · Probability Theory',     accent:'#0e7c66'},
  III:{label:'Part III · Inferential Statistics',accent:'#6d28d9'},
};

const pad2 = k => String(k).padStart(2,'0');

/* ---- Sticky nav on each chapter page ------------------------- */
function injectNav(){
  const b = document.body;
  const n = +b.dataset.chapter;
  if(!n) return;                                  // not a chapter page
  const c = STATS_CHAPTERS.find(x => x.n === n);
  if(c && !b.dataset.part) b.dataset.part = c.part;   // backfill accent
  const link = k => `../Chapter${pad2(k)}/Ch${pad2(k)}_interactive.html`;
  const prev = STATS_CHAPTERS.find(x => x.n === n-1);
  const next = STATS_CHAPTERS.find(x => x.n === n+1);
  const nav = document.createElement('nav');
  nav.className = 'site-nav';
  nav.innerHTML =
    `<a class="home" href="../index.html">☰ All chapters</a>` +
    `<span class="cur"><span class="badge">Ch ${n}</span>${c ? c.icon+' '+c.title : ''}</span>` +
    `<span class="spacer"></span>` +
    (prev ? `<a href="${link(prev.n)}" title="${prev.title}">‹ Ch ${prev.n}</a>` : `<span class="disabled">‹ Ch</span>`) +
    (next ? `<a href="${link(next.n)}" title="${next.title}">Ch ${next.n} ›</a>` : `<span class="disabled">Ch ›</span>`);
  b.insertBefore(nav, b.firstChild);
}

/* ---- Colour-coded grid on the index landing page ------------- */
function renderIndex(){
  const grid = document.getElementById('grid');
  // Only the landing page should build the card grid. Chapter pages
  // set data-chapter (index.html does not); guarding on it prevents
  // the id="grid" collision with Chapter06's <canvas id="grid">.
  if(!grid || document.body.dataset.chapter) return;
  let html = '', lastPart = '';
  STATS_CHAPTERS.forEach(c => {
    if(c.part !== lastPart){
      const p = STATS_PARTS[c.part];
      html += `<div class="part-label" style="color:${p.accent}">${p.label}</div>`;
      lastPart = c.part;
    }
    const accent = STATS_PARTS[c.part].accent;
    const dir = `Chapter${pad2(c.n)}`, stem = `Ch${pad2(c.n)}`;
    html += `<div class="card" style="border-top-color:${accent}">
      <h3><span class="num" style="background:${accent}">Ch ${c.n}</span><span class="ico">${c.icon}</span> ${c.title}</h3>
      <div class="desc">${c.desc}</div>
      <div class="links">
        <a class="app" style="color:${accent}" href="${dir}/${stem}_interactive.html">⚙ Open app</a>
        <a class="pdf" href="${dir}/${stem}_StudyGuide.pdf">📄 Read PDF</a>
      </div>
    </div>`;
  });
  grid.innerHTML = html;
}

/* ---- Self-check reveal blocks (SHARED UI CONTRACT) ----------- */
/* One delegated listener for every <button class="reveal" data-reveal>.
   On click it finds the sibling .answer, toggles "show", and swaps the
   button label between "Show answer" and "Hide answer". Works for any
   number of .selfcheck blocks a chapter page adds. */
function wireReveals(){
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-reveal]');
    if(!btn) return;
    const answer = btn.parentElement.querySelector('.answer');
    if(!answer) return;
    const shown = answer.classList.toggle('show');
    btn.textContent = shown ? 'Hide answer' : 'Show answer';
  });
}

/* ---- KaTeX math rendering (SHARED) --------------------------- */
/* Each chapter page loads KaTeX (katex.min.js + auto-render) in its
   <head> with defer, so the globals are ready by DOMContentLoaded.
   renderAll() typesets \(...\) inline and \[...\] display math across
   the page, then builds a KaTeX-rendered popup for every .gloss. */
const KMATH_DELIMS = [
  {left:'\\[', right:'\\]', display:true},
  {left:'\\(', right:'\\)', display:false},
];
function renderAll(){
  if(typeof window.renderMathInElement !== 'function') return;   // KaTeX absent (e.g. offline w/o bundle)
  const opts = {delimiters:KMATH_DELIMS, throwOnError:false, ignoredClasses:['gloss-pop']};
  try{ renderMathInElement(document.body, opts); }catch(e){}
  wireGlosses(opts);
}
/* Turn each .gloss[data-tip] into a small DOM popup whose (LaTeX) tooltip
   text is KaTeX-rendered — replaces the old CSS attr(data-tip) tooltip so
   tooltips can show real typeset math. */
function wireGlosses(opts){
  opts = opts || {delimiters:KMATH_DELIMS, throwOnError:false};
  document.querySelectorAll('.gloss[data-tip]').forEach(g => {
    if(g.querySelector('.gloss-pop')) return;            // already wired
    const pop = document.createElement('span');
    pop.className = 'gloss-pop';
    pop.textContent = g.getAttribute('data-tip');        // LaTeX source, inserted as plain text (safe)
    g.appendChild(pop);
    if(typeof window.renderMathInElement === 'function'){
      try{ renderMathInElement(pop, opts); }catch(e){}
    }
  });
}

function initSite(){ injectNav(); renderIndex(); wireReveals(); renderAll(); }
if(document.readyState !== 'loading') initSite();
else document.addEventListener('DOMContentLoaded', initSite);
