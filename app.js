const PreEndDB = {
    jobs: [
        { id: 101, title: "AI Research Intern", company: "DataTech Jordan", salary: "500 JOD", tags: ["Python", "ML"], date: "2026-02-07" },
        { id: 102, title: "Full Stack Developer", company: "Zain", salary: "900 JOD", tags: ["React", "Node.js"], date: "2026-02-06" }
    ],
    
    postJob: function(newJob) {
        this.jobs.unshift(newJob);
        this.saveData();
    },
    
    saveData: function() {
        localStorage.setItem('preend_jobs', JSON.stringify(this.jobs));
    },
    
    loadData: function() {
        const saved = localStorage.getItem('preend_jobs');
        if (saved) this.jobs = JSON.parse(saved);
    }
};

PreEndDB.loadData();