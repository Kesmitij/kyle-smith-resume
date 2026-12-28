/**
 * Content and structure contract for the two additional SpaceX resume pages.
 * Run: node tests/two-roles.test.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const HOME = path.join(ROOT, 'index.html');

const EXISTING = [
    'index.html',
    'human-data/index.html',
    'bizops-austin/index.html',
    'starlink-aviation/index.html',
    'supply-chain-analyst/index.html',
    'bizops-bastrop/index.html',
    'assets/Kyle_Smith_Resume_SpaceX_NetOps.pdf',
    'assets/Kyle_Smith_Resume_SpaceX_HumanData_BizOps.pdf',
    'assets/Kyle_Smith_Resume_SpaceX_BizOps_Austin.pdf',
    'assets/Kyle_Smith_Resume_SpaceX_Starlink_Aviation.pdf',
    'assets/Kyle_Smith_Resume_SpaceX_SupplyChain_Analyst.pdf',
    'assets/Kyle_Smith_Resume_SpaceX_BizOps_Bastrop.pdf'
];

const ROLES = [
    {
        dir: 'supply-chain-memphis',
        pdf: 'Kyle_Smith_Resume_SpaceX_SupplyChain_Memphis.pdf',
        title: 'Kyle Smith — Supply Chain Planner (SpaceXSI)',
        headline: 'Supply Chain &amp; Operations Planning · SQL, Power BI, Excel &amp; KPI Reporting · U.S. Army Veteran',
        reloc: 'Willing to relocate to Memphis, TN',
        live: 'https://kesmitij.github.io/kyle-smith-resume/supply-chain-memphis/',
        intro: 'Operations and data professional who builds operational reports, dashboards, and KPI metrics, and who wants to help SpaceXSI Supply Chain Planning keep demand, supply, and inventory signals accurate for Starlink production.',
        summaryNeedle: 'investigates data errors and master-data issues',
        skill: 'SQL, Power BI, Excel &amp; Analysis',
        print: 'print/supply-chain-memphis.html'
    },
    {
        dir: 'sr-business-analyst',
        pdf: 'Kyle_Smith_Resume_SpaceX_SrBusinessAnalyst_Starlink.pdf',
        title: 'Kyle Smith — Sr. Business Analyst (Starlink)',
        headline: 'Reporting &amp; Analytics · SQL, Dashboards &amp; Automation · U.S. Army Veteran',
        reloc: 'Willing to relocate to Bastrop, TX',
        live: 'https://kesmitij.github.io/kyle-smith-resume/sr-business-analyst/',
        intro: 'Reporting and analytics professional who builds SQL analyses, department-level dashboards, and automated workflows, and who wants to help Starlink Business Operations turn operational data into measurable customer and efficiency outcomes.',
        summaryNeedle: 'Led projects as Army Program Manager and VA AI Governance Facility Lead',
        skill: 'Analytics Automation, Python &amp; ETL',
        print: 'print/sr-business-analyst.html'
    }
];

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

function pdfPages(file) {
    try {
        const out = execFileSync('pdfinfo', [file], { encoding: 'utf8' });
        const match = out.match(/Pages:\s+(\d+)/);
        return match ? Number(match[1]) : -1;
    } catch (err) {
        return -1;
    }
}

function pdfHasUrl(file, url) {
    const buf = fs.readFileSync(file);
    return buf.indexOf(Buffer.from(url)) !== -1;
}

const home = fs.readFileSync(HOME, 'utf8');
const homeStyle = home.slice(home.indexOf('<style>'), home.indexOf('</style>'));

console.log('== existing pages and PDFs stay present ==');
EXISTING.forEach(function (rel) {
    assert(fs.existsSync(path.join(ROOT, rel)), rel + ' still exists');
});
assert(home.indexOf('Data Scientist · Machine Learning') !== -1, 'home page is tailored for Data Scientist');
assert(home.indexOf('GS-1560') === -1, 'home page omits GS-1560');
assert(home.indexOf('assets/Kyle_Smith_Resume_Data_Scientist_1560.pdf') !== -1, 'home page downloads the Data Scientist PDF');

const sharedFacts = [
    'KYLE SMITH',
    '(727) 505-9500',
    'Kyle.e.smith1@outlook.com',
    'https://www.linkedin.com/in/kyle-edward-smith/',
    'https://github.com/Kesmitij',
    'https://kesmitij.github.io/kyle-smith-portfolio-2026/',
    'Program Analyst (Data Analyst)',
    'U.S. Department of Veterans Affairs — Nashville VA, Nashville, TN',
    'October 2026 – Present',
    'Delivered 12 reports since October 2026 using SQL, Power BI, SSRS, and SSIS, with 4 additional reports in progress; designed project-focused ETL pipelines for reports and ML projects.',
    'Financial Reporting Sr. Analyst (Data Scientist)',
    'Citigroup',
    '99.31% classification accuracy and 100% error identification.',
    'Identified a 7-year accounting report error which resulted in the underpayment of employee bonuses by over $4 million during that time.',
    'Identified over $150,000 worth of duplicate Lab Testing over the previous FY by creating a report to reduce facility-wide expenses.',
    'Multi-Agent AI Operations (Grok Bot)',
    'Direct a team of ~10 Grok Bot AI agents through a lead orchestrator agent; wrote standing rules, playbooks, and reusable skills, scripted repetitive steps to cut usage costs, and set up scheduled routines for recurring work.',
    'Medical Claims Analytics — Power BI + Grok Build (Featured)',
    'Master of Business Administration (MBA)',
    '3.65 GPA',
    'Keller Graduate School of Management',
    'B.S. in Technical Management (Project Management)',
    'Magna Cum Laude, 3.7 GPA',
    'DeVry University',
    'U.S. Citizen.'
];

const forbidden = [
    'APICS',
    'Lean Six Sigma',
    'Tableau',
    'Looker',
    'Grafana',
    'VBA',
    'temporary',
    'href="assets/',
    'src="js/'
];

ROLES.forEach(function (role) {
    console.log('== ' + role.dir + ' ==');
    const pagePath = path.join(ROOT, role.dir, 'index.html');
    const pdfPath = path.join(ROOT, 'assets', role.pdf);
    const localPdf = path.join(ROOT, role.dir, role.pdf);
    const printPath = path.join(ROOT, role.print);
    assert(fs.existsSync(pagePath), role.dir + '/index.html exists');
    const html = fs.readFileSync(pagePath, 'utf8');
    const pageStyle = html.slice(html.indexOf('<style>'), html.indexOf('</style>'));
    assert(pageStyle === homeStyle, role.dir + ' reuses the home page stylesheet');
    assert(html.indexOf('<title>' + role.title + '</title>') !== -1, role.dir + ' title');
    assert(html.indexOf(role.headline) !== -1, role.dir + ' headline');
    assert(html.indexOf(role.reloc) !== -1, role.dir + ' relocation');
    assert(html.indexOf(role.intro) !== -1, role.dir + ' hero intro');
    assert(html.indexOf(role.summaryNeedle) !== -1, role.dir + ' tailored summary');
    assert(html.indexOf(role.skill) !== -1, role.dir + ' tailored skill heading');
    assert(html.indexOf('rel="canonical" href="' + role.live + '"') !== -1, role.dir + ' canonical URL');
    assert(html.indexOf('src="../js/scene.js"') !== -1, role.dir + ' scene script uses parent-relative path');
    sharedFacts.forEach(function (needle) {
        assert(html.indexOf(needle) !== -1, role.dir + ' contains ' + needle);
    });
    forbidden.forEach(function (needle) {
        assert(html.indexOf(needle) === -1, role.dir + ' omits "' + needle + '"');
    });
    const hrefs = [];
    const hrefRe = /href="([^"]+)"/g;
    let hrefMatch;
    while ((hrefMatch = hrefRe.exec(html))) {
        hrefs.push(hrefMatch[1]);
    }
    const pdfHrefs = hrefs.filter(function (h) { return h.indexOf('.pdf') !== -1; });
    assert(pdfHrefs.length === 4, role.dir + ' has four PDF download links');
    pdfHrefs.forEach(function (h) {
        assert(h === '../assets/' + role.pdf, role.dir + ' PDF href is the matching asset (' + h + ')');
    });
    assert(fs.existsSync(pdfPath), role.pdf + ' exists in assets');
    assert(fs.existsSync(localPdf), role.pdf + ' exists in ' + role.dir);
    [pdfPath, localPdf].forEach(function (file) {
        const pdfBuf = fs.readFileSync(file);
        assert(pdfBuf.slice(0, 5).toString() === '%PDF-', path.relative(ROOT, file) + ' is a PDF');
        assert(pdfBuf.length > 1000, path.relative(ROOT, file) + ' is non-empty (' + pdfBuf.length + ' bytes)');
        const pages = pdfPages(file);
        if (pages !== -1) {
            assert(pages === 1, path.relative(ROOT, file) + ' is exactly 1 page (' + pages + ')');
        }
        assert(pdfHasUrl(file, role.live), path.relative(ROOT, file) + ' embeds the matching live resume URL');
    });
    assert((html.match(/class="card metric/g) || []).length === 8, role.dir + ' has eight metric cards');
    assert((html.match(/class="card project/g) || []).length === 2, role.dir + ' has two project cards');
    assert(html.indexOf('Multi-Agent AI Operations (Grok Bot)') < html.indexOf('Medical Claims Analytics'), role.dir + ' Grok Bot project card is first');
    assert(fs.existsSync(printPath), role.print + ' exists');
    const printHtml = fs.readFileSync(printPath, 'utf8');
    assert(printHtml.indexOf(role.live) !== -1, role.print + ' links to the matching live page');
    assert(printHtml.indexOf('Multi-Agent AI Operations (Grok Bot)') !== -1, role.print + ' includes Grok Bot');
    forbidden.forEach(function (needle) {
        if (needle === 'href="assets/' || needle === 'src="js/') {
            return;
        }
        assert(printHtml.indexOf(needle) === -1, role.print + ' omits "' + needle + '"');
    });
});

console.log('');
console.log('passed=' + passed + ' failed=' + failed);
if (failed > 0) {
    process.exit(1);
}
