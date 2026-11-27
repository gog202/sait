export function createTicketCard(ticket, employeesData, onClick) {
    const article = document.createElement('article');
    article.className = 'ticket-card';
    article.dataset.priority = ticket.priority;
    article.tabIndex = 0;
    article.setAttribute('role', 'button');
    article.addEventListener('click', () => onClick(ticket));
    article.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') onClick(ticket); });
    
    const header = document.createElement('div');
    header.className = 'ticket-header';
    const titleInfo = document.createElement('div');
    const idSpan = document.createElement('span');
    idSpan.className = 'ticket-id';
    idSpan.textContent = ticket.id;
    const titleH4 = document.createElement('h4');
    titleH4.textContent = ticket.title;
    titleInfo.append(idSpan, titleH4);
    
    const badge = document.createElement('span');
    badge.className = `badge status-${ticket.status.replace(' ', '-')}`;
    badge.textContent = ticket.status;
    header.append(titleInfo, badge);

    const desc = document.createElement('p');
    desc.textContent = ticket.desc;

    article.append(header, desc);
    return article;
}

export function createEmployeeRow(employee) {
    const tr = document.createElement('tr');
    const fields = [
        { label: 'Сотрудник', value: `${employee.firstName} ${employee.lastName}` },
        { label: 'Роль', value: employee.role },
        { label: 'Статус', value: employee.status },
        { label: 'Дата найма', value: new Date(employee.hireDate).toLocaleDateString('ru-RU') }
    ];
    fields.forEach(f => {
        const td = document.createElement('td');
        td.dataset.label = f.label;
        td.textContent = f.value;
        tr.appendChild(td);
    });
    return tr;
}

export function createEmptyState(message) {
    const div = document.createElement('div');
    div.className = 'empty-state';
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z');
    icon.appendChild(path);
    const p = document.createElement('p');
    p.textContent = message;
    div.append(icon, p);
    return div;
}
