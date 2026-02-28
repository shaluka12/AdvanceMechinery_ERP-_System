/**
 * Advance Machinery Garage ERP - Core Logic
 */

// --- Initial State & Data Management ---
const AppState = {
    jobs: JSON.parse(localStorage.getItem('am_jobs')) || [
        { jobNo: "ZA5746", description: "Crane Hydraulic Pump Repair", client: "Port Authority", dateCreated: "2026-02-24T10:00:00Z" },
        { jobNo: "XM8821", description: "Excavator Engine Overhaul", client: "BuildTech Corp", dateCreated: "2026-02-25T08:30:00Z" }
    ],
    dailyEntries: JSON.parse(localStorage.getItem('am_daily_entries')) || [
        {
            id: 101,
            date: "2026-02-25",
            jobNo: "ZA5746",
            employee: "Saman Perera",
            workDone: "Inspected hydraulic lines and replaced damaged seals.",
            timeSpent: 6.5,
            partsUsed: "High-pressure seals (x4)",
            advance: 50000,
            expenses: 12000
        },
        {
            id: 102,
            date: "2026-02-25",
            jobNo: "XM8821",
            employee: "Dimuth Karunaratne",
            workDone: "Cleaned engine block and started piston extraction.",
            timeSpent: 8.0,
            partsUsed: "Engine Degreaser",
            advance: 0,
            expenses: 2500
        }
    ],
    employees: JSON.parse(localStorage.getItem('am_employees')) || [
        { id: 1, name: "Saman Perera", nic: "882134567V", phone: "071 234 5678", image: "" },
        { id: 2, name: "Kusal Mendis", nic: "923456789V", phone: "077 345 6789", image: "" },
        { id: 3, name: "Dimuth Karunaratne", nic: "854567890V", phone: "075 456 7890", image: "" },
        { id: 4, name: "Angelo Mathews", nic: "875678901V", phone: "076 567 8901", image: "" },
        { id: 5, name: "Asela Gunaratne", nic: "906789012V", phone: "072 678 9012", image: "" }
    ],
    attendance: JSON.parse(localStorage.getItem('am_attendance')) || [],
    transactions: JSON.parse(localStorage.getItem('am_transactions')) || [],
    currentView: 'dashboard',
    isAdmin: false,
    adminCreds: { user: "admin", pass: "1234" },
    adminPhone: localStorage.getItem('am_admin_phone') || "077 123 4567",
    language: localStorage.getItem('am_language') || 'en'
};

const Translations = {
    en: {
        dashboard: "Dashboard",
        registerJob: "Register New Job",
        dailyWork: "Daily Work Entry",
        attendance: "Attendance",
        reports: "Reports & Performance",
        employees: "Employees",
        adminDashboard: "Admin Dashboard",
        overview: "Overview of garage operations and performance.",
        activeJobs: "Active Jobs",
        totalHours: "Total Hours Today",
        avgPerformance: "Avg. Performance",
        todayRevenue: "Today's Revenue",
        recentActivities: "Recent Job Activities",
        newEntry: "New Entry",
        activeJobsManagement: "Active Jobs Management",
        systemSettings: "System Settings",
        adminPhone: "Admin Phone Number (for SMS Alerts)",
        updatePhone: "Update Phone",
        resetSystem: "Reset System (Clear All Data)",
        loginTitle: "Admin Access",
        loginSubtitle: "Secure login for Advance Machinery management.",
        logout: "Logout",
        adminLogin: "Admin Login",
        jobNo: "Job No",
        client: "Client",
        created: "Created",
        actions: "Actions",
        description: "Description",
        time: "Time",
        cost: "Cost",
        employee: "Employee",
        empName: "Employee Name",
        nic: "NIC Number",
        phone: "Phone Number",
        status: "Status",
        active: "Active",
        photo: "Photo",
        finance: "Finance",
        financeTitle: "Financial Management",
        income: "Income",
        expense: "Expense",
        amount: "Amount",
        category: "Category / Reason",
        addTransaction: "Add Transaction",
        totalIncome: "Total Income",
        totalExpense: "Total Expense",
        netProfit: "Net Profit",
        transactionHistory: "Transaction History",
        downloadFinanceReport: "Download Finance Report (PDF)",
        searchEmployee: "Search Employee..."
    },
    si: {
        dashboard: "ප්‍රධාන පුවරුව",
        registerJob: "නව රැකියාවක් ලියාපදිංචි කිරීම",
        dailyWork: "දෛනික වැඩ සටහන්",
        attendance: "පැමිණීම",
        reports: "වාර්තා සහ කාර්ය සාධනය",
        employees: "සේවකයින්",
        adminDashboard: "පරිපාලන පුවරුව",
        overview: "ගරාජයේ මෙහෙයුම් සහ කාර්ය සාධනය පිළිබඳ දළ විශ්ලේෂණය.",
        activeJobs: "ක්‍රියාකාරී රැකියා",
        totalHours: "අද මුළු පැය ගණන",
        avgPerformance: "සාමාන්‍ය කාර්ය සාධනය",
        todayRevenue: "අද ආදායම",
        recentActivities: "මෑත කාලීන ක්‍රියාකාරකම්",
        newEntry: "නව සටහන",
        activeJobsManagement: "ක්‍රියාකාරී රැකියා කළමනාකරණය",
        systemSettings: "පද්ධති සැකසුම්",
        adminPhone: "පරිපාලක දුරකථන අංකය (SMS සඳහා)",
        updatePhone: "දුරකථන අංකය යාවත්කාලීන කරන්න",
        resetSystem: "පද්ධතිය යළි පිහිටුවන්න (සියලු දත්ත මකන්න)",
        loginTitle: "පරිපාලක පිවිසුම",
        loginSubtitle: "Advance Machinery කළමනාකරණය සඳහා ආරක්ෂිත පිවිසුම.",
        logout: "පිටවීම",
        adminLogin: "පරිපාලක ඇතුල්වීම",
        jobNo: "රැකියා අංකය",
        client: "සේවාදායකයා",
        created: "නිර්මාණය කළ දිනය",
        actions: "ක්‍රියාකාරකම්",
        description: "විස්තරය",
        time: "කාලය",
        cost: "වියදම",
        employee: "සේවකයා",
        empName: "සේවකයාගේ නම",
        nic: "ජාතික හැඳුනුම්පත් අංකය",
        phone: "දුරකථන අංකය",
        status: "තත්ත්වය",
        active: "ක්‍රියාකාරී",
        photo: "ඡායාරූපය",
        backup: "බැකප් (Data Backup)",
        restore: "නැවත පිහිටුවන්න (Data Restore)",
        exportTitle: "දත්ත බැකප් කරන්න",
        importTitle: "බැකප් එකක් ලබාගන්න",
        backupDesc: "ඔබේ දත්ත ආරක්ෂිතව තබා ගැනීමට බැකප් ගොනුවක් බාගත කරගන්න.",
        restoreDesc: "කලින් ලබාගත් බැකප් ගොනුවකින් දත්ත නැවත ලබාගන්න.",
        finance: "මුදල් පාලනය",
        financeTitle: "ආදායම් සහ වියදම් කළමනාකරණය",
        income: "ආදායම",
        expense: "වියදම",
        amount: "මුදල",
        category: "හේතුව / විස්තරය",
        addTransaction: "ගනුදෙනුවක් ඇතුළත් කරන්න",
        totalIncome: "මුළු ආදායම",
        totalExpense: "මුළු වියදම",
        netProfit: "ශුද්ධ ලාභය",
        transactionHistory: "ගනුදෙනු ඉතිහාසය",
        downloadFinanceReport: "මුදල් වාර්තාව බාගත කරන්න (PDF)",
        searchEmployee: "සේවකයා සොයන්න..."
    }
};

const t = (key) => Translations[AppState.language][key] || key;

const exportData = () => {
    const dataStr = JSON.stringify(AppState, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);

    const exportFileDefaultName = `AdvanceMachinery_Backup_${new Date().toISOString().split('T')[0]}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();

    alert("Backup file created! Please save this file in a safe place (USB or Cloud).");
};

const importData = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const importedData = JSON.parse(e.target.result);
            if (!importedData.jobs || !importedData.employees) {
                throw new Error("Invalid backup file format.");
            }

            if (confirm("This will overwrite all current data. Are you sure?")) {
                Object.assign(AppState, importedData);
                saveData();
                location.reload();
            }
        } catch (err) {
            alert("Error importing data: " + err.message);
        }
    };
    reader.readAsText(file);
};

const toggleLanguage = () => {
    AppState.language = AppState.language === 'en' ? 'si' : 'en';
    localStorage.setItem('am_language', AppState.language);
    renderView(AppState.currentView);
    updateSidebarLabels();
};

const updateSidebarLabels = () => {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        const view = item.dataset.view;
        const span = item.querySelector('span');
        if (view === 'dashboard') span.textContent = t('dashboard');
        if (view === 'register-job') span.textContent = t('registerJob');
        if (view === 'daily-details') span.textContent = t('dailyWork');
        if (view === 'attendance') span.textContent = t('attendance');
        if (view === 'finance') span.textContent = t('finance');
        if (view === 'reports') span.textContent = t('reports');
        if (view === 'employees') span.textContent = t('employees');
    });

    const langBtn = document.getElementById('language-toggle-text');
    if (langBtn) langBtn.textContent = AppState.language === 'en' ? 'සිංහල' : 'English';
};

// Save to LocalStorage
const saveData = () => {
    localStorage.setItem('am_jobs', JSON.stringify(AppState.jobs));
    localStorage.setItem('am_daily_entries', JSON.stringify(AppState.dailyEntries));
    localStorage.setItem('am_employees', JSON.stringify(AppState.employees));
    localStorage.setItem('am_attendance', JSON.stringify(AppState.attendance));
    localStorage.setItem('am_transactions', JSON.stringify(AppState.transactions));
    localStorage.setItem('am_admin_phone', AppState.adminPhone);
    localStorage.setItem('am_language', AppState.language);
};

// Clear All Data
const clearAllData = () => {
    if (confirm("Are you sure you want to CLEAR ALL DATA? This cannot be undone.")) {
        localStorage.clear();
        location.reload();
    }
};

// --- View Rendering Logic ---
const renderView = (viewName) => {
    const container = document.getElementById('app-view');
    const title = document.getElementById('view-title');
    const subtitle = document.getElementById('view-subtitle');

    container.innerHTML = `<div class="view-animate">${getViewHTML(viewName)}</div>`;
    AppState.currentView = viewName;

    // Update Sidebar Navigation Visibility & Active State
    updateSidebar();

    // Protect Views
    const adminViews = ['dashboard', 'register-job', 'reports', 'employees', 'finance'];
    if (adminViews.includes(viewName) && !AppState.isAdmin) {
        container.innerHTML = `<div class="view-animate">${getViewHTML('login')}</div>`;
        title.textContent = "Admin Login Required";
        subtitle.textContent = "Please sign in to access the Admin Panel.";
        return;
    }

    // Update Titles
    switch (viewName) {
        case 'dashboard':
            title.textContent = t('adminDashboard');
            subtitle.textContent = t('overview');
            initDashboard();
            break;
        case 'login':
            title.textContent = t('loginTitle');
            subtitle.textContent = t('loginSubtitle');
            break;
        case 'register-job':
            title.textContent = t('registerJob');
            subtitle.textContent = "Enter details for a new machinery repair task.";
            break;
        case 'daily-details':
            title.textContent = t('dailyWork');
            subtitle.textContent = "Record daily progress and expenses for active jobs.";
            break;
        case 'reports':
            title.textContent = t('reports');
            subtitle.textContent = "Analyze productivity and financial summaries.";
            initReports();
            break;
        case 'attendance':
            title.textContent = t('attendance');
            subtitle.textContent = "Manage daily check-ins and monthly attendance logs.";
            initAttendance();
            break;
        case 'finance':
            title.textContent = t('financeTitle');
            subtitle.textContent = "Track specialized income and expenditures.";
            initFinance();
            break;
        case 'employees':
            title.textContent = t('employees');
            subtitle.textContent = t('employees');
            break;
    }
};

const updateSidebar = () => {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        const view = item.dataset.view;
        const isAdminView = ['dashboard', 'register-job', 'reports', 'employees'].includes(view);

        // Show/Hide based on role
        if (isAdminView && !AppState.isAdmin) {
            item.style.display = 'none';
        } else {
            item.style.display = 'flex';
        }

        // Mark active
        item.classList.toggle('active', item.dataset.view === AppState.currentView);
    });

    // Language Selector in Sidebar Header if not exists
    const sidebarHeader = document.querySelector('.sidebar-header');
    if (sidebarHeader && !document.getElementById('language-toggle')) {
        const langContainer = document.createElement('div');
        langContainer.style.padding = '0 24px 20px 24px';
        langContainer.innerHTML = `
            <button id="language-toggle" class="btn" style="width: 100%; justify-content: center; background: rgba(255,140,0,0.1); color: var(--primary); font-size: 0.8rem; padding: 8px;">
                <i class="fas fa-language"></i> <span id="language-toggle-text">${AppState.language === 'en' ? 'සිංහල' : 'English'}</span>
            </button>
        `;
        sidebarHeader.after(langContainer);
        document.getElementById('language-toggle').addEventListener('click', toggleLanguage);
    }

    // Update Sidebar Footer based on Login Status
    const footer = document.querySelector('.sidebar-footer');
    if (AppState.isAdmin) {
        footer.innerHTML = `
            <div class="user-profile">
                <div class="avatar" style="background: var(--primary); color: white;">AD</div>
                <div class="info">
                    <p class="name">Administrator</p>
                    <button onclick="handleLogout()" style="background:none; border:none; color:var(--accent-error); cursor:pointer; font-size:0.75rem; padding:0;">${t('logout')}</button>
                </div>
            </div>
        `;
    } else {
        footer.innerHTML = `
            <button class="btn btn-primary" onclick="renderView('login')" style="width: 100%; border-radius: 8px;">
                <i class="fas fa-lock"></i> ${t('adminLogin')}
            </button>
        `;
    }
    updateSidebarLabels();
};

const getViewHTML = (viewName) => {
    switch (viewName) {
        case 'login':
            return `
                <div class="login-wrapper">
                    <div class="login-card">
                        <h2>Admin Sign In</h2>
                        <form id="login-form" onsubmit="handleLogin(event)">
                            <div class="form-group">
                                <label>Username</label>
                                <input type="text" id="login-user" required>
                            </div>
                            <div class="form-group">
                                <label>Password</label>
                                <input type="password" id="login-pass" required>
                            </div>
                            <button type="submit" class="btn btn-primary w-full flex-center" style="height: 50px;">
                                Sign In
                            </button>
                        </form>
                        <p id="login-error" style="color: var(--accent-error); font-size: 0.85rem; margin-top: 15px; text-align: center; display: none;">Invalid credentials. Please try again.</p>
                    </div>
                </div>
            `;
        case 'dashboard':
            return `
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-icon"><i class="fas fa-tasks"></i></div>
                        <div class="stat-info">
                            <p class="label">${t('activeJobs')}</p>
                            <p class="value">${AppState.jobs.length}</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon"><i class="fas fa-user-clock"></i></div>
                        <div class="stat-info">
                            <p class="label">${t('totalHours')}</p>
                            <p class="value" id="total-hours-today">0h</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon"><i class="fas fa-chart-line"></i></div>
                        <div class="stat-info">
                            <p class="label">${t('avgPerformance')}</p>
                            <p class="value" id="avg-performance">0%</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon"><i class="fas fa-wallet"></i></div>
                        <div class="stat-info">
                            <p class="label">${t('todayRevenue')}</p>
                            <p class="value" id="today-revenue">LKR 0</p>
                        </div>
                    </div>
                </div>

                <div class="table-container">
                    <div class="table-header">
                        <h3>${t('recentActivities')}</h3>
                        <button class="btn btn-primary" onclick="renderView('daily-details')">${t('newEntry')}</button>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>${t('jobNo')}</th>
                                <th>${t('employee')}</th>
                                <th>${t('description')}</th>
                                <th>${t('time')}</th>
                                <th>${t('cost')}</th>
                                <th>${t('actions')}</th>
                            </tr>
                        </thead>
                        <tbody id="recent-activities-body">
                            <!-- Populated by JS -->
                        </tbody>
                    </table>
                </div>

                <div class="table-container">
                    <div class="table-header">
                        <h3>${t('activeJobsManagement')}</h3>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>${t('jobNo')}</th>
                                <th>${t('client')}</th>
                                <th>${t('created')}</th>
                                <th>${t('actions')}</th>
                            </tr>
                        </thead>
                        <tbody id="active-jobs-list">
                            ${AppState.jobs.map(j => `
                                <tr>
                                    <td style="font-weight: 700;">${j.jobNo}</td>
                                    <td>${j.client}</td>
                                    <td>${new Date(j.dateCreated).toLocaleDateString()}</td>
                                    <td>
                                        <div style="flex; gap: 8px;">
                                            <button class="btn-icon btn-delete" onclick="deleteJob('${j.jobNo}')" title="${t('actions')}">
                                                <i class="fas fa-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>

                <!-- Admin Settings Section -->
                <div class="table-container" style="margin-top: 40px; border-color: rgba(255, 140, 0, 0.2);">
                    <div class="table-header" style="background: rgba(255,140,0,0.05);">
                        <h3 style="color: var(--primary);">
                            <i class="fas fa-cogs"></i> ${t('systemSettings')}
                        </h3>
                    </div>
                    <div style="padding: 24px;">
                        <form onsubmit="handleAdminUpdate(event)" class="grid-2" style="align-items: flex-end;">
                            <div class="form-group m-0">
                                <label>${t('adminPhone')}</label>
                                <input type="text" id="admin-phone-input" value="${AppState.adminPhone}" placeholder="e.g., 077 123 4567" required>
                            </div>
                            <button type="submit" class="btn btn-primary m-0">
                                <i class="fas fa-save"></i> ${t('updatePhone')}
                            </button>
                        </form>
                    </div>
                </div>

                <div class="grid-2" style="margin-top: 20px;">
                    <div class="table-container" style="margin-top: 0; border-color: rgba(16, 185, 129, 0.2);">
                        <div class="table-header" style="background: rgba(16, 185, 129, 0.05);">
                            <h3 style="color: var(--accent-success);">
                                <i class="fas fa-download"></i> ${t('exportTitle')}
                            </h3>
                        </div>
                        <div style="padding: 24px;">
                            <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 15px;">
                                ${AppState.language === 'en' ? 'Download your data as a JSON file to keep a permanent local backup.' : 'ස්ථිර බැකප් එකක් තබා ගැනීම සඳහා ඔබේ දත්ත JSON ගොනුවක් ලෙස බාගත කරන්න.'}
                            </p>
                            <button class="btn btn-primary" onclick="exportData()" style="width: 100%; background: var(--accent-success);">
                                <i class="fas fa-file-export"></i> ${t('backup')}
                            </button>
                        </div>
                    </div>

                    <div class="table-container" style="margin-top: 0; border-color: rgba(59, 130, 246, 0.2);">
                        <div class="table-header" style="background: rgba(59, 130, 246, 0.05);">
                            <h3 style="color: var(--accent-info);">
                                <i class="fas fa-upload"></i> ${t('importTitle')}
                            </h3>
                        </div>
                        <div style="padding: 24px;">
                            <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 15px;">
                                ${AppState.language === 'en' ? 'Restore data from a previously saved backup file.' : 'මීට පෙර සුරකින ලද බැකප් ගොනුවකින් දත්ත නැවත ලබාගන්න.'}
                            </p>
                            <div style="position: relative;">
                                <input type="file" id="restore-file" onchange="importData(event)" style="display: none;" accept=".json">
                                <button class="btn btn-primary" onclick="document.getElementById('restore-file').click()" style="width: 100%; background: var(--accent-info);">
                                    <i class="fas fa-file-import"></i> ${t('restore')}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div style="margin-top: 40px; text-align: right;">
                    <button class="btn" style="background: var(--accent-error); color: white;" onclick="clearAllData()">
                        <i class="fas fa-exclamation-triangle"></i> ${t('resetSystem')}
                    </button>
                </div>
            `;

        case 'register-job':
            return `
                <div class="form-container">
                    <form id="job-reg-form" onsubmit="handleJobRegistration(event)">
                        <div class="form-group">
                            <label>Job Number (e.g., ZA5746)</label>
                            <input type="text" id="job-no" placeholder="ZA5746" required>
                        </div>
                        <div class="form-group">
                            <label>Job Description</label>
                            <textarea id="job-desc" rows="4" placeholder="Crane Repair / Hydraulic System Service" required></textarea>
                        </div>
                        <div class="form-group">
                            <label>Client Name</label>
                            <input type="text" id="client-name" placeholder="Client or Company Name">
                        </div>
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-save"></i> Register Job
                        </button>
                    </form>
                </div>
            `;

        case 'daily-details':
            return `
                <div class="form-container">
                    <form id="daily-entry-form" onsubmit="handleDailyEntry(event)">
                        <div class="form-group">
                            <label>Employee Name</label>
                            <select id="employee-select" required>
                                ${AppState.employees.map(e => `<option value="${e.name}">${e.name}</option>`).join('')}
                            </select>
                        </div>
                        
                        <!-- Tasks Section -->
                        <div style="margin-top: 30px; margin-bottom: 20px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                                <h4 style="font-family: 'Outfit'; color: var(--primary);">Work Tasks</h4>
                                <button type="button" class="btn btn-primary" onclick="addTaskRow()" style="padding: 6px 12px; font-size: 0.8rem;">
                                    <i class="fas fa-plus"></i> Add Task
                                </button>
                            </div>
                            <div id="tasks-container">
                                <div class="task-row">
                                    <div class="form-group" style="margin-bottom: 0;">
                                        <textarea class="task-desc" rows="1" placeholder="Task description..." required style="resize: none;"></textarea>
                                    </div>
                                    <div class="form-group" style="margin-bottom: 0;">
                                        <input type="number" class="task-time" step="0.5" placeholder="Hours" required>
                                    </div>
                                    <div style="padding-top: 8px;">
                                        <!-- First row can't be deleted easily or just keep it -->
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="form-group">
                            <label>Parts Used</label>
                            <input type="text" id="parts-used" placeholder="Oil filter, Seals, etc.">
                        </div>
                        
                        <div class="grid-2">
                            <div class="form-group">
                                <label>Advance Received (LKR)</label>
                                <input type="number" id="advance-amt" placeholder="0">
                            </div>
                            <div class="form-group">
                                <label>Expenses (LKR)</label>
                                <input type="number" id="expenses-amt" placeholder="0">
                            </div>
                        </div>
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-check-circle"></i> Submit Daily Entry
                        </button>
                    </form>
                </div>
            `;
        case 'finance':
            return `
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-info">
                            <p class="label">${t('totalIncome')}</p>
                            <p class="value" style="color: var(--accent-success);" id="fin-total-income">LKR 0</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-info">
                            <p class="label">${t('totalExpense')}</p>
                            <p class="value" style="color: var(--accent-error);" id="fin-total-expense">LKR 0</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-info">
                            <p class="label">${t('netProfit')}</p>
                            <p class="value" id="fin-net-profit">LKR 0</p>
                        </div>
                    </div>
                </div>

                <div class="grid-2">
                    <div class="form-container" style="margin-top: 0;">
                        <h3 class="mb-20">${t('addTransaction')}</h3>
                        <form id="transaction-form" onsubmit="handleTransactionSubmission(event)">
                            <div class="form-group">
                                <label>${t('category')}</label>
                                <input type="text" id="trans-desc" placeholder="Ex: Electricity, Shop Rent, Part Sales" required>
                            </div>
                            <div class="grid-2">
                                <div class="form-group">
                                    <label>${t('status')}</label>
                                    <select id="trans-type">
                                        <option value="income">${t('income')}</option>
                                        <option value="expense" selected>${t('expense')}</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label>${t('amount')} (LKR)</label>
                                    <input type="number" id="trans-amt" placeholder="0" required>
                                </div>
                            </div>
                            <div class="form-group">
                                <label>Date</label>
                                <input type="date" id="trans-date" value="${new Date().toISOString().split('T')[0]}" required>
                            </div>
                            <button type="submit" class="btn btn-primary" style="width: 100%;">
                                <i class="fas fa-plus"></i> ${t('addTransaction')}
                            </button>
                        </form>
                    </div>

                    <div class="table-container" style="margin-top: 0; display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 20px;">
                        <h3 class="mb-20">Financial Overview</h3>
                        <div style="width: 100%; max-width: 300px; height: 300px;">
                            <canvas id="financeChart"></canvas>
                        </div>
                    </div>
                </div>

                <div class="table-container">
                    <div style="padding: 20px; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
                        <h3>${t('transactionHistory')}</h3>
                        <button class="btn btn-primary" onclick="generateFinancePDF()">
                            <i class="fas fa-file-pdf"></i> ${t('downloadFinanceReport')}
                        </button>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>${t('category')}</th>
                                <th>Type</th>
                                <th>${t('amount')}</th>
                                <th>${t('actions')}</th>
                            </tr>
                        </thead>
                        <tbody id="transactions-body">
                            <!-- Populated by JS -->
                        </tbody>
                    </table>
                </div>
            `;
        case 'reports':
            return `
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-info">
                            <p class="label">Total Jobs (Overall)</p>
                            <p class="value">${AppState.jobs.length}</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-info">
                            <p class="label">Total Man-Hours</p>
                            <p class="value" id="total-man-hours">0h</p>
                        </div>
                    </div>
                </div>

                <div class="table-container">
                    <div style="padding: 20px; border-bottom: 1px solid rgba(255,255,255,0.05);">
                        <h3 style="font-family: 'Outfit';">Employee Performance Report</h3>
                        <p style="font-size: 0.8rem; color: var(--text-muted);">Based on standard 8-hour daily target.</p>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Employee</th>
                                <th>Work Description</th>
                                <th>Hours Today</th>
                                <th>Performance %</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="performance-body">
                            <!-- Populated by JS -->
                        </tbody>
                    </table>
                </div>

                <div class="table-container" style="margin-top: 40px;">
                    <div style="padding: 20px; border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; justify-content: space-between; align-items: center;">
                        <h3 style="font-family: 'Outfit';">Individual Employee Performance (PDF)</h3>
                    </div>
                    <div style="padding: 20px; background: var(--dark-elevated); margin: 20px; border-radius: var(--border-radius);">
                        <div class="form-group" style="margin-bottom: 0; display: flex; gap: 20px; align-items: flex-end;">
                            <div style="flex: 1;">
                                <label>Select Employee to Generate Full Report</label>
                                <select id="report-emp-select" style="width: 100%;">
                                    ${AppState.employees.map(e => `<option value="${e.id}">${e.name}</option>`).join('')}
                                </select>
                            </div>
                            <button class="btn btn-primary" onclick="generateEmployeePDF()">
                                <i class="fas fa-file-pdf"></i> Download PDF Report
                            </button>
                        </div>
                    </div>
                </div>

                <div class="table-container">
                    <div style="padding: 20px; border-bottom: 1px solid rgba(255,255,255,0.05);">
                        <h3 style="font-family: 'Outfit';">Daily Job Financial Summary</h3>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Job No</th>
                                <th>Advances Received</th>
                                <th>Expenses Spent</th>
                                <th>Net Cash Flow</th>
                            </tr>
                        </thead>
                        <tbody id="financial-body">
                            <!-- Populated by JS -->
                        </tbody>
                    </table>
                </div>
            `;

        case 'attendance':
            return `
                <div class="form-container mb-20">
                    <h3 class="mb-20">Mark Daily Attendance</h3>
                    <div class="grid-2">
                        <div class="form-group m-0">
                            <label>Select Employee</label>
                            <select id="attn-emp-select">
                                ${AppState.employees.map(e => `<option value="${e.id}">${e.name}</option>`).join('')}
                            </select>
                        </div>
                        <div class="grid-2 m-0" style="gap: 10px; align-items: flex-end;">
                            <button class="btn btn-primary m-0" onclick="handleCheckIn()" style="padding: 12px 10px;">
                                <i class="fas fa-sign-in-alt"></i> Check In
                            </button>
                            <button class="btn m-0" onclick="handleCheckOut()" style="background: var(--secondary); color: white; padding: 12px 10px;">
                                <i class="fas fa-sign-out-alt"></i> Check Out
                            </button>
                        </div>
                    </div>
                </div>

                <div class="table-container" style="margin-bottom: 40px;">
                    <div style="padding: 20px; border-bottom: 1px solid rgba(255,255,255,0.05);">
                        <h3 style="font-family: 'Outfit';">Today's Attendance Logs</h3>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Employee</th>
                                <th>Check In</th>
                                <th>Check Out</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="attendance-today-body">
                            <!-- Populated by JS -->
                        </tbody>
                    </table>
                </div>

                <div class="table-container">
                    <div style="padding: 20px; border-bottom: 1px solid rgba(255,255,255,0.05);">
                        <h3 style="font-family: 'Outfit';">Monthly Attendance Summary (${new Date().toLocaleString('default', { month: 'long' })})</h3>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Employee</th>
                                <th>Days Present</th>
                                <th>Attendance %</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody id="attendance-monthly-body">
                            <!-- Populated by JS -->
                        </tbody>
                    </table>
                </div>
            `;

        case 'employees':
            return `
                <div class="form-container mb-20">
                    <h3 class="mb-20">${t('employees')}</h3>
                    <form id="emp-reg-form" onsubmit="handleEmployeeRegistration(event)">
                        <div class="grid-2">
                            <div class="form-group">
                                <label>${t('empName')}</label>
                                <input type="text" id="emp-name" placeholder="Full Name" required>
                            </div>
                            <div class="form-group">
                                <label>${t('nic')}</label>
                                <input type="text" id="emp-nic" placeholder="e.g., 951234567V" required>
                            </div>
                        </div>
                        <div class="grid-2">
                            <div class="form-group">
                                <label>${t('phone')}</label>
                                <input type="text" id="emp-phone" placeholder="e.g., 077 123 4567" required>
                            </div>
                            <div class="form-group">
                                <label>${t('photo')}</label>
                                <input type="file" id="emp-image" accept="image/*" class="form-control" style="padding: 8px;">
                            </div>
                        </div>
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-user-plus"></i> ${t('employees')}
                        </button>
                    </form>
                </div>

                <div class="table-container">
                    <div style="padding: 20px; border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 15px;">
                        <h3 style="font-family: 'Outfit'; margin: 0;">${t('employees')}</h3>
                        <div class="search-box" style="position: relative; width: 300px;">
                            <i class="fas fa-search" style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--text-muted); font-size: 0.9rem;"></i>
                            <input type="text" id="emp-search" placeholder="${t('searchEmployee')}" oninput="filterEmployees()" 
                                style="width: 100%; padding: 10px 15px 10px 38px; border-radius: 25px; border: 1px solid var(--border-color); background: var(--bg-elevated); color: var(--text-main); outline: none;">
                        </div>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>${t('photo')}</th>
                                <th>${t('empName')}</th>
                                <th>${t('nic')}</th>
                                <th>${t('phone')}</th>
                                <th>${t('status')}</th>
                                <th>${t('actions')}</th>
                            </tr>
                        </thead>
                        <tbody id="employees-table-body">
                            ${AppState.employees.map(e => `
                                <tr>
                                    <td>
                                        <div class="emp-table-img">
                                            ${e.image ? `<img src="${e.image}" alt="${e.name}">` : `<i class="fas fa-user"></i>`}
                                        </div>
                                    </td>
                                    <td style="font-weight: 600;">${e.name}</td>
                                    <td>${e.nic || 'N/A'}</td>
                                    <td>${e.phone || 'N/A'}</td>
                                    <td><span class="badge-high">● ${t('active')}</span></td>
                                    <td>
                                        <button class="btn-icon btn-delete" onclick="deleteEmployee(${e.id})" title="${t('actions')}">
                                            <i class="fas fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
    }
};

// --- CRUD Logic ---
const deleteJob = (jobNo) => {
    if (confirm(`Delete Job ${jobNo} and all its entries?`)) {
        AppState.jobs = AppState.jobs.filter(j => j.jobNo !== jobNo);
        AppState.dailyEntries = AppState.dailyEntries.filter(e => e.jobNo !== jobNo);
        saveData();
        renderView(AppState.currentView);
    }
};

const deleteEntry = (id) => {
    if (confirm("Delete this work entry?")) {
        AppState.dailyEntries = AppState.dailyEntries.filter(e => e.id !== id);
        saveData();
        renderView(AppState.currentView);
    }
};

const deleteEmployee = (id) => {
    if (confirm("Remove this employee from the system?")) {
        AppState.employees = AppState.employees.filter(e => e.id !== id);
        saveData();
        renderView(AppState.currentView);
    }
};

const deleteAttendanceRecord = (id) => {
    if (confirm("Delete this attendance record?")) {
        AppState.attendance = AppState.attendance.filter(a => a.id !== id);
        saveData();
        initAttendance();
    }
};

// --- Form Handlers ---
const handleJobRegistration = (e) => {
    e.preventDefault();
    const jobNo = document.getElementById('job-no').value;
    const description = document.getElementById('job-desc').value;
    const client = document.getElementById('client-name').value;

    if (AppState.jobs.find(j => j.jobNo === jobNo)) {
        alert("Job number already exists!");
        return;
    }

    AppState.jobs.push({
        jobNo,
        description,
        client,
        dateCreated: new Date().toISOString()
    });

    saveData();
    alert("Job Registered Successfully!");
    renderView('dashboard');
};

const handleDailyEntry = (e) => {
    e.preventDefault();

    // Aggregate Tasks
    const taskRows = document.querySelectorAll('.task-row');
    let totalTime = 0;
    let workDoneParts = [];

    taskRows.forEach(row => {
        const desc = row.querySelector('.task-desc').value;
        const time = parseFloat(row.querySelector('.task-time').value) || 0;
        if (desc && time > 0) {
            workDoneParts.push(desc);
            totalTime += time;
        }
    });

    if (workDoneParts.length === 0) {
        alert("Please add at least one task with time spent.");
        return;
    }

    const entry = {
        id: Date.now(),
        date: new Date().toISOString().split('T')[0],
        jobNo: "GENERAL", // No longer linked to a specific job from dropdown
        employee: document.getElementById('employee-select').value,
        workDone: workDoneParts.join(" | "), // Store multiple tasks separated by pipes
        timeSpent: totalTime,
        partsUsed: document.getElementById('parts-used').value,
        advance: parseFloat(document.getElementById('advance-amt').value) || 0,
        expenses: parseFloat(document.getElementById('expenses-amt').value) || 0
    };

    AppState.dailyEntries.push(entry);
    saveData();
    alert("Daily Entry Saved! Total time: " + totalTime + "h");
    renderView('dashboard');
};

const addTaskRow = () => {
    const container = document.getElementById('tasks-container');
    const newRow = document.createElement('div');
    newRow.className = 'task-row view-animate';
    newRow.innerHTML = `
        <div class="form-group" style="margin-bottom: 0;">
            <textarea class="task-desc" rows="1" placeholder="Task description..." required style="resize: none;"></textarea>
        </div>
        <div class="form-group" style="margin-bottom: 0;">
            <input type="number" class="task-time" step="0.5" placeholder="Hours" required>
        </div>
        <div style="padding-top: 8px;">
            <button type="button" class="btn-icon btn-delete" onclick="this.closest('.task-row').remove()" title="Remove Task">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    container.appendChild(newRow);
};

const handleEmployeeRegistration = async (e) => {
    e.preventDefault();
    const name = document.getElementById('emp-name').value;
    const nic = document.getElementById('emp-nic').value;
    const phone = document.getElementById('emp-phone').value;
    const imageFile = document.getElementById('emp-image').files[0];

    let imageData = "";
    if (imageFile) {
        imageData = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(imageFile);
        });
    }

    const newEmp = {
        id: AppState.employees.length > 0 ? Math.max(...AppState.employees.map(emp => emp.id)) + 1 : 1,
        name,
        nic,
        phone,
        image: imageData
    };

    AppState.employees.push(newEmp);
    saveData();
    alert("Employee Registered Successfully!");
    renderView('employees');
};

const handleAdminUpdate = (e) => {
    e.preventDefault();
    const newPhone = document.getElementById('admin-phone-input').value;
    AppState.adminPhone = newPhone;
    saveData();
    alert("Admin phone number updated successfully!");
    renderView('dashboard');
};

const handleCheckIn = () => {
    const empId = parseInt(document.getElementById('attn-emp-select').value);
    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const existing = AppState.attendance.find(a => a.empId === empId && a.date === today);
    if (existing) {
        alert("Employee already checked in today!");
        return;
    }

    AppState.attendance.push({
        id: Date.now(),
        empId,
        date: today,
        checkIn: now,
        checkOut: null
    });

    saveData();
    initAttendance();
};

const handleCheckOut = () => {
    const empId = parseInt(document.getElementById('attn-emp-select').value);
    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const existingIndex = AppState.attendance.findIndex(a => a.empId === empId && a.date === today);
    if (existingIndex === -1) {
        alert("Employee has not checked in today!");
        return;
    }

    if (AppState.attendance[existingIndex].checkOut) {
        alert("Employee already checked out!");
        return;
    }

    AppState.attendance[existingIndex].checkOut = now;
    saveData();
    initAttendance();

    // Trigger Admin Notification
    const emp = AppState.employees.find(e => e.id === empId);
    showSMSToast(`Employee ${emp.name} has Checked Out at ${now}.`);
};

const showSMSToast = (message) => {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'sms-toast';
    toast.innerHTML = `
        <div class="header">
            <i class="fas fa-sms"></i> Admin SMS Notification
        </div>
        <div class="body">
            <b>To: Admin (${AppState.adminPhone})</b><br>
            ${message}
        </div>
        <div class="time">Just now</div>
    `;

    container.appendChild(toast);

    // Simulation log for real API
    console.log(`[SMS GATEWAY] Sending to ${AppState.adminPhone}: ${message}`);

    // Remove toast after 5 seconds
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.5s ease forwards';
        setTimeout(() => toast.remove(), 500);
    }, 5000);
};

const handleLogin = (e) => {
    e.preventDefault();
    const user = document.getElementById('login-user').value;
    const pass = document.getElementById('login-pass').value;

    if (user === AppState.adminCreds.user && pass === AppState.adminCreds.pass) {
        AppState.isAdmin = true;
        renderView('dashboard');
    } else {
        document.getElementById('login-error').style.display = 'block';
    }
};

const handleLogout = () => {
    AppState.isAdmin = false;
    renderView('daily-details');
};

// --- PDF Generation ---
const generateEmployeePDF = () => {
    const empId = parseInt(document.getElementById('report-emp-select').value);
    const emp = AppState.employees.find(e => e.id === empId);
    if (!emp) return;

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Header
    doc.setFillColor(44, 62, 80);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text("ADVANCE MACHINERY", 15, 25);
    doc.setFontSize(10);
    doc.text("Performance & Work History Report", 15, 33);

    // Employee Details
    doc.setTextColor(40, 40, 40);
    doc.setFontSize(14);
    doc.text(`Employee Details`, 15, 55);
    doc.setFontSize(10);
    doc.text(`Name: ${emp.name}`, 15, 65);
    doc.text(`NIC: ${emp.nic || 'N/A'}`, 15, 72);
    doc.text(`Phone: ${emp.phone || 'N/A'}`, 15, 79);
    doc.text(`Report Date: ${new Date().toLocaleDateString()}`, 150, 65);

    // Summary Stats
    const empEntries = AppState.dailyEntries.filter(e => e.employee === emp.name);
    const totalHours = empEntries.reduce((sum, e) => sum + e.timeSpent, 0);
    const rawPerf = empEntries.length > 0 ? ((totalHours / (8 * empEntries.length)) * 100) : 0;
    const avgPerf = Math.min(rawPerf, 100).toFixed(1);
    const totalJobs = [...new Set(empEntries.map(e => e.jobNo))].length;

    doc.autoTable({
        startY: 85,
        head: [['Metric', 'Value']],
        body: [
            ['Total Jobs Worked', totalJobs],
            ['Total Man-Hours Logged', `${totalHours} Hours`],
            ['Average Daily Performance', `${avgPerf}%`],
            ['Total Work Entries', empEntries.length]
        ],
        theme: 'striped',
        headStyles: { fillColor: [255, 140, 0] }
    });

    // Work Details Table
    doc.setFontSize(14);
    doc.text(`Detailed Work Log`, 15, doc.lastAutoTable.finalY + 15);

    const workRows = empEntries.map(e => [
        e.date,
        e.jobNo,
        e.workDone.split(' | ').map(t => `• ${t}`).join('\n'),
        `${e.timeSpent}h`
    ]);

    doc.autoTable({
        startY: doc.lastAutoTable.finalY + 20,
        head: [['Date', 'Job No', 'Description', 'Time']],
        body: workRows.length > 0 ? workRows : [['N/A', 'N/A', 'No work records found', 'N/A']],
        theme: 'grid',
        styles: { fontSize: 8, cellPadding: 2, valign: 'middle' },
        columnStyles: { 2: { cellWidth: 80 } }, // Give more width to description
        headStyles: { fillColor: [44, 62, 80] }
    });

    // Attendance Summary
    const attnLogs = AppState.attendance.filter(a => a.empId === empId);
    doc.setFontSize(14);
    doc.text(`Recent Attendance History`, 15, doc.lastAutoTable.finalY + 15);

    const attnRows = attnLogs.map(a => [
        a.date,
        a.checkIn,
        a.checkOut || 'Working',
    ]).slice(-10);

    doc.autoTable({
        startY: doc.lastAutoTable.finalY + 20,
        head: [['Date', 'Check In', 'Check Out']],
        body: attnRows.length > 0 ? attnRows : [['N/A', 'N/A', 'No attendance logs found']],
        theme: 'grid',
        headStyles: { fillColor: [44, 62, 80] }
    });

    doc.save(`Report_${emp.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`);
};

const generateFinancePDF = () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Header
    doc.setFillColor(37, 99, 235); // Primary Blue
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text("ADVANCE MACHINERY", 15, 25);
    doc.setFontSize(10);
    doc.text("Financial Summary & Transaction History", 15, 33);

    // Summary Section
    const workIncome = AppState.dailyEntries.reduce((sum, e) => sum + e.advance, 0);
    const workExpense = AppState.dailyEntries.reduce((sum, e) => sum + e.expenses, 0);
    const transIncome = AppState.transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const transExpense = AppState.transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

    const totalIn = workIncome + transIncome;
    const totalOut = workExpense + transExpense;
    const net = totalIn - totalOut;

    doc.setTextColor(40, 40, 40);
    doc.setFontSize(14);
    doc.text(`Financial Overview`, 15, 55);

    doc.autoTable({
        startY: 65,
        head: [['Metric', 'Amount (LKR)']],
        body: [
            ['Workshop Revenue (Jobs)', workIncome.toLocaleString()],
            ['Workshop Expenses (Jobs)', workExpense.toLocaleString()],
            ['Other Specialized Income', transIncome.toLocaleString()],
            ['Other Specialized Expenses', transExpense.toLocaleString()],
            ['TOTAL COMBINED INCOME', { content: totalIn.toLocaleString(), styles: { fontStyle: 'bold', textColor: [16, 185, 129] } }],
            ['TOTAL COMBINED EXPENSES', { content: totalOut.toLocaleString(), styles: { fontStyle: 'bold', textColor: [239, 68, 68] } }],
            ['NET PROFIT / LOSS', { content: net.toLocaleString(), styles: { fontStyle: 'bold', textColor: net >= 0 ? [16, 185, 129] : [239, 68, 68] } }]
        ],
        theme: 'striped',
        headStyles: { fillColor: [37, 99, 235] }
    });

    // Detailed Transactions
    doc.setFontSize(14);
    doc.text(`Transaction History`, 15, doc.lastAutoTable.finalY + 15);

    const transRows = AppState.transactions.sort((a, b) => new Date(b.date) - new Date(a.date)).map(t => [
        t.date,
        t.description,
        t.type.toUpperCase(),
        `${t.type === 'income' ? '+' : '-'} LKR ${t.amount.toLocaleString()}`
    ]);

    doc.autoTable({
        startY: doc.lastAutoTable.finalY + 20,
        head: [['Date', 'Category/Description', 'Type', 'Amount']],
        body: transRows.length > 0 ? transRows : [['-', 'No transactions recorded', '-', '-']],
        theme: 'grid',
        headStyles: { fillColor: [44, 62, 80] },
        styles: { fontSize: 9 }
    });

    doc.save(`Finance_Report_${new Date().toISOString().split('T')[0]}.pdf`);
};

// --- Initialization Logic ---
const initDashboard = () => {
    const today = new Date().toISOString().split('T')[0];
    const todayEntries = AppState.dailyEntries.filter(e => e.date === today);

    const recentBody = document.getElementById('recent-activities-body');
    const recent = [...AppState.dailyEntries].reverse().slice(0, 5);

    if (recent.length === 0) {
        recentBody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--text-muted);">No recent activity recorded</td></tr>';
    } else {
        recentBody.innerHTML = recent.map(e => `
            <tr>
                <td style="font-weight: 700; color: var(--primary);">${e.jobNo}</td>
                <td>${e.employee}</td>
                <td title="${e.workDone}">${e.workDone.substring(0, 30)}...</td>
                <td>${e.timeSpent}h</td>
                <td style="color: var(--accent-error);">LKR ${e.expenses}</td>
                <td>
                    <button class="btn-icon btn-delete" onclick="deleteEntry(${e.id})" title="Delete Entry">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }

    const totalHours = todayEntries.reduce((sum, e) => sum + e.timeSpent, 0);
    const totalRev = todayEntries.reduce((sum, e) => sum + e.advance, 0);
    const rawPerf = todayEntries.length > 0 ? (totalHours / (8 * todayEntries.length) * 100) : 0;
    const avgPerf = Math.min(rawPerf, 100).toFixed(1);

    const hElem = document.getElementById('total-hours-today');
    if (hElem) hElem.textContent = `${totalHours}h`;
    const rElem = document.getElementById('today-revenue');
    if (rElem) rElem.textContent = `LKR ${totalRev.toLocaleString()}`;
    const pElem = document.getElementById('avg-performance');
    if (pElem) pElem.textContent = `${avgPerf}%`;
};

const initReports = () => {
    const today = new Date().toISOString().split('T')[0];
    const todayEntries = AppState.dailyEntries.filter(e => e.date === today);

    const perfBody = document.getElementById('performance-body');
    if (perfBody) {
        if (todayEntries.length === 0) {
            perfBody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No entries for today yet.</td></tr>';
        } else {
            perfBody.innerHTML = todayEntries.map(e => {
                const rawPerf = (e.timeSpent / 8) * 100;
                const perfPercent = Math.min(rawPerf, 100);
                const statusClass = perfPercent >= 90 ? 'badge-high' : (perfPercent >= 50 ? 'badge-mid' : 'badge-low');
                const statusText = perfPercent >= 90 ? 'Excellent' : (perfPercent >= 50 ? 'Steady' : 'Low Output');

                return `
                <tr>
                    <td style="font-weight: 600;">${e.employee}</td>
                    <td>${e.workDone.substring(0, 40)}...</td>
                    <td>${e.timeSpent}h</td>
                    <td>
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <span>${perfPercent.toFixed(0)}%</span>
                            <div class="performance-bar" style="flex-grow: 1;">
                                <div class="performance-fill" style="width: ${Math.min(perfPercent, 100)}%; background: ${perfPercent >= 90 ? 'var(--accent-success)' : 'var(--primary)'}"></div>
                            </div>
                        </div>
                    </td>
                    <td><span class="${statusClass}">${statusText}</span></td>
                    <td>
                        <button class="btn-icon btn-delete" onclick="deleteEntry(${e.id})" title="Delete entry">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            }).join('');
        }
    }

    const finBody = document.getElementById('financial-body');
    if (finBody) {
        const jobTotals = {};
        todayEntries.forEach(e => {
            if (!jobTotals[e.jobNo]) jobTotals[e.jobNo] = { advance: 0, expenses: 0 };
            jobTotals[e.jobNo].advance += e.advance;
            jobTotals[e.jobNo].expenses += e.expenses;
        });

        const jobsFound = Object.keys(jobTotals);
        if (jobsFound.length === 0) {
            finBody.innerHTML = '<tr><td colspan="4" style="text-align: center;">No financial transactions today.</td></tr>';
        } else {
            finBody.innerHTML = jobsFound.map(jobNo => {
                const net = jobTotals[jobNo].advance - jobTotals[jobNo].expenses;
                return `
                <tr>
                    <td style="font-weight: 700;">${jobNo}</td>
                    <td style="color: var(--accent-success);">+ LKR ${jobTotals[jobNo].advance.toLocaleString()}</td>
                    <td style="color: var(--accent-error);">- LKR ${jobTotals[jobNo].expenses.toLocaleString()}</td>
                    <td style="font-weight: bold; color: ${net >= 0 ? 'var(--white)' : 'var(--accent-error)'}">${net >= 0 ? '+' : ''} LKR ${net.toLocaleString()}</td>
                </tr>
            `;
            }).join('');
        }
    }

    const totalManHours = AppState.dailyEntries.reduce((sum, e) => sum + e.timeSpent, 0);
    const tmhElem = document.getElementById('total-man-hours');
    if (tmhElem) tmhElem.textContent = `${totalManHours}h`;
};

const initAttendance = () => {
    const today = new Date().toISOString().split('T')[0];
    const todayLogs = AppState.attendance.filter(a => a.date === today);
    const todayBody = document.getElementById('attendance-today-body');

    if (todayBody) {
        if (todayLogs.length === 0) {
            todayBody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No attendance marked for today.</td></tr>';
        } else {
            todayBody.innerHTML = todayLogs.map(log => {
                const emp = AppState.employees.find(e => e.id === log.empId) || { name: "Unknown" };
                return `
                <tr>
                    <td style="font-weight: 600;">${emp.name}</td>
                    <td style="color: var(--accent-success); font-weight: 700;">${log.checkIn}</td>
                    <td style="color: var(--primary); font-weight: 700;">${log.checkOut || '--:--'}</td>
                    <td>
                        <span class="${log.checkOut ? 'badge-high' : 'badge-mid'}">
                            ${log.checkOut ? 'Completed' : 'Working'}
                        </span>
                    </td>
                    <td>
                        <button class="btn-icon btn-delete" onclick="deleteAttendanceRecord(${log.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            }).join('');
        }
    }

    const monthlyBody = document.getElementById('attendance-monthly-body');
    if (monthlyBody) {
        const monthNow = new Date().getMonth();
        const yearNow = new Date().getFullYear();

        const monthDates = AppState.attendance
            .filter(a => {
                const d = new Date(a.date);
                return d.getMonth() === monthNow && d.getFullYear() === yearNow;
            })
            .map(a => a.date);

        const uniqueDates = [...new Set(monthDates)];
        const expectedDays = uniqueDates.length || 22;

        monthlyBody.innerHTML = AppState.employees.map(emp => {
            const empLogs = AppState.attendance.filter(a => {
                const d = new Date(a.date);
                return a.empId === emp.id && d.getMonth() === monthNow && d.getFullYear() === yearNow;
            });

            const daysPresent = empLogs.length;
            const attnPercent = ((daysPresent / expectedDays) * 100).toFixed(0);
            const statusClass = attnPercent >= 90 ? 'badge-high' : (attnPercent >= 70 ? 'badge-mid' : 'badge-low');

            return `
            <tr>
                <td style="font-weight: 600;">${emp.name}</td>
                <td style="font-weight: 700;">${daysPresent} Days</td>
                <td>
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <span>${attnPercent}%</span>
                        <div class="performance-bar" style="flex-grow: 1; width: 60px;">
                            <div class="performance-fill" style="width: ${Math.min(attnPercent, 100)}%; background: ${attnPercent >= 90 ? 'var(--accent-success)' : 'var(--primary)'}"></div>
                        </div>
                    </div>
                </td>
                <td><span class="${statusClass}">${attnPercent >= 90 ? 'Excellent' : (attnPercent >= 70 ? 'Regular' : 'Irregular')}</span></td>
            </tr>
        `;
        }).join('');
    }
};

// --- Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
    // Theme Management
    const savedTheme = localStorage.getItem('am_theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        const icon = document.querySelector('#theme-toggle i');
        if (icon) icon.className = 'fas fa-sun';
    }

    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', toggleTheme);
    }

    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const dateElem = document.getElementById('display-date');
    if (dateElem) dateElem.textContent = new Date().toLocaleDateString('en-US', options);

    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.addEventListener('click', () => {
            renderView(btn.dataset.view);
            // Close sidebar on mobile after clicking
            if (window.innerWidth <= 768) {
                toggleSidebar(false);
            }
        });
    });

    // Mobile Sidebar Toggles
    const menuToggle = document.getElementById('menu-toggle');
    const closeSidebar = document.getElementById('close-sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');

    if (menuToggle) menuToggle.addEventListener('click', () => toggleSidebar(true));
    if (closeSidebar) closeSidebar.addEventListener('click', () => toggleSidebar(false));
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', () => toggleSidebar(false));

    renderView('dashboard');
});

const handleTransactionSubmission = (e) => {
    e.preventDefault();
    const desc = document.getElementById('trans-desc').value;
    const type = document.getElementById('trans-type').value;
    const amount = parseFloat(document.getElementById('trans-amt').value);
    const date = document.getElementById('trans-date').value;

    const newTransaction = {
        id: Date.now(),
        description: desc,
        type: type,
        amount: amount,
        date: date
    };

    AppState.transactions.push(newTransaction);
    saveData();
    initFinance();
    e.target.reset();
    document.getElementById('trans-date').value = new Date().toISOString().split('T')[0];
};

const deleteTransaction = (id) => {
    if (confirm("Delete this transaction?")) {
        AppState.transactions = AppState.transactions.filter(t => t.id !== id);
        saveData();
        initFinance();
    }
};

const initFinance = () => {
    const transBody = document.getElementById('transactions-body');
    const sorted = [...AppState.transactions].sort((a, b) => new Date(b.date) - new Date(a.date));

    // Combine with work entries (existing revenue/expenses)
    const workIncome = AppState.dailyEntries.reduce((sum, e) => sum + e.advance, 0);
    const workExpense = AppState.dailyEntries.reduce((sum, e) => sum + e.expenses, 0);

    const transIncome = AppState.transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const transExpense = AppState.transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

    const totalIn = workIncome + transIncome;
    const totalOut = workExpense + transExpense;
    const net = totalIn - totalOut;

    const inElem = document.getElementById('fin-total-income');
    const outElem = document.getElementById('fin-total-expense');
    const netElem = document.getElementById('fin-net-profit');

    if (inElem) inElem.textContent = `LKR ${totalIn.toLocaleString()}`;
    if (outElem) outElem.textContent = `LKR ${totalOut.toLocaleString()}`;
    if (netElem) {
        netElem.textContent = `LKR ${net.toLocaleString()}`;
        netElem.style.color = net >= 0 ? 'var(--accent-success)' : 'var(--accent-error)';
    }

    if (transBody) {
        if (sorted.length === 0) {
            transBody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No transactions recorded.</td></tr>';
        } else {
            transBody.innerHTML = sorted.map(t => `
                <tr>
                    <td>${t.date}</td>
                    <td style="font-weight: 500;">${t.description}</td>
                    <td><span class="${t.type === 'income' ? 'badge-high' : 'badge-low'}">${t.type.toUpperCase()}</span></td>
                    <td style="font-weight: 700; color: ${t.type === 'income' ? 'var(--accent-success)' : 'var(--accent-error)'}">
                        ${t.type === 'income' ? '+' : '-'} LKR ${t.amount.toLocaleString()}
                    </td>
                    <td>
                        <button class="btn-icon btn-delete" onclick="deleteTransaction(${t.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `).join('');
        }
    }

    initFinanceCharts(totalIn, totalOut);
};

let financeChart = null;
const initFinanceCharts = (income, expense) => {
    const ctx = document.getElementById('financeChart');
    if (!ctx) return;

    if (financeChart) financeChart.destroy();

    financeChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: [t('income'), t('expense')],
            datasets: [{
                data: [income, expense],
                backgroundColor: ['#10b981', '#ef4444'],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: document.body.classList.contains('light-mode') ? '#1e293b' : '#f1f5f9' }
                }
            }
        }
    });
};

const filterEmployees = () => {
    const query = document.getElementById('emp-search').value.toLowerCase();
    const tbody = document.getElementById('employees-table-body');

    if (!tbody) return;

    const filtered = AppState.employees.filter(e =>
        e.name.toLowerCase().includes(query) ||
        (e.nic && e.nic.toLowerCase().includes(query)) ||
        (e.phone && e.phone.toLowerCase().includes(query))
    );

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 20px;">No employees matching "${query}"</td></tr>`;
        return;
    }

    tbody.innerHTML = filtered.map(e => `
        <tr>
            <td>
                <div class="emp-table-img">
                    ${e.image ? `<img src="${e.image}" alt="${e.name}">` : `<i class="fas fa-user"></i>`}
                </div>
            </td>
            <td style="font-weight: 600;">${e.name}</td>
            <td>${e.nic || 'N/A'}</td>
            <td>${e.phone || 'N/A'}</td>
            <td><span class="badge-high">● ${t('active')}</span></td>
            <td>
                <button class="btn-icon btn-delete" onclick="deleteEmployee(${e.id})" title="${t('actions')}">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
};

const toggleSidebar = (show) => {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (show) {
        sidebar.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    } else {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
};

const toggleTheme = () => {
    const body = document.body;
    const isLight = body.classList.toggle('light-mode');
    const themeBtn = document.querySelector('#theme-toggle i');

    if (isLight) {
        themeBtn.className = 'fas fa-sun';
        localStorage.setItem('am_theme', 'light');
    } else {
        themeBtn.className = 'fas fa-moon';
        localStorage.setItem('am_theme', 'dark');
    }
};
