// WCAG 1.4.13: hover and focus tooltips must be dismissible without moving the pointer or focus.
document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') {
        return;
    }

    for (const trigger of document.querySelectorAll('.tooltip-trigger')) {
        trigger.classList.add('tooltip-dismissed');
    }
});

for (const leaveEvent of ['mouseleave', 'focusout']) {
    document.addEventListener(leaveEvent, (event) => {
        if (!(event.target instanceof Element) || !event.target.matches('.tooltip-trigger')) {
            return;
        }

        event.target.classList.remove('tooltip-dismissed');
    }, true);
}
