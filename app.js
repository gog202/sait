import { tickets, employees } from './data.js';
import { createTicketCard, createEmployeeRow } from './render.js';
import { initModal } from './modal.js';

const modal = initModal();
const ticketList = document.getElementById('ticket-list');
const employeeTableBody = document.getElementById('employee-table-body');

function renderTickets(data) {
    ticketList.innerHTML = '';
    data.forEach(t => {
        const card = createTicketCard(t, employees, (ticket) => {
            modal.open(`Заявка ${ticket.id}: ${ticket.title}`, `Описание: ${ticket.desc} | Приоритет: ${ticket.priority} | SLA: ${ticket.sla}`);
        });
        ticketList.appendChild(card);
    });
}

function init() {
    renderTickets(tickets);
    employees.forEach(e => employeeTableBody.appendChild(createEmployeeRow(e)));
}

document.getElementById('filterForm').addEventListener('input', () => {
    const search = document.getElementById('search').value.toLowerCase();
    const priority = document.getElementById('priorityFilter').value;
    
    const filtered = tickets.filter(t => {
        const matchSearch = t.title.toLowerCase().includes(search) || t.desc.toLowerCase().includes(search);
        const matchPriority = priority === 'all' || t.priority === priority;
        return matchSearch && matchPriority;
    });
    renderTickets(filtered);
});

const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('menuOverlay');

function toggleMenu() {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('active');
    menuBtn.classList.toggle('active');
}

menuBtn.addEventListener('click', toggleMenu);
overlay.addEventListener('click', toggleMenu);

const themeSelect = document.getElementById('themeSelect');
const colorPicker = document.getElementById('colorPicker');

function hexToRgb(hex) {
    let r = parseInt(hex.slice(1, 3), 16);
    let g = parseInt(hex.slice(3, 5), 16);
    let b = parseInt(hex.slice(5, 7), 16);
    return `${r}, ${g}, ${b}`;
}

themeSelect.addEventListener('change', (e) => {
    document.documentElement.setAttribute('data-theme', e.target.value);
    localStorage.setItem('theme', e.target.value);
});

colorPicker.addEventListener('input', (e) => {
    const hex = e.target.value;
    document.documentElement.style.setProperty('--accent', hex);
    document.documentElement.style.setProperty('--accent-rgb', hexToRgb(hex));
    localStorage.setItem('accentColor', hex);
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
        const newTheme = e.matches ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
    }
});

document.addEventListener('DOMContentLoaded', init);