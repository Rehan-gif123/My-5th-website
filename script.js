
const issuesData = [
    { id: 1, title: "Auth flow fix", desc: "The login redirect isn't working on Safari browsers.", status: "open", author: "Dev_Rahat", priority: "High", label: "Bug", date: "2026-03-01" },
    { id: 2, title: "Dark mode UI", desc: "Add support for system-level dark mode settings.", status: "closed", author: "Simra_J", priority: "Low", label: "Feature", date: "2026-03-05" },
    { id: 3, title: "API latency issues", desc: "Endpoints are taking more than 2 seconds to respond.", status: "open", author: "Ariful_I", priority: "Medium", label: "Backend", date: "2026-03-08" },
    { id: 4, title: "Refactor Navbar", desc: "Clean up the messy CSS in the main navigation component.", status: "closed", author: "Emon_H", priority: "Medium", label: "Refactor", date: "2026-03-09" },
];


const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;

        if (user === 'admin' && pass === 'admin123') {
            window.location.href = 'dashboard.html';
        } else {
            alert('Wrong username or password. Check the demo credentials!');
        }
    });
}


const grid = document.getElementById('issuesGrid');
const loader = document.getElementById('loading');

function renderIssues(data) {
    if (!grid) return;
    
    grid.innerHTML = '';
    loader.classList.remove('hidden');

  
    setTimeout(() => {
        loader.classList.add('hidden');
        
        if (data.length === 0) {
            grid.innerHTML = `<p class="col-span-full text-center text-slate-400 py-10 italic">No issues found.</p>`;
            return;
        }

        data.forEach(issue => {
            
            const borderColor = issue.status === 'open' ? 'border-t-4 border-emerald-500' : 'border-t-4 border-purple-500';
            
            const card = `
                <div onclick="openModal(${issue.id})" class="bg-white p-6 rounded-xl shadow-sm hover:shadow-md border border-slate-200 cursor-pointer transition-all hover:-translate-y-1 ${borderColor}">
                    <div class="flex justify-between items-start mb-3">
                        <h3 class="font-bold text-slate-800 leading-tight">${issue.title}</h3>
                    </div>
                    <p class="text-sm text-slate-500 line-clamp-2 mb-6">${issue.desc}</p>
                    <div class="flex justify-between items-center mt-auto">
                        <span class="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">${issue.label}</span>
                        <span class="text-[11px] text-slate-400 font-medium">${issue.date}</span>
                    </div>
                </div>
            `;
            grid.innerHTML += card;
        });
    }, 600);
}

function filterIssues(type) {
    
    ['all', 'open', 'closed'].forEach(t => {
        const btn = document.getElementById(`tab-${t}`);
        if (t === type) {
            btn.className = 'pb-3 border-b-2 border-indigo-600 text-indigo-600 font-bold transition-all';
        } else {
            btn.className = 'pb-3 border-b-2 border-transparent text-slate-400 font-medium hover:text-slate-600 transition-all';
        }
    });

    if (type === 'all') renderIssues(issuesData);
    else renderIssues(issuesData.filter(i => i.status === type));
}

function handleSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = issuesData.filter(i => i.title.toLowerCase().includes(query));
    renderIssues(filtered);
}

function openModal(id) {
    const issue = issuesData.find(i => i.id === id);
    const modal = document.getElementById('modal');
    const content = document.getElementById('modalContent');

    content.innerHTML = `
        <div class="flex items-center gap-2 mb-4">
             <span class="px-2 py-1 rounded text-[10px] font-black uppercase ${issue.status === 'open' ? 'bg-emerald-100 text-emerald-700' : 'bg-purple-100 text-purple-700'}">${issue.status}</span>
             <span class="text-slate-400 text-xs">${issue.date}</span>
        </div>
        <h2 class="text-2xl font-black text-slate-800 mb-3">${issue.title}</h2>
        <p class="text-slate-600 leading-relaxed mb-6 border-l-4 border-slate-100 pl-4 italic">"${issue.desc}"</p>
        
        <div class="grid grid-cols-2 gap-y-4 pt-4 border-t border-slate-100">
            <div>
                <p class="text-[10px] uppercase font-bold text-slate-400">Reporter</p>
                <p class="text-sm font-bold text-slate-700">${issue.author}</p>
            </div>
            <div>
                <p class="text-[10px] uppercase font-bold text-slate-400">Priority</p>
                <p class="text-sm font-bold text-slate-700">${issue.priority}</p>
            </div>
            <div>
                <p class="text-[10px] uppercase font-bold text-slate-400">Label</p>
                <p class="text-sm font-bold text-slate-700">${issue.label}</p>
            </div>
        </div>
    `;
    modal.classList.remove('hidden');

    setTimeout(() => modal.firstElementChild.classList.remove('scale-95'), 10);
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.firstElementChild.classList.add('scale-95');
    setTimeout(() => modal.classList.add('hidden'), 150);
}



const issues = [
    { id: 1, title: "Fix Navigation Menu", desc: "The navigation menu doesn't collapse properly...", status: "open", author: "john_doe", priority: "HIGH", label: "BUG", date: "1/15/2024" },
    { id: 2, title: "Dark Mode Toggle", desc: "Implement dark mode for the dashboard...", status: "closed", author: "jane_smith", priority: "LOW", label: "ENHANCEMENT", date: "1/12/2024" },
    { id: 3, title: "API Response Delay", desc: "The API is taking too long to respond during peak hours...", status: "open", author: "alice_w", priority: "MEDIUM", label: "PERFORMANCE", date: "1/20/2024" },
    { id: 4, title: "Update User Profile UI", desc: "The user profile page looks outdated and needs a refresh...", status: "closed", author: "bob_k", priority: "MEDIUM", label: "UI", date: "1/18/2024" },
];

const container = document.getElementById('issues-container');
const countEl = document.getElementById('issue-count');

function renderIssues(data) {
    countEl.innerText = `${data.length} Issues`;
    container.innerHTML = data.map(issue => `
        <div onclick="openModal(${issue.id})" class="bg-white rounded-lg shadow-sm border-t-4 ${issue.status === 'open' ? 'border-green-500' : 'border-purple-500'} p-5 cursor-pointer hover:shadow-md transition-all">
            <div class="flex justify-between items-center mb-3">
                <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-red-50 text-red-500 border border-red-100">${issue.priority}</span>
            </div>
            <h3 class="font-bold text-gray-800 mb-2 leading-tight">${issue.title}</h3>
            <p class="text-xs text-gray-500 mb-4 line-clamp-2">${issue.desc}</p>
            <div class="flex flex-wrap gap-2 mb-4">
                <span class="text-[10px] bg-orange-50 text-orange-600 px-2 py-1 rounded">● ${issue.label}</span>
                <span class="text-[10px] bg-yellow-50 text-yellow-600 px-2 py-1 rounded">HELP WANTED</span>
            </div>
            <div class="border-t pt-3 mt-auto">
                <p class="text-[11px] text-gray-400 font-medium">#${issue.id} by ${issue.author}</p>
                <p class="text-[11px] text-gray-400">${issue.date}</p>
            </div>
        </div>
    `).join('');
}


function filterIssues(type) {
   
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.replace('bg-indigo-600', 'bg-white');
        btn.classList.replace('text-white', 'text-gray-600');
    });
    const activeBtn = document.getElementById(`btn-${type}`);
    activeBtn.classList.replace('bg-white', 'bg-indigo-600');
    activeBtn.classList.replace('text-gray-600', 'text-white');

   
    const filtered = type === 'all' ? issues : issues.filter(i => i.status === type);
    

    container.innerHTML = `<div class="col-span-full flex justify-center py-10"><div class="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div></div>`;
    
    setTimeout(() => renderIssues(filtered), 500);
}


function handleSearch(query) {
    const filtered = issues.filter(i => i.title.toLowerCase().includes(query.toLowerCase()));
    renderIssues(filtered);
}

function openModal(id) {
    const issue = issues.find(i => i.id === id);
    const modal = document.getElementById('issue-modal');
    const content = document.getElementById('modal-content');
    
    content.innerHTML = `
        <h2 class="text-2xl font-bold mb-4">${issue.title}</h2>
        <p class="text-gray-600 mb-4">${issue.desc}</p>
        <div class="grid grid-cols-2 gap-4 text-sm">
            <p><strong>Status:</strong> ${issue.status.toUpperCase()}</p>
            <p><strong>Author:</strong> ${issue.author}</p>
            <p><strong>Priority:</strong> ${issue.priority}</p>
            <p><strong>Created:</strong> ${issue.date}</p>
        </div>
    `;
    modal.classList.replace('hidden', 'flex');
}

function closeModal() {
    document.getElementById('issue-modal').classList.replace('flex', 'hidden');
}


renderIssues(issues);

if (grid) renderIssues(issuesData);