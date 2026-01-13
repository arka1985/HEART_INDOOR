document.addEventListener('DOMContentLoaded', () => {
    // --- Configuration ---
    const TOTAL_STEPS = 11;
    const STORAGE_KEY = 'heart_assessment_data_v2'; // Versioned key to avoid conflict with old schema

    // --- State ---
    let currentStep = 1;
    let formData = {};

    // --- DOM Elements ---
    const form = document.getElementById('heart-form');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const saveBtn = document.getElementById('save-btn');
    const resetBtn = document.getElementById('reset-btn');
    const stepLabel = document.getElementById('current-step-name');
    const successMsg = document.getElementById('success-msg');

    // --- Initialization ---
    init();

    function init() {
        loadData();
        updateUI();
        setupEventListeners();
    }

    // --- Event Listeners ---
    function setupEventListeners() {
        // Navigation
        prevBtn.addEventListener('click', () => changeStep(-1));
        nextBtn.addEventListener('click', () => changeStep(1));

        // Form Input (for autosave)
        form.addEventListener('input', handleInput);
        form.addEventListener('change', handleInput);

        // Sidebar Navigation
        document.querySelectorAll('.step-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const step = parseInt(item.dataset.step);
                goToStep(step);
            });
        });

        // Actions
        saveBtn.addEventListener('click', exportData);
        resetBtn.addEventListener('click', resetData);
    }

    // --- Navigation Logic ---
    function changeStep(direction) {
        const newStep = currentStep + direction;
        if (newStep < 1 || newStep > TOTAL_STEPS) return;
        goToStep(newStep);
    }

    function goToStep(step) {
        currentStep = step;
        updateUI();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function updateUI() {
        // Update Form Visibility
        document.querySelectorAll('.form-step').forEach(el => el.classList.remove('active'));
        document.getElementById(`step-${currentStep}`).classList.add('active');

        // Update Sidebar Active State
        document.querySelectorAll('.step-item').forEach(item => {
            const stepNum = parseInt(item.dataset.step);
            item.classList.remove('active', 'completed');
            if (stepNum === currentStep) {
                item.classList.add('active');
            } else if (stepNum < currentStep) {
                item.classList.add('completed');
            }
        });

        // Update Header Label
        const stepTitles = [
            "1. Introduction",
            "2. General Country Context",
            "3. Health Impacts of HAP",
            "4. National Household Energy Context",
            "5. Household Energy Use",
            "6. Programmes and Policies",
            "7. Stakeholder Organizations",
            "8. Disasters and Disruptions",
            "9. Discussion",
            "10. Conclusions",
            "11. References"
        ];
        stepLabel.innerText = stepTitles[currentStep - 1];

        // Update Buttons
        prevBtn.disabled = currentStep === 1;

        if (currentStep === TOTAL_STEPS) {
            nextBtn.classList.add('hidden');
            saveBtn.classList.remove('hidden');
        } else {
            nextBtn.classList.remove('hidden');
            saveBtn.classList.add('hidden');
            nextBtn.innerText = currentStep === TOTAL_STEPS - 1 ? 'Finish' : 'Next Step';
        }
    }

    // --- Data Handling & Autosave ---
    function handleInput(e) {
        const data = new FormData(form);
        formData = Object.fromEntries(data.entries());

        // Handle multiple selects specifically
        const multiSelects = form.querySelectorAll('select[multiple]');
        multiSelects.forEach(select => {
            const values = Array.from(select.selectedOptions).map(opt => opt.value);
            formData[select.name] = values;
        });

        saveDataLocally();
    }

    function saveDataLocally() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
        showSaveStatus();
    }

    function loadData() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            formData = JSON.parse(saved);
            populateForm(formData);
        }
    }

    function populateForm(data) {
        for (const [key, value] of Object.entries(data)) {
            const input = form.elements[key];
            if (!input) continue;

            if (input instanceof RadioNodeList) {
                input.value = value;
            } else if (input.type === 'checkbox') {
                input.checked = !!value;
            } else if (input.tagName === 'SELECT' && input.multiple) {
                if (Array.isArray(value)) {
                    Array.from(input.options).forEach(opt => {
                        opt.selected = value.includes(opt.value);
                    });
                }
            } else {
                input.value = value;
            }
        }
    }

    function resetData() {
        if (confirm("Are you sure you want to clear all data? This cannot be undone.")) {
            localStorage.removeItem(STORAGE_KEY);
            form.reset();
            goToStep(1);
            alert("Data cleared.");
        }
    }

    // --- UI Feedback ---
    let saveTimeout;
    function showSaveStatus() {
        const status = document.getElementById('save-status');
        status.classList.add('show');
        clearTimeout(saveTimeout);
        saveTimeout = setTimeout(() => {
            status.classList.remove('show');
        }, 2000);
    }

    // --- Export Logic ---
    function exportData() {
        const date = new Date().toLocaleDateString();
        let report = `WHO HEART Assessment Report\nGenerated on: ${date}\n=================================\n\n`;

        document.querySelectorAll('.form-step').forEach((section, index) => {
            const title = section.querySelector('h2').innerText;
            report += `\n${title}\n=================================\n`;

            // Handle main inputs
            section.querySelectorAll('.form-group').forEach(group => {
                // Try to find a label
                let label = group.querySelector('label')?.innerText || '';
                // Try to find the input (input, textarea, select)
                const input = group.querySelector('input, textarea, select');

                if (input) {
                    let value = formData[input.name] || '[No Data]';
                    if (Array.isArray(value)) value = value.join(', ');

                    // Simple formatting
                    report += `${label}\n> ${value}\n\n`;
                }
            });
        });

        const blob = new Blob([report], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `HEART_Assessment_Report_${Date.now()}.txt`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        successMsg.classList.remove('hidden');
    }
});
