(function () {
  'use strict';

  document.documentElement.classList.add('js-ready');

  /* 1. Accessible Mobile Navigation Drawer */
  var menuToggle = document.getElementById('mobile-menu-toggle');
  var mobileDrawer = document.getElementById('mobile-nav-drawer');

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileDrawer.hidden = !open;
    mobileDrawer.classList.toggle('is-open', open);
  }

  if (menuToggle && mobileDrawer) {
    setDrawerOpen(false);

    menuToggle.addEventListener('click', function () {
      var isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    var drawerLinks = mobileDrawer.querySelectorAll('a');
    for (var i = 0; i < drawerLinks.length; i++) {
      drawerLinks[i].addEventListener('click', function () {
        setDrawerOpen(false);
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });

    var desktopQuery = window.matchMedia('(min-width: 861px)');
    var handleViewportChange = function (e) {
      if (e.matches) {
        setDrawerOpen(false);
      }
    };
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener('change', handleViewportChange);
    } else if (desktopQuery.addListener) {
      desktopQuery.addListener(handleViewportChange);
    }
  }

  /* 2. Accessible ARIA Tabs for MV3 Manifest & Self-Audit Proof */
  var tablist = document.querySelector('[role="tablist"]');
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));

    function activateTab(selectedTab, shouldFocus) {
      tabs.forEach(function (tab) {
        var isSelected = tab === selectedTab;
        tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        tab.setAttribute('tabindex', isSelected ? '0' : '-1');
        var panelId = tab.getAttribute('aria-controls');
        var panel = panelId ? document.getElementById(panelId) : null;
        if (panel) {
          panel.hidden = !isSelected;
        }
      });
      if (shouldFocus) {
        selectedTab.focus();
      }
    }

    var initialTab = tabs.find(function (t) {
      return t.getAttribute('aria-selected') === 'true';
    }) || tabs[0];

    if (initialTab) {
      activateTab(initialTab, false);
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activateTab(tab, false);
      });

      tab.addEventListener('keydown', function (event) {
        var nextIndex = null;
        if (event.key === 'ArrowRight') {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === 'ArrowLeft') {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = tabs.length - 1;
        }
        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(tabs[nextIndex], true);
        }
      });
    });
  }

  /* 3. Diagnostics Category Filter Pills */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.filter-pill[data-filter]'));
  var diagCards = Array.prototype.slice.call(document.querySelectorAll('.diag-card[data-category]'));
  var diagCountEl = document.getElementById('diagnostics-count');

  function applyDiagnosticsFilter(category) {
    var visibleCount = 0;
    diagCards.forEach(function (card) {
      var match = category === 'all' || card.getAttribute('data-category') === category;
      card.hidden = !match;
      if (match) {
        visibleCount += 1;
      }
    });

    filterButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-filter') === category;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (diagCountEl) {
      diagCountEl.textContent = 'Showing ' + visibleCount + ' of ' + diagCards.length + ' browser-local diagnostics';
    }
  }

  if (filterButtons.length && diagCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyDiagnosticsFilter(btn.getAttribute('data-filter') || 'all');
      });
    });
  }

  /* 4. Copy 15-Second DevTools Self-Audit Steps */
  var copyAuditBtn = document.getElementById('copy-audit-btn');
  if (copyAuditBtn) {
    var defaultLabel = copyAuditBtn.textContent;
    var auditStepsText = [
      'MetaMirror Tools — 15-Second Chrome DevTools Privacy Self-Audit:',
      '1. Open Chrome DevTools (F12 or Cmd+Opt+I) -> Network tab and clear the log.',
      '2. Trigger a Free Tier export on an Amazon EU/UK or Coupang orders page.',
      '3. Confirm zero outbound POST/fetch requests to any MetaMirror or third-party server.'
    ].join('\n');

    copyAuditBtn.addEventListener('click', function () {
      var showCopied = function () {
        copyAuditBtn.textContent = 'Checklist Copied';
        window.setTimeout(function () {
          copyAuditBtn.textContent = defaultLabel;
        }, 2200);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(auditStepsText).then(showCopied, function () {});
      } else {
        var area = document.createElement('textarea');
        area.value = auditStepsText;
        area.setAttribute('readonly', '');
        area.style.position = 'absolute';
        area.style.left = '-9999px';
        document.body.appendChild(area);
        area.select();
        try {
          document.execCommand('copy');
          showCopied();
        } catch (err) {}
        document.body.removeChild(area);
      }
    });
  }
})();
