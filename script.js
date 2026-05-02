// 1. Expanded Symptom List (Must exactly match medical.pl keys)
const symptoms = [
    "fever", "cough", "fatigue", "headache", "chest_pain", 
    "breathlessness", "sore_throat", "nausea", "dizziness", 
    "stomach_pain", "shivering", "diarrhea", "muscle_pain", 
    "joint_pain", "loss_of_taste", "sneezing", "vomiting"
];

const symptomGrid = document.getElementById('symptom-grid');

// 2. Generate Interactive Chips
symptoms.forEach(s => {
    const div = document.createElement('div');
    div.className = 'chip';
    // Display underscores as spaces for the user, but keep the ID consistent
    div.innerHTML = s.replace(/_/g, ' '); 
    div.dataset.value = s; // Store the original underscore version for the backend
    
    div.onclick = () => div.classList.toggle('active');
    symptomGrid.appendChild(div);
});

// 3. Reset Functionality
function resetAll() {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    document.getElementById('analysis-report').classList.add('hidden');
    document.getElementById('placeholder-msg').classList.remove('hidden');
}

// 4. The Diagnosis Logic
async function diagnose() {
    const activeChips = document.querySelectorAll('.chip.active');
    // We pull the data-value to ensure "chest pain" becomes "chest_pain" for Prolog
    const selected = Array.from(activeChips).map(c => c.dataset.value);

    if (selected.length === 0) {
        alert("Please select at least one symptom for the AI to analyze.");
        return;
    }

    const btn = document.getElementById('analyze-btn');
    const report = document.getElementById('analysis-report');
    const placeholder = document.getElementById('placeholder-msg');
    const gaugeFill = document.getElementById('gauge-fill');
    
    // UI Loading State
    btn.disabled = true;
    btn.innerHTML = '<span class="loader"></span> ANALYZING...';

    try {
        const response = await fetch("http://127.0.0.1:5000/diagnose", {
            method: "POST",
            headers: { 
                "Content-Type": "application/json" 
            },
            body: JSON.stringify({ symptoms: selected })
        });

        if (!response.ok) {
            throw new Error(`Server responded with ${response.status}`);
        }

        const data = await response.json();

        // If a disease is found and it's not the default "No Match Found"
        if (data.disease && data.disease !== "No Match Found" && data.score > 0) {
            placeholder.classList.add('hidden');
            report.classList.remove('hidden');
            
            // Update Text Data
            document.getElementById('diagnosis-name').innerText = data.disease.replace(/_/g, ' ').toUpperCase();
            document.getElementById('score-val').innerText = data.score;
            document.getElementById('time-stamp').innerText = new Date().toLocaleTimeString();
            
            // Calculate Confidence based on Logic Score
            // (Assuming a high score of 12+ is high confidence)
            const confidence = Math.min(Math.round((data.score / 12) * 100), 100);
            document.getElementById('conf-val').innerText = confidence + "%";
            
            // Animate Gauge
            setTimeout(() => {
                gaugeFill.style.width = confidence + "%";
            }, 100);
            
            // Risk Level & Recommendation Logic
            const badge = document.getElementById('risk-badge');
            const recText = document.getElementById('rec-text');

            if (data.score >= 10 || data.disease === 'heart_condition') {
                badge.innerText = "CRITICAL";
                badge.style.background = "rgba(239, 68, 68, 0.2)";
                badge.style.color = "#ef4444";
                recText.innerText = "Urgent: This condition requires a professional consultation. Please visit a clinic immediately.";
            } else {
                badge.innerText = "STABLE";
                badge.style.background = "rgba(34, 197, 94, 0.2)";
                badge.style.color = "#22c55e";
                recText.innerText = "Analysis suggest a common condition. Monitor symptoms, rest, and keep hydrated.";
            }
        } else {
            alert("The AI Engine could not find a definitive match for this combination. Try adding more symptoms.");
        }

    } catch (e) {
        console.error("Connection Error:", e);
        alert("CRITICAL ERROR: Could not connect to the Python Backend.\n\nVerify app.py is running and check the terminal for errors.");
    } finally {
        btn.disabled = false;
        btn.innerHTML = '<i data-lucide="zap"></i> RUN NEURAL DIAGNOSIS';
        lucide.createIcons(); // Re-render Lucide icons
    }
}