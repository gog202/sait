export function initModal() {
    const modal = document.getElementById('ticketModal');
    const closeBtn = document.getElementById('modalClose');
    const cancelBtn = document.getElementById('modalCancel');
    const modalBody = document.getElementById('modalBody');
    const modalTitle = document.getElementById('modalTitle');

    function close() {
        modal.classList.remove('active');
        document.body.classList.remove('modal-open');
    }

    closeBtn.addEventListener('click', close);
    cancelBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('active')) close(); });

    return {
        open: (title, bodyText) => {
            modalTitle.textContent = title;
            while (modalBody.firstChild) modalBody.removeChild(modalBody.firstChild);
            const p = document.createElement('p');
            p.textContent = bodyText;
            modalBody.appendChild(p);
            modal.classList.add('active');
            document.body.classList.add('modal-open');
            closeBtn.focus();
        }
    };
}
