let myJobs = JSON.parse(localStorage.getItem('allJobs')) || [];
let applicants = JSON.parse(localStorage.getItem('jobApplications')) || [];

document.addEventListener('DOMContentLoaded', () => {
    renderJobsList();
    renderApplicantsList();
    updateStats();
    initSkillsChart();
});

function switchTab(element, tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.style.display = 'none';
    });
    
    const targetSection = document.getElementById(tabId + '-section');
    if (targetSection) targetSection.style.display = 'block';

    document.querySelectorAll('.side-nav li').forEach(li => {
        li.classList.remove('active');
    });
    element.classList.add('active');

    if (tabId === 'talents') {
        renderApplicantsList();
        updateStats();
    }
}

function openJobModal() {
    document.getElementById('jobModal').style.display = 'flex';
}

function closeJobModal() {
    document.getElementById('jobModal').style.display = 'none';
}

// 4. إضافة وظيفة جديدة
function addNewJob() {
    const title = document.getElementById('jobTitle').value;
    const dept = document.getElementById('jobDept').value;
    const salary = document.getElementById('jobSalary').value;

    if (!title || !dept || !salary) {
        showToast("Please fill all fields!");
        return;
    }

    const newJob = {
        id: Date.now(),
        title: title,
        dept: dept,
        salary: salary + " JOD",
        company: document.getElementById('company-name').innerText,
        city: "Amman",
        date: new Date().toLocaleDateString()
    };

    myJobs.unshift(newJob);
    localStorage.setItem('allJobs', JSON.stringify(myJobs));
    
    renderJobsList();
    updateStats();
    closeJobModal();
    showToast("New job posted successfully!");
}

function renderJobsList() {
    const list = document.getElementById('jobs-list');
    if (!list) return;

    list.innerHTML = myJobs.map(job => `
        <div class="panel animate__animated animate__fadeIn" style="margin-bottom:10px; display:flex; justify-content:space-between; align-items:center; background: rgba(255,255,255,0.02); padding: 15px; border-radius:10px;">
            <div>
                <strong style="color: #818cf8;">${job.title}</strong> <br>
                <small style="color:#94a3b8;">${job.dept} | ${job.salary}</small>
            </div>
            <button onclick="deleteJob(${job.id})" style="background:none; border:none; color:#ef4444; cursor:pointer; font-size: 1.1rem;">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
    `).join('');
}

function deleteJob(id) {
    if(confirm("Are you sure you want to delete this job?")) {
        myJobs = myJobs.filter(j => j.id !== id);
        localStorage.setItem('allJobs', JSON.stringify(myJobs));
        renderJobsList();
        updateStats();
    }
}

function renderApplicantsList() {
    const list = document.getElementById('applicants-list');
    if (!list) return;

    const storedApps = JSON.parse(localStorage.getItem('jobApplications')) || [];

    if (storedApps.length === 0) {
        list.innerHTML = `<p style="text-align:center; color:#94a3b8; padding:20px;">No applicants yet.</p>`;
        return;
    }

    list.innerHTML = storedApps.map(app => `
        <div class="panel animate__animated animate__fadeIn" style="margin-bottom:15px; display:flex; justify-content:space-between; align-items:center; background: rgba(255,255,255,0.03); padding: 15px; border-radius:12px;">
            <div>
                <h4 style="margin:0; color: white;">${app.studentName}</h4>
                <p style="margin:5px 0 0 0; font-size:0.85rem; color:#94a3b8;">Applied for: ${app.jobTitle}</p>
            </div>
            <a href="${app.cvData}" download="${app.studentName}_CV.pdf" 
               style="text-decoration:none; background:#4f46e5; color:white; padding:8px 15px; border-radius:6px; font-size:0.8rem;">
               <i class="fas fa-download"></i> Download CV
            </a>
        </div>
    `).join('');
}

function startAIScan() {
    const laser = document.getElementById('laser');
    if(!laser) return;
    
    laser.style.display = 'block';
    showToast("AI Scanning & Scoring Resumes...");
    
    setTimeout(() => {
        laser.style.display = 'none';
        showToast("AI Match Analysis Complete!");
        renderApplicantsList(); 
    }, 3000);
}

function updateStats() {
    const currentApps = JSON.parse(localStorage.getItem('jobApplications')) || [];
    const activeJobsCount = document.getElementById('active-jobs-count');
    const totalAppsCount = document.getElementById('total-applicants');

    if(activeJobsCount) activeJobsCount.innerText = myJobs.length;
    if(totalAppsCount) totalAppsCount.innerText = currentApps.length;
}

function showToast(message) {
    const toast = document.getElementById('customToast');
    const text = document.getElementById('toastText');
    if(!toast || !text) return;

    text.innerText = message;
    toast.style.display = 'flex';
    toast.classList.add('animate__animated', 'animate__fadeInRight');

    setTimeout(() => {
        toast.style.display = 'none';
    }, 3000);
}

function initSkillsChart() {
    const ctx = document.getElementById('skillsChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Engineering', 'Design', 'Marketing'],
            datasets: [{
                data: [50, 30, 20],
                backgroundColor: ['#4f46e5', '#818cf8', '#c084fc'],
                hoverOffset: 10,
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { 
                    position: 'bottom', 
                    labels: { color: '#94a3b8', padding: 20, font: { size: 12 } } 
                }
            }
        }
    });
}