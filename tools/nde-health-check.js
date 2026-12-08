/* ============================================================
   NDE customization health check  (Angular 20 upgrade, Feb 2027)
   ============================================================
   Checks that the Primo page parts our custom.css and custom.js hook
   into are still there. Paste this whole file into the browser console
   (Developer Tools > Console) on each page listed in
   docs/angular-20-upgrade-check.md, then compare the results with the
   baseline in that doc.

   Every check lists the pages it applies to. Checks for other pages
   are skipped. A check marked "sometimes" only appears in some
   situations (signed out, a record with digital files, and so on), so
   a miss there is only a problem if the baseline found it on the same
   page.

   Not part of the Primo upload package: it lives outside assets/.
   ============================================================ */

(function () {
  // page: 'any', or one or more of home | results | record | textbooks
  var CHECKS = [
    // Header and footer (every page)
    { page: 'any', sel: 'nde-logo img', what: 'Header logo (custom.css nde-logo)' },
    { page: ['home', 'results', 'record'], sel: 'nde-top-bar', what: 'Top bar: the sign-in bar is placed under it (custom.js)' },
    { page: 'any', sel: 'button.user-area-btn', what: 'User account button (custom.css)' },
    { page: 'any', sel: 'button.user-area-btn mat-icon[data-mat-icon-name="User-account"] svg path', what: 'User account icon, signed out (custom.css)', sometimes: true },
    { page: 'any', sel: 'nde-back-to-top button.back-to-top-button.mat-mdc-mini-fab', what: 'Back-to-top button (custom.css)', sometimes: true },
    { page: 'any', sel: 'button[data-qa="report_a_problem_button"].mat-mdc-mini-fab', what: 'Report-a-problem button (custom.css)' },
    { page: 'any', sel: 'button[data-qa="report_a_problem_button"] mat-icon', what: 'Report-a-problem icon (custom.css)' },
    { page: 'any', sel: '.side-bottom-buttons', what: 'Floating buttons container (custom.js sign-in bar)' },
    { page: ['home', 'results', 'record'], sel: 'nde-search-bar-presenter', what: 'Search bar: Search Tips links are added here (custom.js)' },
    { page: ['home', 'results', 'record'], sel: 'nde-search-bar-presenter .ahc-search-links', what: 'Search Tips links were added (custom.js ran)' },
    { page: 'any', sel: '#footer, footer', what: 'Footer (custom.css)' },
    { page: 'any', sel: '#lh3-chat-button', what: 'Chat with a librarian tab (custom.css/js)' },
    { page: 'any', sel: '#lh3-chat-button .ahc-chat-label', what: 'Chat label was added (custom.js ran)' },
    { page: 'any', sel: 'mat-snack-bar-container', what: 'Sign-in pop-up (signed out, until closed)', sometimes: true },
    { page: 'any', sel: 'mat-snack-bar-container nde-login', what: 'Sign-in pop-up contains the Sign in button', sometimes: true },
    { page: 'any', sel: 'mat-snack-bar-container.ahc-signin-bar', what: 'Sign-in pop-up was turned into the yellow bar (custom.js ran)', sometimes: true },
    { page: 'any', sel: '.ahc-signin-bar .mat-mdc-snackbar-surface', what: 'Sign-in bar inner surface (custom.css)', sometimes: true },
    { page: 'any', sel: '.ahc-signin-bar .mat-mdc-snack-bar-label', what: 'Sign-in bar label (custom.css)', sometimes: true },
    { page: 'any', sel: '.ahc-signin-bar nde-custom-snack-bar', what: 'Sign-in bar content (custom.css)', sometimes: true },
    { page: 'any', sel: '.ahc-signin-bar .notification-text', what: 'Sign-in bar text (custom.css)', sometimes: true },
    { page: 'any', sel: '.ahc-signin-bar .dismiss-btn', what: 'Sign-in bar close X (custom.css)', sometimes: true },

    // Home page
    { page: 'home', sel: '.top-bar-background-image', what: 'Home banner background (custom.css)' },
    { page: 'home', sel: '.custom-search-bar-container h1', what: 'Home search heading (custom.css)' },
    { page: 'home', sel: '.main-landing-page .menu-container .menu li a', what: 'Home quick links (custom.css)' },
    { page: 'home', sel: '.main-landing-page .welcome-announcements-container .welcome', what: 'Welcome area (custom.css)' },
    { page: 'home', sel: '.book-slider .book-slide', what: 'New books slider loaded (custom.js)' },
    { page: 'home', sel: '.featured-collection-card .featured-collection-title', what: 'Featured collection loaded (custom.js)' },

    // Search results
    { page: 'results', sel: 'mat-icon[data-mat-icon-name="Tune"] svg path', what: 'Filters (Tune) icon (custom.css)' },
    { page: 'results', sel: 'button.all-filters-btn.all-filters-mobile-btn-left .mdc-button__label', what: 'Mobile Filters button label (custom.css; phone width only)', sometimes: true },

    // Full record
    { page: 'record', sel: 'nde-record-actions button.mat-mdc-icon-button mat-icon svg path', what: 'Record action icons (custom.css)' },
    { page: 'record', sel: 'nde-record-availability .availability-code', what: 'Availability status (custom.js online-access steps)', sometimes: true },
    { page: 'record', sel: 'nde-requests', what: 'Requests section (custom.css/js)' },
    { page: 'record', sel: 'nde-location', what: 'Locations list (custom.js no-requests notice)', sometimes: true },
    { page: 'record', sel: 'nde-requests nde-notification mat-icon[data-mat-icon-name="Login"]', what: 'Requests sign-in notice, signed out (custom.css)', sometimes: true },
    { page: 'record', sel: 'nde-requests nde-notification button.mat-mdc-button .mdc-button__label', what: 'Requests sign-in button label (custom.css)', sometimes: true },
    { page: 'record', sel: 'nde-requests nde-notification .notification-container', what: 'Requests notice box (custom.css)', sometimes: true },
    { page: 'record', sel: 'nde-request-card mat-card.request-card', what: 'Request cards (custom.css)', sometimes: true },
    { page: 'record', sel: 'nde-request-card button.request-button .mdc-button__label', what: 'Request card button label (custom.css)', sometimes: true },
    { page: 'record', sel: '[data-qa="nde.request.noRequests"]', what: 'No-requests message (custom.js)', sometimes: true },
    { page: 'record', sel: '.ahc-online-steps', what: 'Check for Online Access steps added (custom.js; that status only)', sometimes: true },
    { page: 'record', sel: '.ahc-no-requests', what: 'No-requests notice added (custom.js)', sometimes: true },
    { page: 'record', sel: 'nde-full-display-links', what: 'Links section (custom.js harmful-language link)' },
    { page: 'record', sel: 'nde-full-display-links .link-public-note', what: 'Link note (custom.js harmful-language link)', sometimes: true },
    { page: 'record', sel: '.harmful-language-learn-more', what: 'Harmful-language "Learn more" added (custom.js)', sometimes: true },
    { page: 'record', sel: 'nde-view-it-section', what: 'View It / digital section (custom.css/js)', sometimes: true },
    { page: 'record', sel: 'nde-view-it-section mat-icon[data-mat-icon-name="Lock"]', what: 'Locked digital files icon (custom.js; signed out)', sometimes: true },
    { page: 'record', sel: 'nde-view-it-section .ahc-dv-signin-button', what: 'Digital files Sign in button added (custom.js)', sometimes: true },
    { page: 'record', sel: 'nde-view-it-section .mat-body-medium', what: 'View It text style (custom.css)', sometimes: true },
    { page: 'record', sel: 'nde-view-it-section button.cdl-button .mdc-button__label', what: 'Controlled digital lending button (custom.css)', sometimes: true },
    { page: 'record', sel: 'nde-view-it-section .view-it-text button.btn-as-link', what: 'View It link-style button (custom.css)', sometimes: true },

    // Online Textbooks collection
    { page: 'textbooks', sel: 'nde-collection-discovery-top-bar', what: 'Collection top bar: tip goes above it (custom.js)' },
    { page: 'textbooks', sel: 'nde-collection-discovery-search-bar input', what: 'Collection search box (custom.js placeholder)' },
    { page: 'textbooks', sel: '.ahc-sort-tip', what: 'Textbook search tip added (custom.js ran)' },
    { page: 'textbooks', sel: 'nde-collection-path-breadcrumbs', what: 'Collection breadcrumbs (custom.css/js)', sometimes: true },
    { page: 'textbooks', sel: 'nde-sort-by', what: 'Sort by control (custom.js; not on phones)', sometimes: true },

    // Typography classes our CSS restyles
    { page: 'any', sel: '.mat-title-medium', what: 'Title text style (custom.css)', sometimes: true }
  ];

  var path = location.pathname;
  var page =
    path.indexOf('/nde/home') > -1 ? 'home' :
    path.indexOf('/nde/fulldisplay') > -1 ? 'record' :
    path.indexOf('/collectionDiscovery') > -1 ? 'textbooks' :
    path.indexOf('/nde/search') > -1 ? 'results' : 'other';

  var rows = [];
  var misses = [];
  CHECKS.forEach(function (c) {
    var pages = typeof c.page === 'string' ? [c.page] : c.page;
    if (pages[0] !== 'any' && pages.indexOf(page) === -1) return;
    var n = 0;
    try { n = document.querySelectorAll(c.sel).length; } catch (e) { n = -1; }
    var status = n > 0 ? 'OK' : (c.sometimes ? 'not here' : 'MISSING');
    if (status === 'MISSING') misses.push(c.what);
    rows.push({ status: status, found: n, what: c.what, selector: c.sel });
  });

  var info = {
    page: page,
    url: location.href,
    width: window.innerWidth,
    signedIn: !!document.querySelector('button.user-area-btn.user-area-logged-in'),
    angular: (document.querySelector('[ng-version]') || {}).getAttribute ?
      document.querySelector('[ng-version]').getAttribute('ng-version') : 'unknown',
    checked: rows.length,
    missing: misses.length
  };

  console.log('%cNDE health check: ' + page + ' page, Angular ' + info.angular +
    ', ' + (misses.length ? misses.length + ' MISSING' : 'nothing missing'),
    'font-weight:bold;font-size:14px;color:' + (misses.length ? '#b00020' : '#1b5e20'));
  console.table(rows);
  return { info: info, rows: rows };
})();
