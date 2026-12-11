const form = document.getElementById('riskForm');
const weight = document.getElementById('weight');
const height = document.getElementById('height');
const bmi = document.getElementById('bmi');
const langButton = document.getElementById('languageButton');
let language = 'en';

const recommendations = {
  'Low Risk': {
    en: [
      'Maintain a balanced diet that includes vegetables, fruits, and whole grains.',
      'Limit salt and highly processed foods.',
      'Aim for at least 150 minutes of moderate physical activity each week, as appropriate for your health.',
      'Maintain a healthy body weight.',
      'Check your blood pressure periodically, even if you feel well.'
    ],
    ar: [
      'اتبع نظاماً غذائياً متوازناً يحتوي على الخضراوات والفواكه والحبوب الكاملة.',
      'قلّل من الملح والأطعمة عالية التصنيع.',
      'مارس نشاطاً بدنياً متوسط الشدة لمدة 150 دقيقة أسبوعياً على الأقل، بما يتناسب مع حالتك الصحية.',
      'حافظ على وزن صحي.',
      'قِس ضغط الدم بشكل دوري حتى مع عدم وجود أعراض.'
    ],
    note: {
      en: 'Continue healthy habits and routine blood pressure checks. A low predicted risk does not mean that hypertension is impossible.',
      ar: 'استمر في العادات الصحية وقياس ضغط الدم بشكل دوري. انخفاض التقدير لا يعني استحالة الإصابة بارتفاع ضغط الدم.'
    }
  },
  'Moderate Risk': {
    en: [
      'Arrange a blood pressure measurement and discuss your risk factors with a healthcare professional.',
      'Reduce salt intake and choose fresh foods more often.',
      'Build a regular physical activity routine, appropriate for your health.',
      'Avoid smoking and exposure to secondhand smoke.',
      'Work toward a healthy weight and maintain a balanced diet.'
    ],
    ar: [
      'احرص على قياس ضغط الدم وناقش عوامل الخطورة مع أحد المختصين الصحيين.',
      'قلّل استهلاك الملح واختر الأطعمة الطازجة بشكل أكبر.',
      'اجعل النشاط البدني المنتظم جزءاً من روتينك بما يتناسب مع حالتك الصحية.',
      'تجنب التدخين والتعرض للتدخين السلبي.',
      'اسعَ للحفاظ على وزن صحي ونظام غذائي متوازن.'
    ],
    note: {
      en: 'Consider a healthcare professional assessment to understand your individual risk. This result alone does not diagnose hypertension.',
      ar: 'يُنصح بتقييم عوامل الخطورة لدى مختص صحي لفهم حالتك بشكل أفضل. هذه النتيجة وحدها لا تشخّص ارتفاع ضغط الدم.'
    }
  },
  'High Risk': {
    en: [
      'Arrange a blood pressure measurement and a clinical assessment with a healthcare professional promptly.',
      'Discuss your risk factors and any blood pressure readings with the healthcare professional.',
      'Reduce salt intake and choose a heart-healthy eating pattern.',
      'Avoid smoking and exposure to secondhand smoke.',
      'Do not start, stop, or change blood pressure medication based on this prediction; follow professional medical advice.'
    ],
    ar: [
      'احرص على قياس ضغط الدم ومراجعة مختص صحي للتقييم في أقرب وقت مناسب.',
      'ناقش عوامل الخطورة وقراءات ضغط الدم مع المختص الصحي.',
      'قلّل استهلاك الملح واختر نمطاً غذائياً يدعم صحة القلب.',
      'تجنب التدخين والتعرض للتدخين السلبي.',
      'لا تبدأ أو توقف أو تغيّر أدوية ضغط الدم بناءً على هذا التنبؤ؛ اتبع إرشادات المختص الصحي.'
    ],
    note: {
      en: 'A high predicted risk is not a diagnosis. If you have severe symptoms such as chest pain, difficulty breathing, weakness, or sudden vision or speech changes, seek emergency medical care.',
      ar: 'ارتفاع تقدير الخطورة لا يُعد تشخيصاً. إذا ظهرت أعراض شديدة مثل ألم الصدر أو صعوبة التنفس أو الضعف أو تغير مفاجئ في النظر أو الكلام، فاطلب الرعاية الطبية الطارئة.'
    }
  }
};

function updateBMI() {
  const w = Number(weight.value);
  const h = Number(height.value);
  bmi.value = (w > 0 && h > 0) ? (w / ((h / 100) ** 2)).toFixed(2) : '';
}
weight.addEventListener('input', updateBMI);
height.addEventListener('input', updateBMI);

function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.body.dir = next === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-en][data-ar]').forEach(el => {
    el.textContent = el.dataset[next];
  });
  document.querySelectorAll('option[data-en][data-ar]').forEach(el => {
    el.textContent = el.dataset[next];
  });
  langButton.textContent = next === 'en' ? 'العربية' : 'English';
  const currentRisk = document.getElementById('riskResult').textContent;
  if (recommendations[currentRisk]) showRecommendations(currentRisk);
}
langButton.addEventListener('click', () => setLanguage(language === 'en' ? 'ar' : 'en'));

function showRecommendations(risk) {
  const content = recommendations[risk];
  if (!content) return;
  const list = document.getElementById('recommendationsList');
  list.replaceChildren();
  content[language].forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
  });
  document.getElementById('recommendationsTitle').textContent = language === 'en' ? 'Health Recommendations' : 'التوصيات الصحية';
  document.getElementById('recommendationsNote').textContent = content.note[language];
  document.getElementById('recommendationsPanel').hidden = false;
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const error = document.getElementById('errorMessage');
  error.textContent = '';
  const age = Number(document.getElementById('age').value);
  const bmiValue = Number(bmi.value);
  const stress = Number(document.getElementById('stress').value);
  if (!age || age < 1 || age > 120) {
    error.textContent = language === 'en' ? 'Please enter a valid age.' : 'يرجى إدخال عمر صحيح.';
    return;
  }
  if (!bmiValue || !Number.isFinite(bmiValue)) {
    error.textContent = language === 'en' ? 'Enter a valid weight and height.' : 'يرجى إدخال وزن وطول صحيحين.';
    return;
  }
  if (!Number.isInteger(stress) || stress < 1 || stress > 5) {
    error.textContent = language === 'en' ? 'Stress score must be from 1 to 5.' : 'يجب أن يكون مستوى التوتر من 1 إلى 5.';
    return;
  }

  const button = document.getElementById('predictButton');
  button.disabled = true;
  button.querySelector('span').textContent = language === 'en' ? 'PREDICTING…' : 'جارٍ التنبؤ…';
  try {
    const response = await fetch('/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        Age: age,
        BMI: bmiValue,
        Smoking_Status: Number(document.getElementById('smoking').value),
        Family_History: Number(document.getElementById('family').value),
        Stress_Score: stress
      })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Prediction request failed');

    const risk = document.getElementById('riskResult');
    risk.textContent = result.risk;
    risk.className = '';
    if (result.risk === 'Low Risk') risk.classList.add('low');
    else if (result.risk === 'Moderate Risk') risk.classList.add('moderate');
    else risk.classList.add('high');
    document.getElementById('probabilityResult').textContent = (Number(result.probability) * 100).toFixed(1) + '%';
    showRecommendations(result.risk);
  } catch (err) {
    error.textContent = (language === 'en' ? 'Could not get a prediction: ' : 'تعذر الحصول على التنبؤ: ') + err.message;
  } finally {
    button.disabled = false;
    button.querySelector('span').textContent = language === 'en' ? 'PREDICT RISK' : 'توقّع مستوى الخطورة';
  }
});
