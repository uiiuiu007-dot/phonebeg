<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>PHONE BEG</title>
<style>
*{box-sizing:border-box}
body{
 margin:0;
 font-family:Arial,sans-serif;
 background:#080d18;
 color:white;
 min-height:100vh;
 display:flex;
 justify-content:center;
 align-items:center;
 padding:20px;
}
.container{
 width:100%;
 max-width:700px;
 background:#111a2b;
 border:1px solid #263650;
 border-radius:22px;
 padding:25px;
 text-align:center;
}
h1{color:#42d9c8;font-size:32px}
.subtitle{color:#aab7cc}
.phone{
 width:180px;
 height:310px;
 border:5px solid #52647d;
 border-radius:25px;
 margin:25px auto;
 display:flex;
 align-items:center;
 justify-content:center;
 background:#080d18;
 color:#91a2bb;
}
.status{
 background:#17263a;
 padding:13px;
 border-radius:12px;
 margin:15px 0;
 color:#ffd166;
}
input{
 width:100%;
 padding:14px;
 border-radius:10px;
 border:1px solid #34465f;
 background:#080d18;
 color:white;
 margin:10px 0;
}
button{
 width:100%;
 padding:14px;
 border:0;
 border-radius:10px;
 margin-top:10px;
 font-size:16px;
 font-weight:bold;
 cursor:pointer;
 background:#42d9c8;
 color:#07131b;
}
button.secondary{
 background:#263650;
 color:white;
}
button:disabled{opacity:.5;cursor:not-allowed}
.note{
 color:#91a2bb;
 font-size:13px;
 line-height:1.8;
 margin-top:20px;
}
</style>
</head>
<body>

<div class="container">
 <h1>PHONE BEG</h1>
 <p class="subtitle">اعرض هاتفك وتحكم فيه من الكمبيوتر</p>

 <div class="phone">
  <div>
   <div style="font-size:45px">📱</div>
   <p>شاشة الهاتف</p>
  </div>
 </div>

 <div class="status" id="status">
  غير متصل بالهاتف
 </div>

 <input id="code" placeholder="أدخل رمز الربط">

 <button onclick="connect()">ربط الهاتف</button>
 <button class="secondary" onclick="disconnect()">قطع الاتصال</button>

 <p class="note">
  يجب تثبيت تطبيق مساعد على هاتف Android والموافقة على مشاركة الشاشة.
  التحكم عن بُعد يحتاج صلاحيات Android وخادم اتصال فعلي.
  لا تدخل رموز الربط إلا مع جهاز تثق به.
 </p>
</div>

<script>
function connect(){
 const code=document.getElementById("code").value.trim();
 const status=document.getElementById("status");

 if(!code){
  status.textContent="أدخل رمز الربط أولاً";
  return;
 }

 status.textContent="واجهة تجريبية: لم يتم إنشاء اتصال فعلي.";
}

function disconnect(){
 document.getElementById("status").textContent="تم إيقاف وضع الربط التجريبي.";
}
</script>

</body>
</html>
