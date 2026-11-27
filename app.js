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
    document.documentElement.style.set
