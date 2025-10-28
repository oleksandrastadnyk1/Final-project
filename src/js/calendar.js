const calendarGrid = document.getElementById('calendar-grid');
const currentMonthYearEl = document.getElementById('currentMonthYear');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');

let currentDate = new Date();

function renderDayNames() {
    const dayNames = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд']; 
    dayNames.forEach(name => {
        const div = document.createElement('div');
        div.classList.add('day-name');
        div.textContent = name;
        calendarGrid.appendChild(div);
    });
}

/**
 * Рендерить сітку календаря для заданої дати.
 * @param {Date} date 
 */
export function renderCalendar(date) {
    calendarGrid.innerHTML = ''; 
    renderDayNames(); 

    const year = date.getFullYear();
    const month = date.getMonth(); 
    const today = new Date(); 

    const monthNames = ["Січень", "Лютий", "Березень", "Квітень", "Травень", "Червень",
        "Липень", "Серпень", "Вересень", "Жовтень", "Листопад", "Грудень"];
    currentMonthYearEl.textContent = `${monthNames[month]} ${year}`;

    const firstDayOfMonth = new Date(year, month, 1);
    let startingDay = firstDayOfMonth.getDay(); 
    startingDay = (startingDay === 0) ? 6 : startingDay - 1; 

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    for (let i = 0; i < startingDay; i++) {
        const dayCell = document.createElement('div');
        dayCell.classList.add('day-cell', 'other-month');
        calendarGrid.appendChild(dayCell);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const dayCell = document.createElement('div');
        dayCell.classList.add('day-cell', 'current-month');
        dayCell.textContent = day;

        if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            dayCell.classList.add('today');
        }

        calendarGrid.appendChild(dayCell);
    }

    const totalCells = calendarGrid.children.length;
    const nextMonthDays = 42 - totalCells; // 6x7 = 42

    for (let i = 0; i < nextMonthDays; i++) {
        const dayCell = document.createElement('div');
        dayCell.classList.add('day-cell', 'other-month');
        calendarGrid.appendChild(dayCell);
    }
}

prevMonthBtn.addEventListener('click', () => {
    currentDate.setDate(1); 
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar(currentDate);
});

nextMonthBtn.addEventListener('click', () => {
    currentDate.setDate(1);
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar(currentDate);
});

export function initCalendar() {
    renderCalendar(currentDate);
}