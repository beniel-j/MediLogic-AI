% =================================================================
% MEDILOGIC AI: CLINICAL KNOWLEDGE BASE
% =================================================================

% --- SECTION 1: SYMPTOM WEIGHTS ---
% Respiratory
symptom(fever, 3).
symptom(cough, 2).
symptom(sore_throat, 2).
symptom(breathlessness, 7).
symptom(chest_pain, 8).
symptom(sneezing, 1).
symptom(runny_nose, 1).

% Neurological & General
symptom(headache, 3).
symptom(dizziness, 4).
symptom(fatigue, 2).
symptom(shivering, 3).
symptom(muscle_pain, 3).
symptom(chills, 3).

% Gastrointestinal
symptom(nausea, 3).
symptom(stomach_pain, 5).
symptom(diarrhea, 4).
symptom(vomiting, 4).

% Dermatological & Sensory
symptom(skin_rash, 5).
symptom(itchy_eyes, 2).
symptom(loss_of_taste, 6).
symptom(joint_pain, 4).

% --- SECTION 2: DISEASE DEFINITIONS ---
disease(flu, [fever, cough, fatigue, shivering, muscle_pain]).
disease(common_cold, [cough, sore_throat, headache, sneezing, runny_nose]).
disease(pneumonia, [fever, cough, breathlessness, chest_pain, chills]).
disease(covid_19, [fever, cough, fatigue, loss_of_taste, breathlessness]).
disease(heart_condition, [chest_pain, breathlessness, dizziness, nausea]).
disease(anemia, [fatigue, dizziness, headache, breathlessness]).
disease(migraine, [headache, nausea, dizziness, fatigue]).
disease(food_poisoning, [stomach_pain, nausea, diarrhea, vomiting, fever]).
disease(gastritis, [stomach_pain, nausea, vomiting]).
disease(allergic_rhinitis, [sneezing, runny_nose, itchy_eyes]).
disease(dengue_fever, [fever, muscle_pain, joint_pain, skin_rash, headache]).

% --- SECTION 3: INFERENCE ENGINE ---

% Member check utility
is_member(X, [X|_]) :- !.
is_member(X, [_|T]) :- is_member(X, T).

% Recursive Score Calculation
calculate_score([], _, 0) :- !.
calculate_score([H|T], UserSymptoms, Score) :-
    (is_member(H, UserSymptoms) -> symptom(H, W) ; W = 0),
    !,
    calculate_score(T, UserSymptoms, Rest),
    Score is Rest + W.

% MAIN PREDICATE: diagnose/3
% This matches the call from Python: diagnose(Symptoms, Disease, Score)
diagnose(UserSymptoms, Disease, Score) :-
    disease(Disease, DiseaseSymptoms),
    calculate_score(DiseaseSymptoms, UserSymptoms, Score),
    Score > 0. % Returns any match with a score