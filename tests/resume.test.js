/**
 * Content and structure contract for the SpaceX-tailored resume site.
 * Run: node tests/resume.test.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const PAGE = path.join(ROOT, 'index.html');
const SCENE = path.join(ROOT, 'js', 'scene.js');
const PDF = path.join(ROOT, 'assets', 'Kyle_Smith_Resume_SpaceX_NetOps.pdf');
const PRINT = path.join(ROOT, 'print.html');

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
    'KYLE SMITH',
    'Network Operations &amp; Operations Automation · Anomaly Detection, Monitoring &amp; Data Pipelines · U.S. Army Veteran',
    'Murfreesboro, TN · Willing to relocate to Memphis, TN',
    '(727) 505-9500',
    'Kyle.e.smith1@outlook.com',
    'Operations and data professional who builds anomaly detection, operational dashboards, and automated data pipelines, and who wants to help keep the Starlink Network running.',
    'https://www.linkedin.com/in/kyle-edward-smith/',
    'https://github.com/Kesmitij',
    'https://kesmitij.github.io/kyle-smith-portfolio-2026/',
    'https://kesmitij.github.io/kyle-smith-resume/',
    'Operations and data professional with 20+ years in analysis, operations, program management, and automation, including 10+ years in the U.S. Army Military Police Corps (Staff Sergeant) and federal service with the VA. Builds anomaly-detection models, operational dashboards, and automated ETL and reporting pipelines in Python, SQL, and Azure; identified costly data errors, including a 7-year reporting error behind $4M+ in underpaid bonuses. Establishes processes and procedures and administers SQL Server databases and a self-built headless Ubuntu server. Willing to relocate to Memphis, TN; open to on-call and 24/7 rotations.',
    'Key Operational Metrics',
    '99.31%',
    'Classification accuracy of the anomaly-detection ensemble built for FR Y-14Q regulatory submissions (100% error identification)',
    '$4M+',
    'Underpaid employee bonuses uncovered by identifying a 7-year accounting report error',
    '3 hrs → 7 min',
    'Daily run time of the largest reporting procedure after migration to a SQL Server stored procedure (2,571% savings)',
    '~4,000 hrs',
    'Work saved by reports that helped VA services automate redundant workload',
    '~15 hrs/week',
    'Workload automated with Power Automate processes',
    '$150,000+',
    'Duplicate lab testing identified with a VA report',
    'Accreditation standards managed with 100% compliance (U.S. Army)',
    '20+ yrs',
    'Analysis, operations, program management, and automation, including 10+ years U.S. Army',
    'Operations, Monitoring &amp; Reliability',
    'Anomaly detection (autoencoders / VAEs, XGBoost ensembles), operational and leadership dashboards (Power BI, SSRS), data-error investigation, SQL Server database administration; self-built headless Ubuntu Server: systemd services, SSH hardening, ufw firewall, basic monitoring for always-on operation',
    'Scripting, Automation &amp; Data',
    'Python (Pandas, scikit-learn, PyTorch, XGBoost), SQL Server / T-SQL (SSMS, stored procedures), R, SAS, Azure (cloud data pipelines/ETL), SSIS, ETL pipeline design, Power Automate, Power Apps, PowerShell verification suites, Excel; custom AI agents / skills / harnesses',
    'Operations Discipline &amp; Documentation',
    'Process and procedure development, policy development, accreditation compliance (108 standards), training development, Military Police Platoon Sergeant and field exercises, former U.S. Secret clearance (expired)',
    'Program Analyst (Data Analyst)',
    'U.S. Department of Veterans Affairs — Nashville VA, Nashville, TN',
    'October 2026 – Present',
    'Delivered 12 reports since October 2026 using SQL, Power BI, SSRS, and SSIS, with 4 additional reports in progress; designed project-focused ETL pipelines for reports and ML projects.',
    'Set up the team with VS Code and GitHub Copilot agent-driven workflows to expedite development; developing a custom AI agent, skills, and harness to automate Power BI and Power Apps development.',
    'Financial Reporting Sr. Analyst (Data Scientist)',
    'Citigroup',
    'April 2025 – October 2026',
    'Engineered multi-target Autoencoder architectures for unsupervised anomaly detection across Quarterly Federal Reserve Regulatory Reports, supporting continuous, discrete, and date-based features.',
    'Designed and deployed an ensemble unanimous-voting framework (XGBoostClassifier, XGBRegressor, XGBRFClassifier) to detect anomalies in FR Y-14Q regulatory submissions — 99.31% classification accuracy and 100% error identification.',
    'Built Permutation Importance and SHAP explainability pipelines showing which features drove flagged anomalies; designed project-focused ETL pipelines.',
    'Program Analyst (Data Analyst) / AI Governance Facility Lead',
    'October 2023 – September 2025',
    'Selected as the AI Governance Facility Lead; established all processes and procedures related to AI within the facility and managed new AI products and services.',
    'Developed reports to help services automate redundant workload, saving approximately 4,000 hours, and built 5 Employee Automation Tools for cost, personnel, and patient data management.',
    'Identified over $150,000 worth of duplicate Lab Testing over the previous FY by creating a report to reduce facility-wide expenses.',
    'Data Analyst',
    'USMD',
    'July 2022 – October 2023',
    'Identified a 7-year accounting report error which resulted in the underpayment of employee bonuses by over $4 million during that time.',
    'Designed and built the main reporting ETL, migrating it from QlikView to T-SQL (SQL Server); spearheaded the transition of 400+ reports from QlikView to SSRS, rewriting 127 reports.',
    'Reduced daily run time on the largest QlikView procedure from over 3 hours to a 7-minute stored procedure (2,571% savings in processing time).',
    'Workforce Management Technology Analyst',
    'Walgreens',
    'July 2018 – July 2022',
    'Responsible for Database Administration for 4,000+ active employees and over 10,000+ terminated employee profiles across three separate systems (Genesys, Genesys Workforce Management, Employee Management System).',
    'Developed Power Automate processes for Agent Configurations, Agent Termination, and New Hire processes, automating approximately 15 hours of workload a week; created and maintained daily and weekly leadership reports.',
    'Program Manager / Training Developer (Staff Sergeant)',
    'United States Army, Military Police Corps',
    'August 2007 – May 2018',
    'Program Manager / Training Developer for 7 courses and the Credentialing Program, supporting 2,000+ Military Police Soldiers; achieved 100% accreditation compliance managing 108 standards.',
    'Developed policies and expanded the Credentialing Program to all six Army Correctional Facilities; served as a Military Police Platoon Sergeant and planned and led field exercises.',
    'Multi-Agent AI Operations (Grok Bot)',
    'Direct a team of ~10 Grok Bot AI agents through a lead orchestrator agent; wrote standing rules, playbooks, and reusable skills, scripted repetitive steps to cut usage costs, and set up scheduled routines for recurring work.',
    'Built a headless Ubuntu Server LTS environment on a repurposed multi-GPU rig (3× RTX 3060 + GTX 1660 Super); configured systemd services, SSH hardening, ufw firewall, and basic monitoring for reliable always-on operation.',
    'Master of Business Administration (MBA)',
    '3.65 GPA',
    'Keller Graduate School of Management',
    'December 2021',
    'Graduate Certificate in Business Intelligence and Analytics Management',
    '3.6 GPA',
    'November 2021',
    'B.S. in Technical Management (Project Management)',
    'Magna Cum Laude, 3.7 GPA',
    'DeVry University',
    'December 2020',
    'Education &amp; Military',
    'U.S. Army, Military Police Corps, August 2007 – May 2018, Staff Sergeant (Program Manager / Training Developer; Military Police Platoon Sergeant). Former U.S. Secret clearance (expired). U.S. Citizen.'
];

required.forEach(function (needle) {
    assertContains(html, needle);
});

console.log('== stale content is gone ==');
const forbidden = [
    'Kissimmee',
    'CDC Natality',
    'EPA AQS',
    'Candidate Mission Dossier',
    'Systems Nominal',
    'Orbitron',
    'Kyle_Smith_Resume.docx',
    'Kyle_Smith_Resume.pdf"',
    'href="Kyle_Smith_Resume.pdf"',
    'Kyle_Smith_Resume_SpaceX.pdf',
    'Washington, DC',
    'Open to relocation',
    'temporary transition',
    'temporary',
    'AI / LLM Integration',
    'Mission Analytics',
    'YouTube',
    'Koco',
    'Medical Claims',
    'medical-claims',
    'Qwen2.5',
    'llama.cpp',
    'RAG pipelines',
    'Advanced ML Architectures',
    'Education &amp; Certifications',
    'BGP',
    'OSPF',
    'TCP/IP',
    'TCP-IP',
    'Cisco',
    'Grafana',
    'Prometheus',
    'Splunk',
    'Palantir',
    'Pyramid Analytics',
    '566,000',
    'Declined an IRS',
    'Data Scientist &amp; AI Practitioner',
    'Data Scientist & AI Practitioner'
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
const pdfHrefs = hrefs.filter(function (h) { return h.indexOf('Kyle_Smith_Resume_SpaceX_NetOps.pdf') !== -1; });
assert(pdfHrefs.length >= 1, 'at least one PDF resume link');
pdfHrefs.forEach(function (h) {
    assert(h === 'assets/Kyle_Smith_Resume_SpaceX_NetOps.pdf', 'PDF href is the repo asset (' + h + ')');
});
assert(html.indexOf('Download PDF') !== -1, 'visible Download PDF control');
assert(fs.existsSync(PDF), 'PDF asset exists');
const pdfBuf = fs.readFileSync(PDF);
assert(pdfBuf.slice(0, 5).toString() === '%PDF-', 'asset is a PDF');
assert(pdfBuf.length > 1000, 'PDF is non-empty (' + pdfBuf.length + ' bytes)');

console.log('== document outline and meta ==');
assert(/<html[^>]*lang="en"/.test(html), 'html lang is en');
assert(/<title>[^<]*Kyle Smith[^<]*<\/title>/.test(html), 'title names Kyle Smith');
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
assert(html.indexOf('id="metrics"') !== -1, 'metrics section');
assert(html.indexOf('id="experience"') !== -1, 'experience section');
assert(html.indexOf('id="projects"') !== -1, 'projects section');
assert(html.indexOf('id="skills"') !== -1, 'skills section');
assert(html.indexOf('id="education"') !== -1, 'education section');
assert((html.match(/class="card project/g) || []).length === 2, 'projects section has the Grok Bot and Ubuntu cards');
assert(html.indexOf('Multi-Agent AI Operations (Grok Bot)') < html.indexOf('Headless Ubuntu Server'), 'Grok Bot project card comes before the Ubuntu card');
assert(printHtml.indexOf('KYLE SMITH') !== -1, 'print view has the NetOps name');
assert(printHtml.indexOf('Willing to relocate to Memphis, TN') !== -1, 'print view has Memphis relocation');
assert(printHtml.indexOf('temporary') === -1, 'print view omits temporary wording');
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
