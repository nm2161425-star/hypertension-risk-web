from flask import Flask, request, jsonify, render_template
import pandas as pd
from xgboost import XGBClassifier

app = Flask(__name__)

# Keep xgboost_hypertension_model.json in the same folder as this file.
model = XGBClassifier()
model.load_model("xgboost_hypertension_model.json")

@app.route("/", methods=["GET"])
def home():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json(force=True)
        required = ["BMI", "Family_History", "Smoking_Status", "Age", "Stress_Score"]
        missing = [key for key in required if key not in data]
        if missing:
            return jsonify({"error": "Missing fields: " + ", ".join(missing)}), 400

        input_data = pd.DataFrame([{
            "BMI": float(data["BMI"]),
            "Family_History": int(data["Family_History"]),
            "Smoking_Status": int(data["Smoking_Status"]),
            "Age": float(data["Age"]),
            "Stress_Score": int(data["Stress_Score"])
        }])

        probability = float(model.predict_proba(input_data)[0][1])
        if probability < 0.30:
            risk = "Low Risk"
        elif probability < 0.70:
            risk = "Moderate Risk"
        else:
            risk = "High Risk"

        return jsonify({"probability": round(probability, 3), "risk": risk})
    except Exception as exc:
        return jsonify({"error": str(exc)}), 400

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
