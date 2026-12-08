const form=document.getElementById('riskForm');
const weight=document.getElementById('weight');
const height=document.getElementById('height');
const bmi=document.getElementById('bmi');
const langButton=document.getElementById('languageButton');
let language='en';
function updateBMI(){const w=Number(weight.value),h=Number(height.value);bmi.value=(w>0&&h>0)?(w/((h/100)**2)).toFixed(2):'';}
weight.addEventListener('input',updateBMI);height.addEventListener('input',updateBMI);
function setLanguage(next){language=next;document.documentElement.lang=next;document.body.dir=next==='ar'?'rtl':'ltr';document.querySelectorAll('[data-en][data-ar]').forEach(el=>{el.textContent=el.dataset[next];});document.querySelectorAll('option[data-en][data-ar]').forEach(el=>{el.textContent=el.dataset[next];});langButton.textContent=next==='en'?'العربية':'English';}
langButton.addEventListener('click',()=>setLanguage(language==='en'?'ar':'en'));
form.addEventListener('submit',async event=>{
 event.preventDefault();
 const error=document.getElementById('errorMessage');error.textContent='';
 const age=Number(document.getElementById('age').value),bmiValue=Number(bmi.value),stress=Number(document.getElementById('stress').value);
 if(!age||age<1||age>120){error.textContent=language==='en'?'Please enter a valid age.':'يرجى إدخال عمر صحيح.';return;}
 if(!bmiValue||!Number.isFinite(bmiValue)){error.textContent=language==='en'?'Enter a valid weight and height.':'يرجى إدخال وزن وطول صحيحين.';return;}
 if(!Number.isInteger(stress)||stress<1||stress>5){error.textContent=language==='en'?'Stress score must be from 1 to 5.':'يجب أن يكون مستوى التوتر من 1 إلى 5.';return;}
 const button=document.getElementById('predictButton');button.disabled=true;button.querySelector('span').textContent=language==='en'?'PREDICTING…':'جارٍ التنبؤ…';
 try{
   const response=await fetch('/predict',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({Age:age,BMI:bmiValue,Smoking_Status:Number(document.getElementById('smoking').value),Family_History:Number(document.getElementById('family').value),Stress_Score:stress})});
   const result=await response.json();if(!response.ok)throw new Error(result.error||'Prediction request failed');
   const risk=document.getElementById('riskResult');risk.textContent=result.risk;risk.className='';
   if(result.risk==='Low Risk')risk.classList.add('low');else if(result.risk==='Moderate Risk')risk.classList.add('moderate');else risk.classList.add('high');
   document.getElementById('probabilityResult').textContent=(Number(result.probability)*100).toFixed(1)+'%';
 }catch(err){error.textContent=(language==='en'?'Could not get a prediction: ':'تعذر الحصول على التنبؤ: ')+err.message;}
 finally{button.disabled=false;button.querySelector('span').textContent=language==='en'?'PREDICT RISK':'توقّع مستوى الخطورة';}
});
