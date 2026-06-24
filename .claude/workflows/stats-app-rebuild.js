export const meta = {
  name: 'stats-app-rebuild',
  description: 'Rebuild all 13 chapter apps: fix audited defects, DPR-sharpen, add teaching, expand to full coverage; verify + repair each',
  phases: [
    { title: 'Build',  detail: '13 chapter apps upgraded in parallel (each owns one file)' },
    { title: 'Verify', detail: 'independent read-only check vs deck + audit list' },
    { title: 'Repair', detail: 'fix any verification failures, then re-verify' },
  ],
}

const BASE = "/Users/nodirbek/Desktop/stats/claude's teaching";
const DECK = "/Users/nodirbek/Desktop/stats/stats new .pdf";
const pad2 = k => String(k).padStart(2,'0');

const CH = [
  { n:1,  title:'Statistical attributes & variables',   part:'I',   deck:[7,32]   },
  { n:2,  title:'Measures of location & dispersion',     part:'I',   deck:[33,79]  },
  { n:3,  title:'Two-dimensional distributions',         part:'I',   deck:[80,112] },
  { n:4,  title:'Linear regression',                     part:'I',   deck:[113,143]},
  { n:5,  title:'Combinatorics & counting',              part:'II',  deck:[145,165]},
  { n:6,  title:'Fundamentals of probability',           part:'II',  deck:[166,216]},
  { n:7,  title:'Random variables (1D)',                 part:'II',  deck:[217,269]},
  { n:8,  title:'Multidimensional random variables',     part:'II',  deck:[270,301]},
  { n:9,  title:'Special distributions',                 part:'II',  deck:[302,326]},
  { n:10, title:'Limit theorems',                        part:'II',  deck:[327,350]},
  { n:11, title:'Point estimators',                      part:'III', deck:[352,379]},
  { n:12, title:'Interval estimators',                   part:'III', deck:[380,423]},
  { n:13, title:'Statistical testing',                   part:'III', deck:[424,463]},
];

const EXPAND = {
  1:`Add focused widgets for the chapter topics the app skips: (a) a "classify this characteristic" sorter — nominal / ordinal / cardinal (discrete vs continuous); (b) an Identification-Criteria checklist (time / space / objectivity) on a worked population example; (c) an M(ω) vs X(ω) coding toggle (raw attribute → numeric variable); plus a one-line pointer that sampling (pure vs representative) is covered in the new study-guide section.`,
  2:`Surface the live FORMULA next to each measure (AM, GM, HM, variance via Steiner, CV, median/quantiles, IQR/box) with current numbers plugged in; add a "with ★ outlier vs without" two-column comparison so the contrast is explicit; explain when GM/HM/CV are the right average. Make Clear remove the star too; spread default data across the axis.`,
  3:`Expand beyond covariance/correlation to the full chapter: an editable contingency/joint table with marginal distributions (row & column sums), conditional distributions, the independence check h_ij = h_i·h_j, and Spearman rank correlation — alongside the existing scatter. Make the scatter axes equal-scale (square plotting area).`,
  4:`Keep the least-squares sandbox but add a live interpretation line (slope b and R² in words) and a self-check; fix the residual squares to be TRUE axis-equal squares placed beside each point without overlapping neighbours; add a visible Delete control (not only right-click).`,
  5:`Fix the Pascal triangle (highlight the current (n,k) at load; hide or grey it when the mode is not "combinations"); guard k>n so no factorial-of-negative nonsense shows; clearly mark the with-repetition multiset case C(n+k-1,k) as "bonus — not in Schira"; add a worked interpretation that expands the chosen formula.`,
  6:`Expand from Bayes-only to the fundamentals: at least (a) a sample-space / set-algebra visualiser (union, intersection, complement, Laplace P=favourable/total) and (b) a conditional-probability & independence panel and (c) a total-probability tree — so the app covers the chapter, not just Bayes. Fix the "95%-accurate" tagline vs the 95/90 default sliders; restore the header accent stripe.`,
  7:`Fix the MEDIAN to use the study guide's tie-averaging convention (so the symmetric preset reads 2.5, not 2). Add a STANDARDIZATION panel (Z=(X−μ)/σ with E(Z)=0, V(Z)=1 shown live). Make the Chebyshev panel land on a preset/k with a non-zero actual tail so the bound-vs-reality lesson lands; add touch support for the bar drag; add a y-axis scale note for the auto-normalised mass function.`,
  8:`Add a "Cov = 0 but DEPENDENT" preset (e.g. symmetric Y=X² / 4-coin-toss table) that shows covariance ≈ 0 while the independence verdict stays NOT independent — the chapter's headline exam trap. Add a CONDITIONAL-DISTRIBUTION panel (click a row/column → f(Y|X=x) = row ÷ its marginal). Make the editable cells show normalised values consistent with the marginals; label the Independent/Dependent presets with their story.`,
  9:`Add a UNIFORM card (toggle discrete U(m) vs continuous U(a,b); show f(x), E, V live) and a BERNOULLI card (p slider; two-bar pmf; E=p, V=pq) so all four required distributions are hands-on. Fix the normal-approximation overlay so it never shoots off-canvas (scale to fit / clip), and dim or annotate it at small n where the approximation is poor.`,
  10:`Fix the "one draw" label (it shows the source population). Add a guided 3-step "what to do / notice" sequence and a self-check; show a dynamic caption at small n explaining why the bars don't match the bell yet (CLT needs larger n) and dim/dash the red curve there; throttle the n-slider and stop it silently wiping accumulated means (warn or keep them).`,
  11:`Expand from the n−1 correction to the rest of the chapter: an EFFICIENCY panel (compare the sampling-distribution spread of X1 vs the 2-point average vs X̄) and an MSE = variance + bias² demo (bias-variance trade-off); mention consistency. Fix the bias-gauge x-domain so the n=2 bar (~50) is fully visible; clarify the red normal curve is not a fit to the bars.`,
  12:`Expand beyond the μ t-interval: add a σ² interval (χ²) panel, a direct D(z)=2Φ(z)−1 probability calculator, and show the χ² and Student-t distribution shapes (and how t→normal as df grows). Fix the coverage canvas so no CI is clipped off the edge; validate n≥2 (no Infinity/NaN CIs); clarify the ÷n vs ÷(n−1) s input; teach the spread-of-individuals vs CI-for-the-mean "classic error".`,
  13:`Expand from the two mean tests to all four chapter tests: add a χ²-test for a variance (T = n·s²/σ₀²) mode and a correlation test (T = r·√(n−2)/√(1−r²)) mode. Fix the small-df t critical value (use an exact t inversion, or guard/clamp tiny df) so df=1,2,3 are correct. Don't fully disable the data box when σ is known — keep it editable with a hint; clarify the t-vs-z threshold.`,
};

const CONTRACT_SHORT = `Use the SHARED UI primitives (already defined in ../assets/shared.css, auto-wired by ../assets/site.js — keep BOTH linked):
- Guidance box:  <div class="howto"><h4>What to try</h4> … </div>
- Self-check (reveal):  <div class="selfcheck"><p><b>Self-check.</b> question…</p><button class="reveal" data-reveal>Show answer</button><div class="answer">answer…</div></div>   (site.js auto-toggles it — do NOT write your own reveal JS)
- Jargon tooltip:  <span class="gloss" tabindex="0" data-tip="plain-English meaning">σ̂</span>
All three inherit the page's --accent (set by body[data-part]).`;

const BUILD_SCHEMA = {
  type:'object', additionalProperties:false,
  properties:{
    status:{type:'string', enum:['done','blocked']},
    fixed:{type:'array', items:{type:'string'}},
    added:{type:'array', items:{type:'string'}},
    mathChecks:{type:'string'},
    summary:{type:'string'},
  },
  required:['status','summary'],
};
const VERIFY_SCHEMA = {
  type:'object', additionalProperties:false,
  properties:{
    pass:{type:'boolean'},
    mathCorrect:{type:'boolean'},
    issues:{type:'array', items:{type:'string'}},
    notes:{type:'string'},
  },
  required:['pass','mathCorrect','issues'],
};

function buildPrompt(ch){
  const p2=pad2(ch.n);
  return `You are a senior interactive-courseware engineer upgrading ONE chapter app of a Frankfurt School statistics course (single self-contained HTML file, opened via file://). You own and may edit ONLY:
  ${BASE}/Chapter${p2}/Ch${p2}_interactive.html
Do NOT edit any other file. It already links ../assets/shared.css and loads ../assets/site.js — keep both linked. Keep <body data-chapter="${ch.n}" data-part="${ch.part}"> exactly.

GROUND TRUTH for any content you add: the professor's deck ${DECK}, pages ${ch.deck[0]}-${ch.deck[1]} (read the relevant pages; the Read tool caps PDF at 20 pages/call). Also read the study guide ${BASE}/Chapter${p2}/Ch${p2}_StudyGuide.tex for intended scope & notation. READ FIRST your audit to-do list: /tmp/stats_audit/ch${p2}.md — it lists every confirmed defect with its suggested fix and (often) the exact expected value.

Do ALL FOUR jobs, PRESERVING every existing correct feature and ALL verified math:
1) FIX every defect listed in /tmp/stats_audit/ch${p2}.md (logic bugs, rendering/clipping/scaling, mislabels, confusing UX, missing input guards). Where the audit gives an exact expected number, match it.
2) SHARPEN every <canvas> with devicePixelRatio scaling so charts are crisp on a Retina Mac: capture each canvas's design width/height, set the backing store to design×dpr, call ctx.scale(dpr,dpr) once (re-apply on resize), and make ALL drawing use the design (CSS-pixel) coordinate space — if any draw code reads canvas.width/height, switch it to the stored design size so NOTHING clips or distorts. Every chart must render identically, just sharper.
3) TEACH ON-PAGE: add a compact "What to try / notice" .howto box (top and/or per panel); at least ONE .selfcheck self-check-with-reveal per major panel; and .gloss tooltips on the jargon symbols the audit flagged (σ̂, c_XY, prevalence/sensitivity/specificity, ξ, Δ, ρ, R², npq, etc.). ${CONTRACT_SHORT}
4) EXPAND COVERAGE to the WHOLE chapter — build focused new cards/panels in the SAME visual style (cards, fsblue headings, accent), content correct vs the deck: ${EXPAND[ch.n]}

ANY new numeric example or self-check answer MUST be recomputed in python3 (you have Bash) and be correct — do not guess. Match the deck's notation. Keep new widgets simple, correct, and visually consistent. The result must remain ONE self-contained HTML file that opens by double-click (no new external/CDN deps, no build step). Verify your own JS has no obvious runtime errors before finishing. Return what you fixed and added, and how you checked the math.`;
}

function verifyPrompt(ch){
  const p2=pad2(ch.n);
  return `READ-ONLY adversarial verification of an upgraded chapter app. Do NOT edit anything. Be rigorous and skeptical.
File: ${BASE}/Chapter${p2}/Ch${p2}_interactive.html  (read it in full)
Deck ground truth: ${DECK} pages ${ch.deck[0]}-${ch.deck[1]}. Audit to-do list that was supposed to be addressed: /tmp/stats_audit/ch${p2}.md. Shared deps: ${BASE}/assets/shared.css and ${BASE}/assets/site.js.

Check and report pass/fail:
1) MATH CORRECTNESS: re-derive/recompute (python3) the numbers any new or changed widget shows; confirm they match the deck and are statistically right. Confirm NO previously-correct math was broken. (Set mathCorrect.)
2) DEFECTS FIXED: spot-check that the concrete defects in ch${p2}.md were actually fixed (e.g. Ch7 median tie-averaging, Ch9 curve no longer off-canvas, Ch11 gauge n=2 visible, Ch12 CI not clipped + n≥2 guard, Ch13 small-df t value, etc. as applicable).
3) NO NEW RUNTIME ERRORS: trace the JS for undefined refs, NaN/Infinity, handlers bound to missing ids, functions used before defined, anything that throws on load or interaction.
4) DPR: backing store scaled by devicePixelRatio and drawing still uses design coordinates so nothing clips/blows up.
5) TEACHING: a .howto box exists, at least one .selfcheck with the exact pattern (button.reveal[data-reveal] followed by a sibling div.answer) so site.js can toggle it, and .gloss[data-tip] tooltips on flagged jargon.
6) COVERAGE: the expansion targets for this chapter are present and correct.
7) WIRING: body data-chapter=${ch.n}/data-part="${ch.part}" intact, shared.css linked, site.js loaded once, single self-contained file, no new external deps.
List EVERY problem as a specific, actionable issue string. pass=true only if math is correct AND there are no high-impact defects/regressions.`;
}

function repairPrompt(ch, issues){
  const p2=pad2(ch.n);
  return `You are repairing ONE chapter app. You own ONLY ${BASE}/Chapter${p2}/Ch${p2}_interactive.html. A verifier found these issues — fix EACH one, preserving everything else that works and all verified math:

${(issues||[]).map((s,i)=>`${i+1}. ${s}`).join('\n')}

Read the file, read /tmp/stats_audit/ch${p2}.md and (if a math issue) the deck ${DECK} pages ${ch.deck[0]}-${ch.deck[1]}. Recompute any numbers in python3. Keep the shared UI primitives pattern (button.reveal[data-reveal] + sibling div.answer; .howto; .gloss[data-tip]) and the DPR scaling intact. Keep it a single self-contained file. Return what you changed.`;
}

const final = await pipeline(
  CH,
  (ch) => agent(buildPrompt(ch), { label:`build Ch${ch.n}: ${ch.title}`, phase:'Build', schema:BUILD_SCHEMA })
            .then(b => ({ ch, build:b })),
  (s, ch) => agent(verifyPrompt(ch), { label:`verify Ch${ch.n}`, phase:'Verify', schema:VERIFY_SCHEMA })
            .then(v => ({ ch, build:s.build, verify:v })),
  async (s, ch) => {
    if (s.verify && s.verify.pass) {
      return { chapter:ch.n, title:ch.title, build:s.build, verify:s.verify, repaired:false };
    }
    const issues = (s.verify && s.verify.issues) || ['verifier returned no result; re-check the whole file'];
    const repair = await agent(repairPrompt(ch, issues), { label:`repair Ch${ch.n}`, phase:'Repair', schema:BUILD_SCHEMA });
    const reverify = await agent(verifyPrompt(ch), { label:`re-verify Ch${ch.n}`, phase:'Repair', schema:VERIFY_SCHEMA });
    return { chapter:ch.n, title:ch.title, build:s.build, firstVerify:s.verify, repair, verify:reverify, repaired:true };
  }
);

return final.filter(Boolean);