const logo = `<span class="marketing-brand-art" aria-hidden="true"><img class="marketing-brand-lockup" src="assets/quartermaster-lockup.png" alt=""><img class="marketing-brand-mark" src="assets/quartermaster-mark.png" alt=""></span>`;

const navigation = [
  ['whole', '/#lp-whole', 'Whole portfolio'],
  ['tax', '/#lp-tax', 'Costs & tax drag'],
  ['goals', '/#lp-goals', 'Goals'],
  ['decisions', '/#lp-decisions', 'Decisions'],
  ['privacy-section', '/#lp-privacy', 'Privacy'],
];

function marketingHeader(current = '') {
  const links = navigation.map(([id, href, label]) =>
    `<a class="marketing-link${id === 'retirement-calculator' ? ' marketing-calculator-link' : ''}" href="${href}"${current === id ? ' aria-current="page"' : ''}>${label}</a>`
  ).join('');
  return `<header class="marketing-header">
    <a class="marketing-brand" href="/" aria-label="Quartermaster home">${logo}</a>
    <nav class="marketing-nav" aria-label="Main navigation">
      ${links}
      <details class="calculator-dropdown"><summary>Live Calculators <span aria-hidden="true">▾</span></summary><div class="calculator-dropdown-panel"><a href="/retirement-calculator.html"${current==='retirement-calculator'?' aria-current="page"':''}>Retirement simulator</a><a href="/college-calculator.html"${current==='college-calculator'?' aria-current="page"':''}>College planner</a></div></details>
      <a class="marketing-open" data-analytics-event="${current==='college-calculator'?'college_portfolio_click':current==='retirement-calculator'?'retirement_portfolio_click':'start_here_click'}" href="${['retirement-calculator','college-calculator'].includes(current)?'/app/#setup':'/#start'}">${['retirement-calculator','college-calculator'].includes(current)?'Build portfolio':'Start here'} <span aria-hidden="true">→</span></a>
    </nav>
  </header>`;
}

function marketingFooter(current = '') {
  return `<footer class="marketing-footer">
    <div class="marketing-disclaimer"><strong>Disclaimer</strong><p style="margin:4px 0 0;">All content and tools on this platform are for educational and informational purposes only. They do not constitute financial, investment, or tax advice. Please consult with a qualified, licensed professional before making any major financial decisions.</p></div>
    <a href="/privacy.html"${current === 'privacy' ? ' aria-current="page"' : ''}>Privacy</a>
    <a href="mailto:hello@realallocation.com">hello@realallocation.com</a>
  </footer>`;
}

function applyMarketingShell(html, current = '') {
  let output = html
    .replace('<!-- MARKETING_HEADER -->', marketingHeader(current))
    .replace('<!-- MARKETING_FOOTER -->', marketingFooter(current));
  // Older source pages retain their self-contained content, while the deployed
  // build replaces only their shared chrome. This keeps one canonical header
  // and footer without requiring runtime JavaScript or network-loaded markup.
  output = output
    .replace(/<header class="marketing-header">[\s\S]*?<\/header>/, marketingHeader(current))
    .replace(/<footer>[\s\S]*?<\/footer>/, marketingFooter(current))
    .replaceAll('href="index.html#start"', 'href="/#start"')
    .replaceAll('href="index.html#', 'href="/#');
  // One shared stylesheet, last in the head, so page-local legacy chrome cannot override it.
  output = output.replace(/<link\b[^>]*href="\/?assets\/marketing\.css(?:\?[^"]*)?"[^>]*>\s*/g, '');
  output = output.replace('</head>', '<link rel="stylesheet" href="assets/marketing.css">\n</head>');
  if(!output.includes('src="/assets/marketing-navigation.js"'))output=output.replace('</head>','<script defer src="/assets/marketing-navigation.js"></script>\n</head>');
  return output;
}

module.exports = { applyMarketingShell, marketingHeader, marketingFooter };
