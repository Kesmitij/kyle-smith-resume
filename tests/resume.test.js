/**
 * Content and structure contract for the Data Scientist homepage.
 * Run: node tests/resume.test.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const PAGE = path.join(ROOT, 'index.html');
const SCENE = path.join(ROOT, 'js', 'scene.js');
const PDF = path.join(ROOT, 'assets', 'Kyle_Smith_Resume_Data_Scientist_1560.pdf');
const PRINT = path.join(ROOT, 'print.html');
const DATA_ENGINEER_PDF = path.join(ROOT, 'data-engineer', 'Kyle_Smith_Resume_SpaceX_Data_Engineer.pdf');

let failed = 0;
let passed = 0;

function assert(cond, msg) {
    if (cond) {
        passed += 1;
        console.log('  PASS  ' + msg);
    } else {
        failed += 1;
        console.error('  FAIL  ' + msg);
    }
}

function assertContains(html, needle, label) {
    assert(html.indexOf(needle) !== -1, label || ('contains ' + needle));
}

console.log('== syntax ==');
execFileSync(process.execPath, ['--check', SCENE], { stdio: 'pipe' });
execFileSync(process.execPath, ['--check', path.join(ROOT, 'tests', 'resume.test.js')], { stdio: 'pipe' });
assert(true, 'scene.js and tests parse');

console.log('== page source ==');
const html = fs.readFileSync(PAGE, 'utf8');
const scene = fs.readFileSync(SCENE, 'utf8');
const printHtml = fs.readFileSync(PRINT, 'utf8');

const required = [
    'KYLE E. SMITH',
    'Data Scientist · Machine Learning, Statistical Analysis, SQL/ETL &amp; Analytics',
    'Murfreesboro, TN',
    '(727) 505-9500',
    'Kyle.e.smith1@outlook.com',
    'https://www.linkedin.com/in/kyle-edward-smith/',
    'https://github.com/Kesmitij',
    'https://kesmitij.github.io/kyle-smith-resume/',
    'Data scientist and current Department of Veterans Affairs Program Analyst (GS-12) with hands-on machine learning, statistical analysis, SQL/T-SQL ETL, and business-intelligence work across federal healthcare, regulatory reporting, and large operational datasets. Built multi-target autoencoder and XGBoost ensemble models for Federal Reserve regulatory reports, including explainability with SHAP and permutation importance, and an automated benchmark across 19 algorithms. Designs project-focused ETL pipelines and delivers analytics in SQL, Python, R, SAS, Power BI, SSRS, and SSIS. Built four custom VA AI agents for the custom data analytics portal and directs a personal Grok Bot multi-agent orchestration system.',
    'Citizenship: U.S. Citizen',
    'Current federal employee — Program Analyst, GS-12, U.S. Department of Veterans Affairs (10/2026 – Present)',
    'U.S. Army veteran (2007–2018); 30%+ service-connected disabled veteran (10-point preference); 80% VA disability rating',
    'Machine learning / anomaly detection',
    'Multi-target autoencoders and VAEs; XGBoost unanimous-voting ensemble; 99.31% classification accuracy and 100% error identification on FR Y-14Q submissions; 19-algorithm benchmarking.',
    'Explainability',
    'SHAP and permutation importance; data-type reconciliation; stakeholder feature-importance artifacts.',
    'Statistical analysis',
    'Transcript coursework in Statistics for Decision-Making and Applied Managerial Statistics; CDC Natality multivariable models, disparities, and trends.',
    'Data engineering / ETL',
    'SQL Server / T-SQL, SSIS, Azure cloud data pipelines, project-focused ETL at Citigroup, VA, and USMD; USMD QlikView-to-T-SQL reporting ETL; 1.7 billion+ data point dataset; 3+ hours to 7 minutes stored procedure.',
    '99.31%',
    '100%',
    '19',
    '1.7B+',
    '3 hrs → 7 min',
    '~4,000 hrs',
    '$150,000+',
    'Program Analyst (Data Analyst), GS-12',
    'U.S. Department of Veterans Affairs — Nashville VA, Nashville, TN',
    'Series: GS-0343 | Grade: GS-12 | Hours: 40 per week | Permanent, full-time',
    '10/2026 – Present',
    '4 custom VA AI agents — SQL, Power BI, Power Apps, and Orchestrator. Built four custom AI agents with custom instructions and skills to manage custom data analytics portal tickets.',
    'Orchestrator Agent: Diagnoses incoming portal tickets and decides whether to reuse an existing local or National VA report, build custom SQL, create a Power BI visual, or build a Power Apps collector. Keeps human-in-the-loop approvals, books client meetings with prepped questions, hands work between agents, and updates tickets.',
    'SQL Agent: Builds custom SQL queries and reports when no reusable local or National VA report exists.',
    'Power BI Agent: Builds custom visualizations and interactive dashboards.',
    'Power Apps Agent: Builds custom Power Apps solutions for structured data collection.',
    'Delivered 12 reports since October 2026 using SQL, Power BI, SSRS, and SSIS, with 4 additional reports in progress.',
    'Designed project-focused ETL pipelines that supported reports and machine-learning projects; revamped a Power Apps application that tracks all facility accreditation requirements.',
    'Set up the team with VS Code and GitHub Copilot, including agent-driven computer-use workflows, to expedite development and reduce workload.',
    'Financial Reporting Sr. Analyst (Data Scientist)',
    'Citigroup',
    '04/2025 – 10/2026',
    'Engineered multi-target autoencoder architectures for unsupervised anomaly detection across Quarterly Federal Reserve Regulatory Reports, supporting continuous numerical, discrete numerical, and date-based feature spaces.',
    'Designed and deployed an ensemble unanimous-voting framework using XGBoostClassifier, XGBRegressor, and XGBRFClassifier to detect anomalies in FR Y-14Q regulatory submissions — 99.31% classification accuracy and 100% error identification across multiple target variables.',
    'Implemented explainability pipelines integrating permutation importance and SHAP value analysis for multi-input deep-learning models, plus a unified data-type reconciliation layer and consensus reporting engine that aggregates both techniques into feature-importance artifacts for regulatory stakeholders.',
    'Architected an automated binary-classification benchmarking pipeline that evaluates datasets against 19 standardized algorithms, capturing model artifacts, feature sets, evaluation metrics, and optimal model selection per technique.',
    'Program Analyst (Data Analyst) / AI Governance Facility Lead, GS-12',
    '10/2023 – 09/2025',
    'Selected as the AI Governance Facility Lead. Established all processes and procedures related to AI within the facility, and managed new AI products and services introduced to the facility.',
    'Identified over $150,000 of duplicate lab testing over the previous fiscal year by creating a report to reduce facility-wide expenses.',
    'Developed reports that automated redundant workload, saving approximately 4,000 hours of work, and developed 5 Employee Automation Tools for cost, personnel, and patient data management.',
    'Managed processes built within Power BI, Power Automate, Power Apps, SharePoint, SSIS, SSMS, SSRS, Palantir, and Pyramid Analytics; designed project-focused ETL pipelines that supported reports and machine-learning projects.',
    'Data Analyst',
    'USMD',
    'Designed and built the main reporting ETL, migrating it from QlikView to T-SQL (SQL Server). Spearheaded the transition of more than 400 reports from QlikView to SSRS, and rewrote 127 reports and the primary report dataset of over 1.7 billion data points used for more than 200 reports.',
    'Reduced daily run time on the largest QlikView procedure from over 3 hours to a 7-minute SQL Server stored procedure when migrated to SSRS.',
    'Identified a 7-year accounting report error that resulted in underpayment of employee bonuses by over $4 million. Developed the standard base query used for all new requests.',
    'Workforce Management Technology Analyst',
    'Walgreens',
    'Database administration for 4,000+ active employees and 10,000+ terminated employee profiles across Genesys, Genesys Workforce Management, and the Employee Management System — totaling 566,000+ data values.',
    'automating approximately 15 hours of workload a week.',
    'Program Manager / Training Developer (Staff Sergeant)',
    'United States Army, Military Police Corps',
    'Program Manager/Training Developer for 2,000+ Military Police Soldiers across 7 courses and the Credentialing Program. Achieved 100% accreditation compliance managing 108 standards, and expanded the Credentialing Program to all six Army Correctional Facilities.',
    'Grok Bot Multi-Agent Orchestration System',
    'Directs a team of about 10 specialized Grok Bot AI agents through a lead orchestrator agent that routes work to specialist agents, with a chief-of-staff agent coordinating the others.',
    'CDC Natality Birth Outcomes Analysis',
    'EPA AQS Air Quality — Tabular VAE',
    'Medical Claims Analytics — Power BI + Grok Build',
    'Advanced ML Architectures, Explainability &amp; Benchmarking',
    'Headless Multi-GPU LLM Inference Server',
    'Qwen2.5-Coder-7B-Instruct via llama.cpp',
    'Machine Learning &amp; Analysis',
    'Programming &amp; Data',
    'BI, Automation &amp; AI',
    'Master of Business Administration (MBA)',
    '3.65 GPA',
    'Keller Graduate School of Management',
    'Graduate Certificate in Business Intelligence and Analytics Management',
    '3.6 GPA',
    'B.S. in Technical Management (Project Management)',
    'Magna Cum Laude, 3.7 GPA',
    'DeVry University',
    'Statistics for Decision-Making (MATH 221, 4 credit hours)',
    'Applied Managerial Statistics (MATH 534, 3, transfer credit)',
    'Business Analytics I (BIAM 500, 3)',
    'Business Analytics II (BIAM 510, 3)',
    'Business Intelligence Database (BIAM 530, 3)'
];

required.forEach(function (needle) {
    assertContains(html, needle);
});

console.log('== stale or unverified content is gone ==');
const forbidden = [
    'Kissimmee',
    'Candidate Mission Dossier',
    'Systems Nominal',
    'Orbitron',
    'Kyle_Smith_Resume.docx',
    'Kyle_Smith_Resume.pdf"',
    'href="Kyle_Smith_Resume.pdf"',
    'Kyle_Smith_Resume_SpaceX.pdf',
    'Kyle_Smith_Resume_SpaceX_NetOps.pdf',
    'Network Operations',
    'Starlink',
    'Willing to relocate to Memphis',
    'Washington, DC',
    'Open to relocation',
    'temporary transition',
    'temporary',
    'short term',
    'short-term',
    'to help out',
    'help out',
    'forecasting',
    'Forecasting',
    'time-series',
    'Tableau',
    'Looker',
    'YouTube',
    'Koco',
    '2,571%',
    '20+ yrs',
    'Secret clearance',
    'BGP',
    'OSPF',
    'Cisco',
    'Grafana',
    'Prometheus',
    'Splunk',
    '30-semester-hour',
    'OPM 30',
    'GS-1560',
    'GS1560'
];
forbidden.forEach(function (needle) {
    assert(html.indexOf(needle) === -1, 'page omits stale "' + needle + '"');
});
assert(!fs.existsSync(path.join(ROOT, 'Kyle_Smith_Resume.pdf')), 'old root PDF is not shipped');
assert(!fs.existsSync(path.join(ROOT, 'Kyle_Smith_Resume.docx')), 'old root DOCX is not shipped');

console.log('== download ==');
const hrefs = [];
const hrefRe = /href="([^"]+)"/g;
let hrefMatch;
while ((hrefMatch = hrefRe.exec(html))) {
    hrefs.push(hrefMatch[1]);
}
const pdfHrefs = hrefs.filter(function (h) { return h.indexOf('.pdf') !== -1; });
assert(pdfHrefs.length === 4, 'four PDF resume links');
pdfHrefs.forEach(function (h) {
    assert(h === 'assets/Kyle_Smith_Resume_Data_Scientist_1560.pdf', 'PDF href is the Data Scientist asset (' + h + ')');
});
assert(html.indexOf('Download PDF') !== -1, 'visible Download PDF control');
assert(fs.existsSync(PDF), 'Data Scientist PDF asset exists');
const pdfBuf = fs.readFileSync(PDF);
assert(pdfBuf.slice(0, 5).toString() === '%PDF-', 'asset is a PDF');
assert(pdfBuf.length > 1000, 'PDF is non-empty (' + pdfBuf.length + ' bytes)');
assert(fs.existsSync(DATA_ENGINEER_PDF), 'data-engineer SpaceX PDF remains in place');
assert(fs.existsSync(path.join(ROOT, 'data-engineer', 'index.html')), 'data-engineer page remains in place');

console.log('== document outline and meta ==');
assert(/<html[^>]*lang="en"/.test(html), 'html lang is en');
assert(/<title>[^<]*Kyle E\. Smith[^<]*<\/title>/.test(html), 'title names Kyle E. Smith');
assert(html.indexOf('name="description"') !== -1, 'meta description present');
assert(html.indexOf('name="viewport"') !== -1, 'viewport meta present');
assert(html.indexOf('property="og:title"') !== -1, 'og:title present');
assert(html.indexOf('property="og:description"') !== -1, 'og:description present');
assert(html.indexOf('property="og:type"') !== -1, 'og:type present');
assert(html.indexOf('content="https://kesmitij.github.io/kyle-smith-resume/"') !== -1, 'canonical Pages URL present');
assert(/<main[\s>]/.test(html), 'main landmark');
assert(/<nav[\s>]/.test(html), 'nav landmark');
assert(/<h1[\s>]/.test(html), 'h1 present');
assert(html.indexOf('id="summary"') !== -1, 'summary section');
assert(html.indexOf('id="federal"') !== -1, 'federal section');
assert(html.indexOf('id="competencies"') !== -1, 'competencies section');
assert(html.indexOf('id="metrics"') !== -1, 'metrics section');
assert(html.indexOf('id="experience"') !== -1, 'experience section');
assert(html.indexOf('id="projects"') !== -1, 'projects section');
assert(html.indexOf('id="skills"') !== -1, 'skills section');
assert(html.indexOf('id="education"') !== -1, 'education section');
assert((html.match(/class="card project/g) || []).length === 6, 'projects section has six verified project cards');
assert(html.indexOf('Grok Bot Multi-Agent Orchestration System') < html.indexOf('CDC Natality Birth Outcomes Analysis'), 'Grok Bot project card comes first');
assert(printHtml.indexOf('KYLE E. SMITH') !== -1, 'print view has the Data Scientist name');
assert(printHtml.indexOf('Data Scientist · Machine Learning, Statistical Analysis, SQL/ETL &amp; Analytics') !== -1, 'print view has the Data Scientist headline');
assert(printHtml.indexOf('GS-1560') === -1, 'print view omits GS-1560');
assert(printHtml.indexOf('GS1560') === -1, 'print view omits GS1560');
assert(printHtml.indexOf('temporary') === -1, 'print view omits temporary wording');
assert(printHtml.indexOf('to help out') === -1, 'print view omits help-out wording');
assert(fs.existsSync(path.join(ROOT, 'assets', 'Kyle_Smith_Resume_SpaceX.pdf')) === false, 'old SpaceX PDF is not shipped');
assert(/<h2[\s>]/.test(html), 'section headings');
assert(html.indexOf('aria-label="Primary"') !== -1, 'primary nav label');
assert(html.indexOf('class="skip"') !== -1, 'skip link');

console.log('== visual system ==');
const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
assert(!!styleMatch, 'inline stylesheet present');
if (styleMatch) {
    const css = styleMatch[1];
    assert(/-apple-system/.test(css), 'system font stack leads with -apple-system');
    assert(/SF Pro Display/.test(css), 'SF Pro Display is in the stack');
    assert(/SF Pro Text/.test(css), 'SF Pro Text is in the stack');
    assert(/\bInter\b/.test(css), 'Inter is the named fallback');
    assert(/backdrop-filter\s*:/.test(css), 'frosted glass backdrop-filter');
    assert(/position:\s*sticky/.test(css), 'sticky nav');
    assert(/prefers-reduced-motion/.test(css), 'reduced motion is respected');
    assert(/:focus-visible/.test(css), 'keyboard focus styles');
    const radii = [];
    const re = /border-radius\s*:\s*([^;]+);/gi;
    let m;
    while ((m = re.exec(css))) {
        radii.push(m[1].trim());
    }
    const tiny = radii.filter(function (r) { return r === '4px' || r === '2px'; });
    assert(tiny.length === 0, 'no 2px/4px box radii');
}

console.log('== black hole artwork ==');
assert(html.indexOf('id="blackhole"') !== -1, 'black hole root');
assert(html.indexOf('id="bh-canvas"') !== -1, 'black hole canvas');
assert(html.indexOf('id="starfield"') !== -1, 'starfield canvas');
assert(html.indexOf('aria-hidden="true"') !== -1, 'decorative artwork hidden from assistive tech');
assert(html.indexOf('js/scene.js') !== -1, 'scene script referenced');
assert(scene.indexOf('prefers-reduced-motion') !== -1, 'scene honors reduced motion');
assert(scene.indexOf('starfield') !== -1, 'scene drives the starfield');
assert(scene.indexOf('blackhole') !== -1, 'scene parallaxes the black hole');

const sceneApi = require(SCENE);
[
    'createNoise', 'sweep', 'diskSample', 'lensMask', 'lensSample',
    'shadowSample', 'ringSample', 'fillTexture', 'geometry', 'textureSizes', 'spinAt'
].forEach(function (name) {
    assert(typeof sceneApi[name] === 'function', 'exports ' + name);
});
assert(html.indexOf('id="bh-glow"') !== -1, 'static glow canvas');

const P = sceneApi.PALETTE;
function spread(c) { return Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]); }
assert(P.hot.join() === '255,255,255', 'disk core is white-hot');
assert(spread(P.pearl) < 20 && spread(P.silver) < 30, 'disk body is near-monochrome pearl / silver');
assert(P.ember.join() === '231,97,19', 'single warm ember accent');

const S = sceneApi.SHAPE;
assert(S.diskInner > 1 && S.diskOuter > S.diskInner, 'disk sits outside the shadow');
assert(S.outerRing > 1.05 && S.outerRing < S.coreExtent, 'outer ring is separated from the photon ring');
assert(S.roll < 0 && S.flatten > 0 && S.flatten < 0.5, 'disk is tilted and seen near edge-on');

const noise = sceneApi.createNoise();
const nb = noise.bands(0.3);
const ns = noise.streak(0.3, 1.1);
assert(nb >= 0 && nb <= 1 && ns >= 0 && ns <= 1, 'noise stays in 0..1');
assert(sceneApi.createNoise().streak(0.3, 1.1) === ns, 'noise is deterministic');
assert(Math.abs(noise.streak(0.3, 1.1) - noise.streak(0.3, 1.1 + Math.PI * 2)) < 1e-9, 'streak noise wraps around the disk');

assert(sceneApi.diskSample(0.8, 0, noise)[3] === 0, 'no disk light inside the shadow');
assert(sceneApi.diskSample(S.diskOuter + 0.1, 0, noise)[3] === 0, 'disk ends at its outer edge');
const innerA = sceneApi.diskSample(S.diskInner * 1.08, 0, noise)[3];
const outerA = sceneApi.diskSample(S.diskOuter * 0.9, 0, noise)[3];
assert(innerA > 0.3, 'inner disk is bright (' + innerA.toFixed(2) + ')');
assert(outerA < innerA * 0.4, 'disk falls off outward');
assert(sceneApi.sweep(0) === 1 && sceneApi.sweep(Math.PI) > 0.5, 'brightness sweep is gentle, never dark');

const lensTop = sceneApi.lensMask(1.5, -Math.PI / 2);
const lensBottom = sceneApi.lensMask(1.5, Math.PI / 2);
assert(lensTop > 0.2 && lensBottom === 0, 'lensed arc is thick over the top, thin underneath');
assert(sceneApi.lensMask(0.9, -Math.PI / 2) === 0, 'lensed arc starts outside the shadow');
assert(sceneApi.lensSample(1.3, 0, noise)[3] > 0, 'lensed image carries light');

assert(sceneApi.shadowSample(0.5) === 1 && sceneApi.shadowSample(1.2) === 0, 'shadow is opaque inside, clear outside');
const ringPeak = sceneApi.ringSample(1.005, -Math.PI / 2)[3];
assert(ringPeak > sceneApi.ringSample(1.1, -Math.PI / 2)[3] && ringPeak > 0.8, 'photon ring is a crisp line at the shadow edge');
assert(sceneApi.ringSample(1.005, -Math.PI / 2)[3] >= sceneApi.ringSample(1.005, 0)[3], 'photon ring is brightest beneath the arc');
assert(sceneApi.ringSample(S.outerRing, -Math.PI / 2)[3] > sceneApi.ringSample((1.05 + S.outerRing) / 2, -Math.PI / 2)[3],
    'dark gap between the photon ring and the outer ring');

const size = 16;
const img = { data: new Uint8ClampedArray(size * size * 4) };
assert(sceneApi.fillTexture(img, size, 2, sceneApi.shadowSample, 0, 0) === size, 'texture fill completes');
const centre = ((size / 2) * size + size / 2) * 4;
assert(img.data[centre + 3] === 255 && img.data[3] === 0, 'texture fill writes the shadow mask');

const geo = sceneApi.geometry(600, 2);
assert(Math.abs(geo.R - 600 * S.horizon * 2) < 1e-9 && geo.diskRadius > geo.lensRadius, 'geometry scales with the box and DPR');
const sizes = sceneApi.textureSizes(geo);
assert(sizes.disk <= 1800 && sizes.lens <= 1000 && sizes.core <= 900, 'textures stay bounded for mobile memory');
assert(sizes.disk % 2 === 0 && sizes.lens % 2 === 0 && sizes.core % 2 === 0, 'texture sizes are even');
const period = function (u) { return Math.PI * 2 / sceneApi.orbitRate(u) / 1000; };
assert(period(S.orbitRef) >= 20 && period(S.orbitRef) <= 40, 'disk orbits visibly (' + period(S.orbitRef).toFixed(0) + ' s per turn)');
assert(period(S.diskInner) < period(S.orbitRef) && period(S.orbitRef) < period(S.diskOuter), 'inner disk orbits faster than outer');
const bands = sceneApi.diskBands();
assert(bands.length >= 3, 'disk is split into independently orbiting bands');
assert(bands.every(function (b, i) { return i === 0 || b.rate < bands[i - 1].rate; }), 'band speeds fall outward');
assert(bands.slice(1).every(function (b, i) { return b.fadeIn[0] === bands[i].fadeOut[0] && b.fadeIn[1] === bands[i].fadeOut[1]; }),
    'band seams crossfade');
const sweepTurn = (sceneApi.sweepAt(S.sweepPeriod) - sceneApi.sweepAt(0)) / (Math.PI * 2);
assert(Math.abs(sweepTurn - 1) < 1e-9 && S.sweepPeriod < S.orbitPeriod, 'hot side travels around the disk');
assert(sceneApi.hotSample(S.diskInner * 1.2, 0) > 0.3 && sceneApi.hotSample(S.diskInner * 1.2, Math.PI) < 0.01, 'hot side is one bright lobe');
assert(sceneApi.breathe(0) === 0.5 && Math.abs(sceneApi.breathe(S.breathePeriod / 4) - 1) < 1e-9, 'photon ring breathes');
const mote = sceneApi.dustAt(3, 4000);
assert(mote.u >= S.diskInner && mote.u <= S.diskOuter && mote.alpha >= 0 && mote.alpha <= 1, 'dust stays on the disk');
assert(sceneApi.dustAt(3, 4000).angle === mote.angle, 'dust motion is deterministic');
assert(scene.indexOf('render(reduce ? 0') !== -1, 'reduced motion renders one static frame');

console.log('');
console.log('passed=' + passed + ' failed=' + failed);
if (failed > 0) {
    process.exit(1);
}
