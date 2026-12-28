/**
 * Content and structure contract for the Human Data BizOps resume page.
 * Run: node tests/human-data.test.js
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const HOME = path.join(ROOT, 'index.html');
const PAGE = path.join(ROOT, 'human-data', 'index.html');
const HOME_PDF = path.join(ROOT, 'assets', 'Kyle_Smith_Resume_SpaceX_NetOps.pdf');
const PDF = path.join(ROOT, 'assets', 'Kyle_Smith_Resume_SpaceX_HumanData_BizOps.pdf');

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

console.log('== human-data page source ==');
assert(fs.existsSync(PAGE), 'human-data/index.html exists');
const html = fs.readFileSync(PAGE, 'utf8');
const home = fs.readFileSync(HOME, 'utf8');

const required = [
    'Kyle Smith — Business Operations &amp; Workforce Analytics',
    'KYLE SMITH',
    'Business Operations &amp; Workforce Analytics · Operational Metrics, Reporting &amp; Dashboards · AI-Accelerated Workflows · U.S. Army Veteran',
    'Murfreesboro, TN · Willing to relocate to Palo Alto, CA',
    '(727) 505-9500',
    'Kyle.e.smith1@outlook.com',
    'Business operations and data professional who builds reports, dashboards, and automated workflows, and who wants to help Human Data run efficiently at scale.',
    'https://www.linkedin.com/in/kyle-edward-smith/',
    'https://github.com/Kesmitij',
    'https://kesmitij.github.io/kyle-smith-portfolio-2026/',
    'https://kesmitij.github.io/kyle-smith-resume/human-data/',
    'Business operations and data professional with 20+ years in analysis, operations, program management, and automation, including 10+ years in the U.S. Army Military Police Corps (Staff Sergeant) and federal service with the VA. Builds reports, dashboards, and automated workflows in SQL / T-SQL, Power BI, SSRS, and Excel for operational and leadership audiences, and applies statistical techniques in Python, R, and SAS, including anomaly detection. Identified costly data errors, including a 7-year reporting error behind $4M+ in underpaid bonuses, and uses modern AI tools to accelerate analysis and development. Establishes processes and procedures. Willing to relocate to Palo Alto, CA; open to weekend work and travel to other SpaceXSI sites.',
    'Key Operational Metrics',
    '99.31%',
    'Classification accuracy of the anomaly-detection ensemble built for FR Y-14Q regulatory submissions (100% error identification)',
    '$4M+',
    'Underpaid employee bonuses uncovered by identifying a 7-year accounting report error',
    '~4,000 hrs',
    'Work saved by reports that helped VA services automate redundant workload',
    '~15 hrs/week',
    'Workload automated with Power Automate processes',
    '$150,000+',
    'Duplicate lab testing identified with a VA report',
    '3 hrs → 7 min',
    'Daily run time of the largest reporting procedure after migration to a SQL Server stored procedure (2,571% savings)',
    '108',
    'Accreditation standards managed with 100% compliance (U.S. Army)',
    '20+ yrs',
    'Analysis, operations, program management, and automation, including 10+ years U.S. Army',
    'Business Operations &amp; Reporting',
    'Operational and leadership reporting and dashboards (Power BI, SSRS, Excel), daily and weekly leadership reports, data-error investigation and data hygiene, workforce systems database administration (Genesys Workforce Management), ETL pipeline design',
    'Analytics, Automation &amp; AI Tools',
    'SQL Server / T-SQL (SSMS, stored procedures), Python (Pandas, scikit-learn, PyTorch, XGBoost), R, SAS, anomaly detection (autoencoders / VAEs, XGBoost ensembles), SHAP and Permutation Importance explainability, Azure (cloud data pipelines/ETL), SSIS, Power Automate, Power Apps, Excel; modern AI tools: VS Code and GitHub Copilot agent-driven workflows, custom AI agents / skills / harnesses',
    'Process Design &amp; Operations Discipline',
    'Process and procedure development, policy development, program management, accreditation compliance (108 standards), training development, Military Police Platoon Sergeant and field exercises, former U.S. Secret clearance (expired)',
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
    'AI &amp; Operational Projects',
    'Multi-Agent AI Operations (Grok Bot)',
    'Direct a team of ~10 Grok Bot AI agents through a lead orchestrator agent; wrote standing rules, playbooks, and reusable skills, scripted repetitive steps to cut usage costs, and set up scheduled routines for recurring work.',
    'Medical Claims Analytics — Power BI + Grok Build (Featured)',
    'Production-oriented medical claims Power BI Desktop report authored with Grok Build (xAI): install Desktop, bind local anonymized claims data, clinical healthcare theme, multi-visual Claims Overview layout, automated verification, and public GitHub Pages case study.',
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
    assert(html.indexOf(needle) !== -1, 'contains ' + needle);
});

console.log('== forbidden copy ==');
const forbidden = [
    'Memphis',
    'Starlink',
    'temporary',
    'transition role',
    'forecasting',
    'capacity planning',
    'Tableau',
    'Looker',
    'Google Sheets',
    'cohort',
    'time-series',
    'Headless Ubuntu',
    'headless Ubuntu',
    'Kyle_Smith_Resume_SpaceX_NetOps.pdf',
    'Network Operations',
    'href="assets/',
    'src="js/'
];
forbidden.forEach(function (needle) {
    assert(html.indexOf(needle) === -1, 'page omits "' + needle + '"');
});

console.log('== paths, download, and independence ==');
assert(html.indexOf('rel="canonical" href="https://kesmitij.github.io/kyle-smith-resume/human-data/"') !== -1, 'canonical Human Data URL');
assert(html.indexOf('src="../js/scene.js"') !== -1, 'scene script uses parent-relative path');
const hrefs = [];
const hrefRe = /href="([^"]+)"/g;
let hrefMatch;
while ((hrefMatch = hrefRe.exec(html))) {
    hrefs.push(hrefMatch[1]);
}
const pdfHrefs = hrefs.filter(function (h) { return h.indexOf('.pdf') !== -1; });
assert(pdfHrefs.length === 4, 'four PDF download links');
pdfHrefs.forEach(function (h) {
    assert(h === '../assets/Kyle_Smith_Resume_SpaceX_HumanData_BizOps.pdf', 'PDF href is the Human Data asset (' + h + ')');
});
assert(fs.existsSync(PDF), 'Human Data PDF asset exists');
const pdfBuf = fs.readFileSync(PDF);
assert(pdfBuf.slice(0, 5).toString() === '%PDF-', 'Human Data asset is a PDF');
assert(pdfBuf.length > 1000, 'Human Data PDF is non-empty (' + pdfBuf.length + ' bytes)');
assert(home.indexOf('Data Scientist · Machine Learning') !== -1, 'home page is tailored for Data Scientist');
assert(home.indexOf('GS-1560') === -1, 'home page omits GS-1560');
assert(home.indexOf('assets/Kyle_Smith_Resume_Data_Scientist_1560.pdf') !== -1, 'home page downloads the Data Scientist PDF');
assert(fs.existsSync(HOME_PDF), 'NetOps PDF asset still exists');
assert(fs.existsSync(path.join(ROOT, 'assets', 'Kyle_Smith_Resume_Data_Scientist_1560.pdf')), 'Data Scientist PDF asset exists');

const homeStyle = home.slice(home.indexOf('<style>'), home.indexOf('</style>'));
const pageStyle = html.slice(html.indexOf('<style>'), html.indexOf('</style>'));
assert(homeStyle === pageStyle, 'Human Data page reuses the home page stylesheet');
assert((html.match(/class="card metric/g) || []).length === 8, 'eight metric cards');
assert((html.match(/class="card project/g) || []).length === 2, 'two Human Data project cards');
assert(html.indexOf('Multi-Agent AI Operations (Grok Bot)') < html.indexOf('Medical Claims Analytics'), 'Grok Bot project card is first');
assert(html.indexOf('video director') === -1, 'longer superseded Grok Bot bullet is gone');

console.log('');
console.log('passed=' + passed + ' failed=' + failed);
if (failed > 0) {
    process.exit(1);
}
