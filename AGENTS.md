# Website consistency

Standing user rule: Whenever the header, footer, or navigation changes, apply it to every page that uses that shared site chrome. Keep the landing page, pricing, privacy, both standalone calculators, and error pages consistent. Use scripts/marketing-shell.js and assets/marketing.css as the shared source; verify the built pages, not just the landing page. Preserve the portfolio app’s task-specific navigation while keeping shared branding consistent. Ensure stylesheet updates are cache-versioned and loaded once so existing browser tabs receive the same appearance.

Public navigation must match in labels, order, button text, styling, and destinations across every public page. Do not substitute “Build portfolio” or a different primary destination on calculator pages. Test exact shared header equality across landing, pricing, privacy, both calculators, and 404 (apart from active-page accessibility state).
