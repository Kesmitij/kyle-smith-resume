/**
 * Content and structure contract for the four additional SpaceX resume pages.
 * Run: node tests/four-roles.test.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const HOME = path.join(ROOT, 'index.html');
const HUMAN = path.join(ROOT, 'human-data', 'index.html');
const HOME_PDF = path.join(ROOT, 'assets', 'Kyle_Smith_Resume_SpaceX_NetOps.pdf');
const HUMAN_PDF = path.join(ROOT, 'assets', 'Kyle_Smith_Resume_SpaceX_HumanData_BizOps.pdf');

const ROLES = [
    {
        dir: 'bizops-austin',
        pdf: 'Kyle_Smith_Resume_SpaceX_BizOps_Austin.pdf',
        title: 'Kyle Smith — Business Operations Analyst (SpaceXSI)',
        headline: 'Business Operations · Cost, Metrics &amp; Decision Support · SQL, Excel &amp; Power BI · U.S. Army Veteran',
        reloc: 'Willing to relocate to Austin, TX',
        live: 'https://kesmitij.github.io/kyle-smith-resume/bizops-austin/',
        intro: 'Business operations and data professional who builds reports, dashboards, and automated workflows, and who wants to help SpaceXSI Business Operations turn operational data into cost and performance decisions.',
        summaryNeedle: 'Citigroup Financial Reporting Sr. Analyst',
        skill: 'Analytics, Excel &amp; Decision Support'
    },
    {
        dir: 'starlink-aviation',
        pdf: 'Kyle_Smith_Resume_SpaceX_Starlink_Aviation.pdf',
        title: 'Kyle Smith — Business Operations Analyst, Aviation (Starlink)',
        headline: 'Business Operations &amp; Analytics · SQL, Dashboards &amp; Statistical Analysis · U.S. Army Veteran',
        reloc: 'Willing to relocate to Woodinville, WA',
        live: 'https://kesmitij.github.io/kyle-smith-resume/starlink-aviation/',
        intro: 'Business operations and analytics professional who builds SQL reports, dashboards, and statistical analyses, and who wants to help Starlink Aviation turn operational metrics into clear recommendations.',
        summaryNeedle: 'Analyzes operational data in SQL / T-SQL',
        skill: 'SQL, Dashboards &amp; Reporting'
    },
    {
        dir: 'supply-chain-analyst',
        pdf: 'Kyle_Smith_Resume_SpaceX_SupplyChain_Analyst.pdf',
        title: 'Kyle Smith — Systems Analyst, Supply Chain (Starlink)',
        headline: 'Systems &amp; Operations Analysis · SQL, Dashboards &amp; Workflow Automation · U.S. Army Veteran',
        reloc: 'Willing to relocate to Bastrop, TX',
        live: 'https://kesmitij.github.io/kyle-smith-resume/supply-chain-analyst/',
        intro: 'Systems and operations analyst who builds KPI reports, dashboards, and automated workflows, and who wants to help Starlink supply chain see operational metrics and remove inefficient steps.',
        summaryNeedle: 'automates tactical workflows in Python, Power Automate, and SQL Server stored procedures',
        skill: 'Scripting, Automation &amp; Data'
    },
    {
        dir: 'bizops-bastrop',
        pdf: 'Kyle_Smith_Resume_SpaceX_BizOps_Bastrop.pdf',
        title: 'Kyle Smith — Business Operations Analyst II (Starlink/Solar/Terafab)',
        headline: 'Business Operations · Cross-Functional Analysis, Reporting &amp; AI Tools · U.S. Army Veteran',
        reloc: 'Willing to relocate to Bastrop, TX',
        live: 'https://kesmitij.github.io/kyle-smith-resume/bizops-bastrop/',
        intro: 'Business operations and data professional who analyzes operational data, reports findings to leadership, and uses AI tools to accelerate the work, and who wants to help Starlink, Solar, and Terafab operations identify and unblock bottlenecks.',
        summaryNeedle: 'established facility AI processes as AI Governance Facility Lead',
        skill: 'Quantitative Analysis, SQL, Python &amp; AI Tools'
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

const home = fs.readFileSync(HOME, 'utf8');
const human = fs.readFileSync(HUMAN, 'utf8');
const homeStyle = home.slice(home.indexOf('<style>'), home.indexOf('</style>'));

console.log('== existing pages stay independent ==');
assert(home.indexOf('Network Operations &amp; Operations Automation') !== -1, 'home page still has NetOps headline');
assert(home.indexOf('Willing to relocate to Memphis, TN') !== -1, 'home page still has Memphis relocation');
assert(home.indexOf('assets/Kyle_Smith_Resume_SpaceX_NetOps.pdf') !== -1, 'home page still downloads the NetOps PDF');
assert(human.indexOf('Willing to relocate to Palo Alto, CA') !== -1, 'Human Data page still has Palo Alto relocation');
assert(human.indexOf('../assets/Kyle_Smith_Resume_SpaceX_HumanData_BizOps.pdf') !== -1, 'Human Data page still downloads the Human Data PDF');
assert(fs.existsSync(HOME_PDF), 'NetOps PDF asset still exists');
assert(fs.existsSync(HUMAN_PDF), 'Human Data PDF asset still exists');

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
    'Palo Alto',
    'Memphis',
    'Human Data',
    'human-data',
    'Network Operations',
    'Tableau',
    'Looker',
    'Grafana',
    'temporary',
    'Kyle_Smith_Resume_SpaceX_NetOps.pdf',
    'Kyle_Smith_Resume_SpaceX_HumanData_BizOps.pdf',
    'href="assets/',
    'src="js/'
];

ROLES.forEach(function (role) {
    console.log('== ' + role.dir + ' ==');
    const pagePath = path.join(ROOT, role.dir, 'index.html');
    const pdfPath = path.join(ROOT, 'assets', role.pdf);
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
    assert(fs.existsSync(pdfPath), role.pdf + ' exists');
    const pdfBuf = fs.readFileSync(pdfPath);
    assert(pdfBuf.slice(0, 5).toString() === '%PDF-', role.pdf + ' is a PDF');
    assert(pdfBuf.length > 1000, role.pdf + ' is non-empty (' + pdfBuf.length + ' bytes)');
    const pages = pdfPages(pdfPath);
    if (pages !== -1) {
        assert(pages === 1, role.pdf + ' is exactly 1 page (' + pages + ')');
    }
    assert((html.match(/class="card metric/g) || []).length === 8, role.dir + ' has eight metric cards');
    assert((html.match(/class="card project/g) || []).length === 2, role.dir + ' has two project cards');
    assert(html.indexOf('Multi-Agent AI Operations (Grok Bot)') < html.indexOf('Medical Claims Analytics'), role.dir + ' Grok Bot project card is first');
});

console.log('');
console.log('passed=' + passed + ' failed=' + failed);
if (failed > 0) {
    process.exit(1);
}
