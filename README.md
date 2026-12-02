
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
 padding:20px;
 min-height:100vh;
 display:flex;
 justify-content:center;
 align-items:center;
 background:#080d18;
 color:white;
 font-family:Arial,sans-serif;
}
.container{
 width:100%;
 max-width:650px;
 padding:25px;
 background:#111a2b;
 border:1px solid #263650;
 border-radius:20px;
 text-align:center;
}
h1{color:#42d9c8;font-size:32px}
p{color:#aab7cc}
.phone{
 width:190px;
 height:330px;
 margin:25px auto;
 border:6px solid #52647d;
 border-radius:28px;
 display:flex;
 align-items:center;
 justify-content:center;
 background:#080d18;
}
.phone div{font-size:45px}
.status{
 background:#17263a;
 padding:14px;
 border-radius:12px;
 margin:15px 0;
 color:#ffd166;
}
input{
 width:100%;
 padding:14px;
 margin:10px 0;
 border-radius:10px;
 border:1px solid #34465f;
 background:#080d18;
 color:white;
}
button{
 width:100%;
 padding:14px;
 margin-top:10px;
 border:0;
 border-radius:10px;
 background:#42d9c8;
 color:#07131b;
 font-size:16px;
 font-weight:bold;
 cursor:pointer;
}
.secondary{
 background:#263650;
 color:white;
}
.note{
 font-size:13px;
 line-height:1.8;
 margin-top:20px;
}
</style>
</head>
<body>

<div class="container">

<h1>PHONE BEG</h1>
<p>اعرض شاشة هاتفك وتحكم فيه من الكمبيوتر</p>

<div class="phone">
 <div>
  📱
  <p>شاشة الهاتف</p>
 </div>
</div>

<div class="status" id="status">
غير متصل
</div>

<input id="code" placeholder="أدخل رمز الربط">

<button onclick="connect()">ربط الهاتف</button>

<button class="secondary" onclick="disconnect()">
قطع الاتصال
</button>

<p class="note">
الاتصال الحقيقي يحتاج تطبيق Android مساعد وخادم اتصال.
يجب أن توافق على مشاركة الشاشة والتحكم من هاتفك.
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

 status.textContent="واجهة تجريبية: الاتصال غير مفعّل بعد";
}

function disconnect(){
 document.getElementById("status").textContent="تم قطع الاتصال التجريبي";
}
</script>

</body>
</html>
