// ===== GLOBAL STATE & CONFIG =====
let resumeData = {
    personal: {},
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    languages: [],
    achievements: []
};

let currentTemplate = 'modern';
let isDarkMode = false;
let entryCounters = {
    experience: 0,
    education: 0,
    projects: 0,
    certifications: 0,
    achievements: 0
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadFromLocalStorage();
    setupEventListeners();
    hideLoader();
    generateResumePreview();
});

// ===== CORE INITIALIZATION =====
function initializeApp() {
    console.log('🚀 ResumePro initialized - Enterprise Edition');
    
    // Add initial entries
    addExperienceEntry();
    addEducationEntry();
    addProjectEntry();
    addCertificationEntry();
    addAchievementEntry();
    
    // Default sample data
    document.getElementById('fullName').value = 'Abdul Suhel';
    document.getElementById('jobTitle').value = 'Full Stack Developer';
    document.getElementById('email').value = 'abdulsuhel@example.com';
    document.getElementById('phone').value = '+91 9876543210';
    document.getElementById('location').value = 'Siliguri, West Bengal';
}

function hideLoader() {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
    }, 2000);
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function() {
            switchSection(this.dataset.section);
        });
    });

    // Real-time form updates
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', debounce(generateResumePreview, 300));
    });

    // Theme toggle
    document.getElementById('toggleTheme').addEventListener('click', toggleTheme);

    // Template modal
    document.getElementById('templateBtn').addEventListener('click', showTemplateModal);
    
    // Modal close
    document.querySelector('.close-modal').addEventListener('click', hideTemplateModal);
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('templateModal');
        if (e.target === modal) hideTemplateModal();
    });

    // Form validation
    setupValidation();
}

// ===== SECTION NAVIGATION =====
function switchSection(sectionName) {
    // Update sidebar active state
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    event.target.classList.add('active');

    // Switch form sections
    document.querySelectorAll('.form-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionName + 'Section').classList.add('active');

    // Auto-scroll to section
    document.querySelector('.main-content').scrollIntoView({ behavior: 'smooth' });
}

// ===== THEME MANAGEMENT =====
function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    
    const icon = document.getElementById('toggleTheme').querySelector('i');
    icon.className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
    
    saveToLocalStorage();
}

function setupValidation() {
    const requiredFields = ['fullName', 'email', 'jobTitle'];
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        field.addEventListener('blur', function() {
            validateField(this);
        });
        field.addEventListener('input', function() {
            clearValidation(this);
        });
    });
}

function validateField(field) {
    const value = field.value.trim();
    const isValid = value !== '';
    
    const validationText = field.parentElement.querySelector('.validation-text');
    if (!isValid) {
        field.style.borderColor = 'var(--danger-color)';
        validationText.classList.add('show');
    } else {
        clearValidation(field);
    }
}

function clearValidation(field) {
    field.style.borderColor = '';
    const validationText = field.parentElement.querySelector('.validation-text');
    validationText.classList.remove('show');
}

// ===== DYNAMIC ENTRIES =====
function addExperienceEntry() {
    const container = document.getElementById('experienceEntries');
    const index = entryCounters.experience++;
    
    const entryHtml = `
        <div class="entry-item" data-entry="experience-${index}">
            <div class="entry-header">
                <input type="text" class="entry-title" placeholder="Job Title (e.g., Full Stack Developer)" required>
                <div class="entry-actions">
                    <input type="text" class="exp-company" placeholder="Company Name" style="width: 200px;">
                    <input type="text" class="exp-duration" placeholder="Duration (2023 - Present)" style="width: 150px;">
                    <button class="remove-entry" onclick="removeEntry('experience-${index}')">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
            <textarea class="exp-desc" rows="3" placeholder="Describe your role, responsibilities, and achievements..."></textarea>
        </div>
    `;
    
    container.insertAdjacentHTML('beforeend', entryHtml);
    attachEntryListeners(`experience-${index}`);
}

function addEducationEntry() {
    const container = document.getElementById('educationEntries');
    const index = entryCounters.education++;
    
    const entryHtml = `
        <div class="entry-item" data-entry="education-${index}">
            <div class="entry-header">
                <input type="text" class="entry-title" placeholder="Degree (e.g., B.Tech Computer Science)" required>
                <div class="entry-actions">
                    <input type="text" class="edu-school" placeholder="University/College" style="width: 250px;">
                    <input type="text" class="edu-year" placeholder="Year (2020 - 2024)" style="width: 120px;">
                    <button class="remove-entry" onclick="removeEntry('education-${index}')">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    container.insertAdjacentHTML('beforeend', entryHtml);
}

function addProjectEntry() {
    const container = document.getElementById('projectsEntries');
    const index = entryCounters.projects++;
    
    const entryHtml = `
        <div class="entry-item" data-entry="project-${index}">
            <div class="entry-header">
                <input type="text" class="entry-title" placeholder="Project Name" required>
                <div class="entry-actions">
                    <input type="url" class="project-link" placeholder="Live URL" style="width: 200px;">
                    <input type="url" class="project-github" placeholder="GitHub" style="width: 180px;">
                    <button class="remove-entry" onclick="removeEntry('project-${index}')">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
            <textarea rows="3" class="project-desc" placeholder="Project description, technologies used, and achievements..."></textarea>
        </div>
    `;
    
    container.insertAdjacentHTML('beforeend', entryHtml);
}

function addCertificationEntry() {
    const container = document.getElementById('certificationsEntries');
    const index = entryCounters.certifications++;
    
    const entryHtml = `
        <div class="entry-item" data-entry="certification-${index}">
            <div class="entry-header">
                <input type="text" class="entry-title" placeholder="Certification Name" required>
                <div class="entry-actions">
                    <input type="text" class="cert-issuer" placeholder="Issued by" style="width: 200px;">
                    <input type="text" class="cert-date" placeholder="Issue Date" style="width: 120px;">
                    <button class="remove-entry" onclick="removeEntry('certification-${index}')">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
            <input type="text" class="cert-link" placeholder="Certificate URL (optional)">
        </div>
    `;
    
    container.insertAdjacentHTML('beforeend', entryHtml);
}

function addAchievementEntry() {
    const container = document.getElementById('achievementsEntries');
    const index = entryCounters.achievements++;
    
    const entryHtml = `
        <div class="entry-item" data-entry="achievement-${index}">
            <div class="entry-header">
                <input type="text" class="entry-title" placeholder="Achievement Title" required>
                <div class="entry-actions">
                    <input type="text" class="ach-date" placeholder="Date" style="width: 150px;">
                    <button class="remove-entry" onclick="removeEntry('achievement-${index}')">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
            <textarea rows="2" class="ach-desc" placeholder="Description of achievement..."></textarea>
        </div>
    `;
    
    container.insertAdjacentHTML('beforeend', entryHtml);
}

function removeEntry(entryId) {
    const entry = document.querySelector(`[data-entry="${entryId}"]`);
    if (entry && confirm('Remove this entry?')) {
        entry.remove();
        generateResumePreview();
    }
}

function attachEntryListeners(entryId) {
    const entry = document.querySelector(`[data-entry="${entryId}"]`);
    if (entry) {
        const inputs = entry.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', debounce(generateResumePreview, 300));
        });
    }
}

// ===== SKILLS & LANGUAGES =====
function addSkill() {
    const skillName = document.getElementById('newSkill').value.trim();
    const skillLevel = document.getElementById('skillLevel').value;
    
    if (skillName) {
        resumeData.skills.push({ name: skillName, level: skillLevel });
        renderSkills();
        document.getElementById('newSkill').value = '';
        generateResumePreview();
    }
}

function addLanguage() {
    const languageName = document.getElementById('newLanguage').value.trim();
    const languageLevel = document.getElementById('languageLevel').value;
    
    if (languageName) {
        resumeData.languages.push({ name: languageName, level: languageLevel });
        renderLanguages();
        document.getElementById('newLanguage').value = '';
        generateResumePreview();
    }
}

function renderSkills() {
    const container = document.getElementById('skillsList');
    container.innerHTML = '';
    
    resumeData.skills.forEach((skill, index) => {
        const skillTag = document.createElement('div');
        skillTag.className = 'skill-tag';
        skillTag.innerHTML = `
            ${skill.name} 
            <span class="skill-level">${skill.level}</span>
            <button onclick="removeSkill(${index})" style="margin-left: 0.5rem; background: none; border: none; color: inherit; cursor: pointer;">
                <i class="fas fa-times"></i>
            </button>
        `;
        container.appendChild(skillTag);
    });
}

function renderLanguages() {
    const container = document.getElementById('languagesList');
    container.innerHTML = '';
    
    resumeData.languages.forEach((language, index) => {
        const langTag = document.createElement('div');
        langTag.className = 'language-tag';
        langTag.innerHTML = `
            ${language.name} 
            <span class="language-level">${language.level}</span>
            <button onclick="removeLanguage(${index})" style="margin-left: 0.5rem; background: none; border: none; color: inherit; cursor: pointer;">
                <i class="fas fa-times"></i>
            </button>
        `;
        container.appendChild(langTag);
    });
}

function removeSkill(index) {
    resumeData.skills.splice(index, 1);
    renderSkills();
    generateResumePreview();
}

function removeLanguage(index) {
    resumeData.languages.splice(index, 1);
    renderLanguages();
    generateResumePreview();
}

// ===== PHOTO UPLOAD =====
function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('photoPreview');
            preview.innerHTML = `<img src="${e.target.result}" alt="Profile Photo">`;
            resumeData.personal.photo = e.target.result;
            generateResumePreview();
        };
        reader.readAsDataURL(file);
    }
}

// ===== LIVE PREVIEW GENERATION =====
function generateResumePreview() {
    // Collect all data
    collectFormData();
    
    const preview = document.getElementById('resumePreview');
    preview.innerHTML = generateResumeHTML();
    
    // Apply current template
    applyTemplateStyles();
}

function collectFormData() {
    // Personal info
    resumeData.personal = {
        fullName: document.getElementById('fullName').value || 'John Doe',
        jobTitle: document.getElementById('jobTitle').value || 'Professional',
        email: document.getElementById('email').value || '',
        phone: document.getElementById('phone').value || '',
        location: document.getElementById('location').value || '',
        linkedin: document.getElementById('linkedin').value || '',
        github: document.getElementById('github').value || '',
        profileSummary: document.getElementById('profileSummary').value || '',
        photo: resumeData.personal.photo || ''
    };

    // Experience
    resumeData.experience = [];
    document.querySelectorAll('[data-entry^="experience-"]').forEach(entry => {
        const title = entry.querySelector('.entry-title').value;
        const company = entry.querySelector('.exp-company').value;
        const duration = entry.querySelector('.exp-duration').value;
        const desc = entry.querySelector('.exp-desc').value;
        
        if (title) {
            resumeData.experience.push({ title, company, duration, desc });
        }
    });

    // Education
    resumeData.education = [];
    document.querySelectorAll('[data-entry^="education-"]').forEach(entry => {
        const title = entry.querySelector('.entry-title').value;
        const school = entry.querySelector('.edu-school').value;
        const year = entry.querySelector('.edu-year').value;
        
        if (title) {
            resumeData.education.push({ title, school, year });
        }
    });

    // Projects, Certifications, Achievements (similar collection)
    collectProjects();
    collectCertifications();
    collectAchievements();
}

function collectProjects() {
    resumeData.projects = [];
    document.querySelectorAll('[data-entry^="project-"]').forEach(entry => {
        const title = entry.querySelector('.entry-title').value;
        const link = entry.querySelector('.project-link').value;
        const github = entry.querySelector('.project-github').value;
        const desc = entry.querySelector('.project-desc').value;
        
        if (title) {
            resumeData.projects.push({ title, link, github, desc });
        }
    });
}

function collectCertifications() {
    resumeData.certifications = [];
    document.querySelectorAll('[data-entry^="certification-"]').forEach(entry => {
        const title = entry.querySelector('.entry-title').value;
        const issuer = entry.querySelector('.cert-issuer').value;
        const date = entry.querySelector('.cert-date').value;
        const link = entry.querySelector('.cert-link').value;
        
        if (title) {
            resumeData.certifications.push({ title, issuer, date, link });
        }
    });
}

function collectAchievements() {
    resumeData.achievements = [];
    document.querySelectorAll('[data-entry^="achievement-"]').forEach(entry => {
        const title = entry.querySelector('.entry-title').value;
        const date = entry.querySelector('.ach-date').value;
        const desc = entry.querySelector('.ach-desc').value;
        
        if (title) {
            resumeData.achievements.push({ title, date, desc });
        }
    });
}

function generateResumeHTML() {
    const photoHtml = resumeData.personal.photo ? 
        `<img src="${resumeData.personal.photo}" alt="Profile" class="resume-photo">` : '';
    
    const contactHtml = `
        ${resumeData.personal.email ? `<a href="mailto:${resumeData.personal.email}" class="contact-link"><i class="fas fa-envelope"></i></a>` : ''}
        ${resumeData.personal.phone ? `<span class="contact-link"><i class="fas fa-phone"></i> ${resumeData.personal.phone}</span>` : ''}
        ${resumeData.personal.location ? `<span class="contact-link"><i class="fas fa-map-marker-alt"></i> ${resumeData.personal.location}</span>` : ''}
        ${resumeData.personal.linkedin ? `<a href="${resumeData.personal.linkedin}" class="contact-link"><i class="fab fa-linkedin"></i></a>` : ''}
        ${resumeData.personal.github ? `<a href="${resumeData.personal.github}" class="contact-link"><i class="fab fa-github"></i></a>` : ''}
    `.trim();

    let experienceHtml = '';
    resumeData.experience.forEach(exp => {
        experienceHtml += `
            <div class="resume-item">
                <div class="job-title">${exp.title}</div>
                <div class="company-duration">
                    ${exp.company ? `${exp.company} | ` : ''}${exp.duration || ''}
                </div>
                <div class="job-description">${exp.desc || ''}</div>
            </div>
        `;
    });

    let educationHtml = '';
    resumeData.education.forEach(edu => {
        educationHtml += `
            <div class="resume-item">
                <div class="job-title">${edu.title}</div>
                <div class="company-duration">${edu.school || ''} | ${edu.year || ''}</div>
            </div>
        `;
    });

    let skillsHtml = '';
    resumeData.skills.forEach(skill => {
        skillsHtml += `<span class="skill-tag-preview">${skill.name}</span>`;
    });

    let projectsHtml = '';
    resumeData.projects.forEach(project => {
        projectsHtml += `
            <div class="resume-item">
                <div class="job-title">${project.title}</div>
                ${project.link ? `<a href="${project.link}" class="project-link">Live Demo</a>` : ''}
                ${project.github ? `<a href="${project.github}" class="project-link">GitHub</a>` : ''}
                <div class="job-description">${project.desc || ''}</div>
            </div>
        `;
    });

    let certificationsHtml = '';
    resumeData.certifications.forEach(cert => {
        certificationsHtml += `
            <div class="resume-item">
                <div class="job-title">${cert.title}</div>
                <div class="company-duration">${cert.issuer || ''} | ${cert.date || ''}</div>
                ${cert.link ? `<a href="${cert.link}" class="project-link">View Certificate</a>` : ''}
            </div>
        `;
    });

    let languagesHtml = '';
    resumeData.languages.forEach(lang => {
        languagesHtml += `
            <div class="resume-item">
                <span class="language-item">${lang.name} - ${lang.level}</span>
            </div>
        `;
    });

    let achievementsHtml = '';
    resumeData.achievements.forEach(ach => {
        achievementsHtml += `
            <div class="resume-item">
                <div class="job-title">${ach.title}</div>
                <div class="company-duration">${ach.date || ''}</div>
                <div class="job-description">${ach.desc || ''}</div>
            </div>
        `;
    });

    return `
        <div class="resume-${currentTemplate}">
            <div class="resume-header">
                ${photoHtml}
                <h1>${resumeData.personal.fullName}</h1>
                <p>${resumeData.personal.jobTitle}</p>
                <div class="contact-info">${contactHtml}</div>
            </div>
            
            ${resumeData.personal.profileSummary ? `
                <div class="resume-section">
                    <h3><i class="fas fa-user"></i> Profile Summary</h3>
                    <div class="job-description">${resumeData.personal.profileSummary}</div>
                </div>
            ` : ''}

            ${experienceHtml ? `
                <div class="resume-section">
                    <h3><i class="fas fa-briefcase"></i> Experience</h3>
                    ${experienceHtml}
                </div>
            ` : ''}

            ${educationHtml ? `
                <div class="resume-section">
                    <h3><i class="fas fa-graduation-cap"></i> Education</h3>
                    ${educationHtml}
                </div>
            ` : ''}

            ${skillsHtml ? `
                <div class="resume-section">
                    <h3><i class="fas fa-star"></i> Skills</h3>
                    <div class="skills-container">${skillsHtml}</div>
                </div>
            ` : ''}

            ${projectsHtml ? `
                <div class="resume-section">
                    <h3><i class="fas fa-project-diagram"></i> Projects</h3>
                    ${projectsHtml}
                </div>
            ` : ''}

            ${certificationsHtml ? `
                <div class="resume-section">
                    <h3><i class="fas fa-certificate"></i> Certifications</h3>
                    ${certificationsHtml}
                </div>
            ` : ''}

            ${languagesHtml ? `
                <div class="resume-section">
                    <h3><i class="fas fa-globe"></i> Languages</h3>
                    ${languagesHtml}
                </div>
            ` : ''}

            ${achievementsHtml ? `
                <div class="resume-section">
                    <h3><i class="fas fa-trophy"></i> Achievements</h3>
                    ${achievementsHtml}
                </div>
            ` : ''}
        </div>
    `;
}

function applyTemplateStyles() {
    const resumeContent = document.querySelector('.resume-content');
    resumeContent.className = 'resume-content';
    
    // Clear previous template classes
    document.querySelectorAll('.resume-modern, .resume-classic, .resume-creative').forEach(el => {
        el.classList.remove('active');
    });
    
    // Add current template
    const templateClass = `.resume-${currentTemplate}`;
    const templateEl = document.querySelector(templateClass);
    if (templateEl) {
        templateEl.classList.add('active');
    }
}

// ===== PDF DOWNLOAD =====
function downloadPDF() {
    const resumeElement = document.getElementById('resumePreview');
    
    const opt = {
        margin: 0.5,
        filename: `${resumeData.personal.fullName || 'Resume'}_Resume_${new Date().toISOString().split('T')[0]}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(resumeElement).save();
}

// ===== PRINT =====
function printResume() {
    generateResumePreview();
    window.print();
}

// ===== TEMPLATE MANAGEMENT =====
function changeTemplate(template) {
    currentTemplate = template;
    generateResumePreview();
    hideTemplateModal();
}

function showTemplateModal() {
    document.getElementById('templateModal').style.display = 'flex';
}

function hideTemplateModal() {
    document.getElementById('templateModal').style.display = 'none';
}

// ===== LOCAL STORAGE =====
function saveToLocalStorage() {
    collectFormData();
    localStorage.setItem('resumeProData', JSON.stringify({
        data: resumeData,
        template: currentTemplate,
        theme: isDarkMode,
        timestamp: new Date().toISOString()
    }));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('resumeProData');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            resumeData = data.data || resumeData;
            currentTemplate = data.template || 'modern';
            isDarkMode = data.theme || false;
            
            if (isDarkMode) {
                document.documentElement.setAttribute('data-theme', 'dark');
                document.getElementById('toggleTheme').querySelector('i').className = 'fas fa-sun';
            }
            
            // Restore form data
            restoreFormData();
            generateResumePreview();
        } catch (e) {
            console.log('Could not load saved data');
        }
    }
}

function restoreFormData() {
    // Personal info
    Object.keys(resumeData.personal).forEach(key => {
        const element = document.getElementById(key);
        if (element) element.value = resumeData.personal[key] || '';
    });
    
    // Skills and languages
    renderSkills();
    renderLanguages();
    
    // Note: Dynamic entries would need recreation logic
}

function saveTemplate() {
    saveToLocalStorage();
    alert('✅ Resume template saved locally!');
}

function loadTemplate() {
    loadFromLocalStorage();
    alert('✅ Resume template loaded!');
}

// ===== UTILITY FUNCTIONS =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Auto-save every 5 seconds
setInterval(saveToLocalStorage, 5000);

// Listen for page visibility changes
document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        generateResumePreview();
    }
});

console.log('🎉 ResumePro - Complete! Open index.html in browser to test.');
