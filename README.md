# 🧠 MediLogic AI - Prolog Based Medical Expert System

MediLogic AI is an intelligent medical diagnosis expert system that combines the power of:

- ⚡ Python Flask Backend
- 🧠 SWI-Prolog Knowledge Engine
- 🎨 Modern HTML/CSS/JavaScript Frontend
- 🔗 REST API Communication

The system analyzes user-selected symptoms and predicts the most probable disease using a rule-based inference engine built in Prolog.

---

# 🚀 Features

✅ Modern futuristic UI  
✅ Symptom-based disease prediction  
✅ Flask + Prolog integration  
✅ Intelligent scoring mechanism  
✅ Real-time diagnosis engine  
✅ REST API backend  
✅ Responsive design  
✅ Clinical confidence scoring  

---

# 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| Python Flask | Backend API |
| SWI-Prolog | Expert System Logic |
| PySwip | Python-Prolog Bridge |
| HTML5 | Frontend Structure |
| CSS3 | Styling |
| JavaScript | Client-side Logic |
| Lucide Icons | UI Icons |

---

# 📁 Project Structure

```bash
MediLogic-AI/
│
├── backend/
│   ├── app.py
│   └── medical.pl
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md


⚙️ Installation Guide
1️⃣ Install Python

Download Python:
https://www.python.org/downloads/

Make sure to check:

✔ Add Python to PATH


2️⃣ Install SWI-Prolog

Download SWI-Prolog:
https://www.swi-prolog.org/download/stable

After installation, verify:

swipl --version


3️⃣ Clone Repository
git clone https://github.com/YOUR_USERNAME/MediLogic-AI.git
cd MediLogic-AI


4️⃣ Create Virtual Environment
Windows
python -m venv venv
venv\Scripts\activate
Linux/Mac
python3 -m venv venv
source venv/bin/activate


5️⃣ Install Dependencies
pip install flask flask-cors pyswip

Or use:

pip install -r requirements.txt
▶️ Running the Project
Start Flask Backend

Go to backend folder:

cd backend
python app.py

You should see:

🚀 SWI-Prolog Engine Loaded. Server starting...

Backend runs at:

http://127.0.0.1:5000
Run Frontend

Open:

frontend/index.html

using Live Server in VS Code.



🧠 How It Works
Step 1: User Selects Symptoms

The frontend allows users to choose symptoms like:

Fever
Cough
Headache
Breathlessness
Fatigue


Step 2: Frontend Sends API Request

Example:

POST /diagnose

{
  "symptoms": ["fever", "cough"]
}


Step 3: Flask Sends Query to Prolog

Python dynamically generates:

diagnose([fever,cough], Disease, Score)


Step 4: Prolog Inference Engine

The Prolog engine:

Matches symptoms
Calculates weighted scores
Finds possible diseases
Returns best diagnosis


Step 5: AI Result Display

Frontend displays:

Disease Name
Logic Score
Confidence %
Risk Indicator

🧪 Sample Diseases Supported
Disease	Symptoms
Flu	Fever, Cough, Fatigue
COVID-19	Fever, Loss of Taste
Pneumonia	Chest Pain, Breathlessness
Migraine	Headache, Nausea
Dengue Fever	Joint Pain, Skin Rash


🔥 Example API Response
{
  "disease": "covid_19",
  "score": 13
}



📌 Future Enhancements

✅ AI chatbot integration
✅ Voice-based symptom input
✅ Database integration
✅ Patient history tracking
✅ ML-based prediction system
✅ Doctor appointment module
✅ PDF medical reports

👨‍💻 Author

Developed by:
Beniel J