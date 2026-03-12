import { initialData } from './data.js';

// --- Constants & Configuration ---
const GESTATION_DAYS = 283;
const DRY_PERIOD_DAYS = 60;

// --- State Management ---
let state = JSON.parse(localStorage.getItem('livestock_db')) || initialData;

function saveState() {
    localStorage.setItem('livestock_db', JSON.stringify(state));
}

// --- Date Utilities ---
const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};

const addDays = (dateStr, days) => {
    const result = new Date(dateStr);
    result.setDate(result.getDate() + days);
    return result.toISOString().split('T')[0];
};

const diffDays = (date1, date2) => {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    return Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24));
};

// --- Breeding Logic ---
function calculateBreeding(inseminationDate) {
    const calvingDate = addDays(inseminationDate, GESTATION_DAYS);
    const dryDate = addDays(calvingDate, -DRY_PERIOD_DAYS);
    const today = new Date().toISOString().split('T')[0];
    
    let status = 'Lactating/Pregnant';
    if (today >= dryDate && today < calvingDate) status = 'Dry';
    else if (today >= calvingDate) status = 'Calved/Overdue';

    return { calvingDate, dryDate, status };
}

// --- View Rendering ---
const views = {
    dashboard: () => {
        const today = new Date().toISOString().split('T')[0];
        const activeWithdrawals = state.medical.filter(m => m.withdrawal_end_date > today).length;
        const dryCows = state.breeding.filter(b => {
            const info = calculateBreeding(b.insemination_date);
            return info.status === 'Dry';
        }).length;

        return `
            <div class="view-header">
                <h2>Farm Dashboard</h2>
                <div class="date-display">${formatDate(new Date())}</div>
            </div>
            <div class="stats-grid">
                <div class="stat-card premium">
                    <span class="stat-label">Total Herd</span>
                    <span class="stat-value">${state.cows.length}</span>
                    <small>Active cattle on farm</small>
                </div>
                <div class="stat-card">
                    <span class="stat-label">Medical Withdrawals</span>
                    <span class="stat-value" style="color: var(--danger)">${activeWithdrawals}</span>
                    <small>Restricted milk/meat</small>
                </div>
                <div class="stat-card">
                    <span class="stat-label">Dry Cows</span>
                    <span class="stat-value" style="color: var(--warning)">${dryCows}</span>
                    <small>Upcoming calvings</small>
                </div>
            </div>
            
            <div class="quick-view glass" style="margin-top: 2rem; padding: 2rem;">
                <h3>Recent Activity</h3>
                <p>Welcome back to Lindenhof. All systems are stable.</p>
            </div>
        `;
    },

    herd: () => `
        <div class="view-header">
            <h2>My Herd</h2>
            <button class="btn-primary" id="add-cow-btn">+ Add Cow</button>
        </div>
        <div class="glass" style="overflow-x: auto;">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Tag ID</th>
                        <th>Name</th>
                        <th>Breed</th>
                        <th>Status</th>
                        <th>Weight</th>
                    </tr>
                </thead>
                <tbody>
                    ${state.cows.map(c => `
                        <tr>
                            <td><strong>${c.tag_id}</strong></td>
                            <td>${c.name}</td>
                            <td>${c.breed}</td>
                            <td><span class="badge ${c.on_farm ? 'badge-success' : 'badge-danger'}">${c.on_farm ? 'On Farm' : 'Sold'}</span></td>
                            <td>${c.weight_kg} kg</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `,

    medical: () => {
        const today = new Date().toISOString().split('T')[0];
        return `
            <div class="view-header">
                <h2>Medical Hub</h2>
                <button class="btn-primary">+ Log Treatment</button>
            </div>
            <div class="glass">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Tag ID</th>
                            <th>Medication</th>
                            <th>Reason</th>
                            <th>Withdrawal End</th>
                            <th>Safety Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${state.medical.map(m => {
                            const isSafe = m.withdrawal_end_date <= today;
                            return `
                                <tr>
                                    <td>${m.tag_id}</td>
                                    <td>${m.medication_name} (${m.dosage})</td>
                                    <td>${m.reason}</td>
                                    <td>${formatDate(m.withdrawal_end_date)}</td>
                                    <td>
                                        <span class="badge ${isSafe ? 'badge-success' : 'badge-danger'}">
                                            ${isSafe ? 'Safe' : 'RESTRICTED'}
                                        </span>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        `;
    },

    breeding: () => `
        <div class="view-header">
            <h2>Breeding & Calving</h2>
            <button class="btn-primary">+ Log Insemination</button>
        </div>
        <div class="glass">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Tag ID</th>
                        <th>Insemination</th>
                        <th>Dry Date</th>
                        <th>Expected Calving</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${state.breeding.map(b => {
                        const { calvingDate, dryDate, status } = calculateBreeding(b.insemination_date);
                        const statusClass = status === 'Dry' ? 'badge-warning' : (status === 'Calved/Overdue' ? 'badge-danger' : 'badge-success');
                        return `
                            <tr>
                                <td>${b.tag_id}</td>
                                <td>${formatDate(b.insemination_date)}</td>
                                <td>${formatDate(dryDate)}</td>
                                <td><strong>${formatDate(calvingDate)}</strong></td>
                                <td><span class="badge ${statusClass}">${status}</span></td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `
};

// --- App Control ---
function renderView(viewName) {
    const viewport = document.getElementById('content-viewport');
    if (views[viewName]) {
        viewport.innerHTML = views[viewName]();
        
        // Update Active Nav
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === viewName);
        });
    }
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    renderView('dashboard');

    // Navigation Listeners
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.addEventListener('click', () => renderView(btn.dataset.view));
    });

    // Search logic (mock)
    document.getElementById('main-search').addEventListener('input', (e) => {
        console.log('Searching for:', e.target.value);
    });
});
