export function createTicketCard(ticket, employeesData, onClick) {
    const article = document.createElement('article');
    article.className = 'ticket-card';
    article.dataset.priority = ticket.priority;
    article.tabIndex = 0;
    article.addEventListener('click', () => onClick(ticket));
    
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