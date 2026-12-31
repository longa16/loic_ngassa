document.addEventListener('DOMContentLoaded', () => {
    const tabList = document.querySelector('.work-tabs');
    if (!tabList) return;

    const tabs = Array.from(tabList.querySelectorAll('.work-tab'));
    const panels = Array.from(document.querySelectorAll('[data-work-panel]'));
    if (tabs.length === 0 || panels.length === 0) return;

    function revealTab(tab) {
        const tabRect = tab.getBoundingClientRect();
        const listRect = tabList.getBoundingClientRect();

        if (tabRect.left < listRect.left) {
            tabList.scrollLeft -= listRect.left - tabRect.left;
        } else if (tabRect.right > listRect.right) {
            tabList.scrollLeft += tabRect.right - listRect.right;
        }
    }

    function activateTab(selectedTab, { focus = false, reveal = false } = {}) {
        const selectedName = selectedTab.dataset.workTab;

        tabs.forEach(tab => {
            const isActive = tab === selectedTab;
            tab.classList.toggle('active', isActive);
            tab.setAttribute('aria-selected', String(isActive));
            tab.tabIndex = isActive ? 0 : -1;
        });

        panels.forEach(panel => {
            const isActive = panel.dataset.workPanel === selectedName;
            panel.hidden = !isActive;
            panel.classList.toggle('active', isActive);
        });

        if (focus) selectedTab.focus({ preventScroll: true });
        if (reveal) revealTab(selectedTab);
    }

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            activateTab(tab, { reveal: true });
        });

        tab.addEventListener('keydown', event => {
            let nextIndex = null;

            if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
            if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
            if (event.key === 'Home') nextIndex = 0;
            if (event.key === 'End') nextIndex = tabs.length - 1;
            if (nextIndex === null) return;

            event.preventDefault();
            activateTab(tabs[nextIndex], { focus: true, reveal: true });
        });
    });

    const initialTab = tabs.find(tab => tab.getAttribute('aria-selected') === 'true') || tabs[0];
    activateTab(initialTab);
});
