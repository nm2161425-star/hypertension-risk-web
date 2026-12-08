HYPERTENSION RISK WEB APP - RENDER DEPLOYMENT

Files included:
- app.py: Flask web application and /predict API
- templates/index.html: web interface
- static/style.css and static/app.js: styling and browser behavior
- xgboost_hypertension_model.json: your uploaded XGBoost model
- requirements.txt: Python dependencies

DEPLOY AS A NEW RENDER WEB SERVICE
1. Extract this ZIP file on your computer.
2. Create a NEW GitHub repository (do not overwrite the old project).
3. Upload the CONTENTS of the hypertension_web folder to the repository root.
   Make sure app.py, requirements.txt, xgboost_hypertension_model.json,
   templates/, and static/ are all at the repository root.
4. In Render, choose New + -> Web Service and connect the new repository.
5. Runtime: Python.
6. Build Command: pip install -r requirements.txt
7. Start Command: gunicorn app:app
8. Choose a service name, then deploy.
9. When deployment is live, open the service's root URL (not /predict).

TESTING
- Open the root URL. The web interface should appear.
- Submit a test profile.
- The browser sends POST requests to /predict on the same service.
- The API expects BMI, Family_History, Smoking_Status, Age, Stress_Score.
- Family_History: 1=Yes, 0=No.
- Smoking_Status: 1=Smoker, 0=Non-Smoker.
- Risk thresholds: <0.30 Low, 0.30 to <0.70 Moderate, >=0.70 High.

IMPORTANT
- Keep the old Render service running until the new service is tested.
- This application is a research/educational risk-screening prototype, not a
  medical diagnosis or substitute for blood-pressure measurement or clinical care.
