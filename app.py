from flask import Flask, request, jsonify
from flask_cors import CORS
from pyswip import Prolog
import os

app = Flask(__name__)
CORS(app)

# Initialize Prolog
prolog = Prolog()

# Use absolute path to ensure the file is found
base_dir = os.path.dirname(os.path.abspath(__file__))
pl_path = os.path.join(base_dir, "medical.pl").replace("\\", "/")
prolog.consult(pl_path)

@app.route('/')
def home():
    return "SWI-Prolog Backend is Live!"

@app.route('/diagnose', methods=['POST'])
def diagnose_api():
    data = request.json
    user_symptoms = data.get('symptoms', [])
    
    # Format the symptoms for Prolog: [fever, cough]
    symptom_list_str = "[" + ",".join(user_symptoms) + "]"
    
    # Query: diagnose([fever, cough], Disease, Score)
    query_str = f"diagnose({symptom_list_str}, Disease, Score)"
    
    try:
        results = list(prolog.query(query_str))
        
        if results:
            # Pick the result with the highest score
            best_match = max(results, key=lambda x: x['Score'])
            return jsonify({
                "disease": str(best_match['Disease']),
                "score": int(best_match['Score'])
            })
        
        return jsonify({"disease": "No Match Found", "score": 0})
    
    except Exception as e:
        print(f"Prolog Error: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("🚀 SWI-Prolog Engine Loaded. Server starting...")
    app.run(debug=True, port=5000)