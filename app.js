import { tickets, employees } from './data.js';
import { createTicketCard, createEmployeeRow, createEmptyState } from './render.js';
import { initModal } from './modal.js';

const modal = initModal();
const ticketList = document.getElementById('ticket-list');
const ticketListActive = document.getElementById('ticket-list-active');
const employeeTableBody = document.getElementById('employee-table-body');
const toastContainer = document.getElementById('toastContainer');

function clearElement(el) { while (el.firstChild) el.removeChild(el.firstChild); }

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => { toast.classList.add('hide'); setTimeout(() => toast.remove(), 300); }, 3000);
}

function showSkeleton(container) {
    clearElement(container);
    for (let i = 0; i < 3; i++) {
        const sk = document.createElement('div');
        sk.className = 'skeleton-card';
        container.appendChild(sk);
    }
}

function renderTickets(data, container) {
    clearElement(container);
    if (data.length === 0) {
        container.appendChild(createEmptyState('Заявок не найдено'));
        return;
    }
    data.forEach(t => {
        const card = createTicketCard(t, employees, (ticket) => {
            modal.open(`Заявка ${ticket.id}: ${ticket.title}`, `Описание: ${ticket.desc} | Приоритет: ${ticket.priority} | SLA: ${ticket.sla}`);
        });
        container.appendChild(card);
    });
}

function init() {
    showSkeleton(ticketList);
    showSkeleton(ticketListActive);
    setTimeout(() => {
        renderTickets(tickets, ticketList);
        renderTickets(tickets.filter(t => t.status === 'В работе'), ticketListActive);
        clearElement(employeeTableBody);
        employees.forEach(e => employeeTableBody.appendChild(createEmployeeRow(e)));
    }, 800);
}

document.getElementById('filterForm').addEventListener('input', () => {
    const search = document.getElementById('search').value.toLowerCase();
    const priority = document.getElementById('priorityFilter').value;
    const filtered = tickets.filter(t => {
        const matchSearch = t.title.toLowerCase().includes(search) || t.desc.toLowerCase().includes(search);
        const matchPriority = priority === 'all' || t.priority === priority;
        return matchSearch && matchPriority;
    });
    renderTickets(filtered, ticketList);
});

document.getElementById('filterForm').addEventListener('reset', () => {
    setTimeout(() => {
        document.getElementById('dropdownBtn').textContent = 'Статус: Все';
        renderTickets(tickets, ticketList);
    }, 10);
});

const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('menuOverlay');
function toggleMenu() {
    const isOpen = sidebar.classList.toggle('open');
    overlay.classList.toggle('active', isOpen);
    menuBtn.classList.toggle('active', isOpen);
    menuBtn.setAttribute('aria-expanded', isOpen);
}
menuBtn.addEventListener('click', toggleMenu);
overlay.addEventListener('click', toggleMenu);

const themeSelect = document.getElementById('themeSelect');
const colorPicker = document.getElementById('colorPicker');
function hexToRgb(hex) { return `${parseInt(hex.slice(1,3),16)}, ${parseInt(hex.slice(3,5),16)}, ${parseInt(hex.slice(5,7),16)}`; }

themeSelect.addEventListener('change', (e) => {
    document.documentElement.setAttribute('data-theme', e.target.value);
    localStorage.setItem('theme', e.target.value);
});

colorPicker.addEventListener('input', (e) => {
    document.documentElement.style.setProperty('--accent', e.target.value);
    document.documentElement.style.setProperty('--accent-rgb', hexToRgb(e.target.value));
    localStorage.setItem('accentColor', e.target.value);
});

const savedTheme = localStorage.getItem('theme');
if (savedTheme) themeSelect.value = savedTheme;

const savedColor = localStorage.getItem('accentColor');
if (savedColor) {
    colorPicker.value = savedColor;
    document.documentElement.style.setProperty('--accent', savedColor);
    document.documentElement.style.setProperty('--accent-rgb', hexToRgb(savedColor));
}

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
        document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
});

const dropdown = document.getElementById('dropdown');
const dropdownBtn = document.getElementById('dropdownBtn');
const dropdownMenu = document.getElementById('dropdownMenu');

dropdownBtn.addEventListener('click', () => {
    const isShown = dropdownMenu.classList.toggle('show');
    dropdownBtn.setAttribute('aria-expanded', isShown);
});

dropdownMenu.addEventListener('click', (e) => {
    if (e.target.tagName === 'LI') {
        dropdownBtn.textContent = `Статус: ${e.target.textContent}`;
        dropdownMenu.classList.remove('show');
        dropdownBtn.setAttribute('aria-expanded', 'false');
    }
});

document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target)) {
        dropdownMenu.classList.remove('show');
        dropdownBtn.setAttribute('aria-expanded', 'false');
    }
});

const tabs = document.querySelectorAll('[role="tab"]');
const panels = document.querySelectorAll('[role="tabpanel"]');

tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => { t.setAttribute('aria-selected', 'false'); t.tabIndex = -1; });
        panels.forEach(p => p.hidden = true);
        tab.setAttribute('aria-selected', 'true');
        tab.tabIndex = 0;
        document.getElementById(tab.getAttribute('aria-controls')).hidden = false;
    });
    tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            const next = (index + 1) % tabs.length;
            tabs[next].focus();
            tabs[next].click();
        } else if (e.key === 'ArrowLeft') {
            const prev = (index - 1 + tabs.length) % tabs.length;
            tabs[prev].focus();
            tabs[prev].click();
        }
    });
});

const createModal = document.getElementById('createModal');
const createClose = document.getElementById('createClose');
const createForm = document.getElementById('createForm');
const addTicketBtn = document.getElementById('addTicketBtn');

function openCreateModal() {
    createModal.classList.add('active');
    document.body.classList.add('modal-open');
    document.getElementById('newTitle').focus();
}

function closeCreateModal() {
    createModal.classList.remove('active');
    document.body.classList.remove('modal-open');
    createForm.reset();
    document.getElementById('titleError').textContent = '';
    document.getElementById('descError').textContent = '';
    document.getElementById('newTitle').classList.remove('invalid');
    document.getElementById('newDesc').classList.remove('invalid');
}

addTicketBtn.addEventListener('click', openCreateModal);
createClose.addEventListener('click', closeCreateModal);
createModal.addEventListener('click', (e) => { if (e.target === createModal) closeCreateModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && createModal.classList.contains('active')) closeCreateModal(); });

createForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('newTitle');
    const desc = document.getElementById('newDesc');
    const titleError = document.getElementById('titleError');
    const descError = document.getElementById('descError');
    let isValid = true;

    if (title.value.trim().length < 3) {
        title.classList.add('invalid');
        titleError.textContent = 'Введите минимум 3 символа';
        isValid = false;
    } else {
        title.classList.remove('invalid');
        titleError.textContent = '';
    }

    if (desc.value.trim().length < 5) {
        desc.classList.add('invalid');
        descError.textContent = 'Введите минимум 5 символов';
        isValid = false;
    } else {
        desc.classList.remove('invalid');
        descError.textContent = '';
    }

    if (isValid) {
        const newTicket = {
            id: `T-${tickets.length + 1}`,
            title: title.value.trim(),
            desc: desc.value.trim(),
            priority: document.getElementById('newPriority').value,
            status: 'Новая',
            createdAt: new Date().toISOString(),
            assignee: 'e1',
            sla: '24 часа'
        };
        tickets.push(newTicket);
        closeCreateModal();
        renderTickets(tickets, ticketList);
        showToast('Тикет успешно создан!');
    }
});

document.addEventListener('DOMContentLoaded', init);
