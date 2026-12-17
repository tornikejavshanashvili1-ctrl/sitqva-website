const questions = [
 {q:"რომელი წინადადებაა გრამატიკულად გამართული?",a:["მე წავედი სახლში.","მე წავიდა სახლში.","მე წახვალ სახლში.","მე წასული სახლში."],c:0,e:"პირველ პირში მხოლობით რიცხვში სწორია ფორმა „მე წავედი“."},
 {q:"რომელი სიტყვაა სწორად დაწერილი?",a:["შესაძლებლობა","შესაძლებლობაა","შესაძლებლობაა?","შესაძლებლობაა,"],c:0,e:"სიტყვა „შესაძლებლობა“ ამ ფორმით სწორად იწერება."},
 {q:"რას ნიშნავს სიტყვა „თანაგრძნობა“?",a:["სხვისი განცდების გაგებას","საკუთარი აზრის გამეორებას","ხმამაღლა საუბარს","სწრაფად გადაწყვეტილების მიღებას"],c:0,e:"თანაგრძნობა გულისხმობს სხვისი განცდების გაგებასა და მის მიმართ გულისხმიერ დამოკიდებულებას."},
 {q:"რომელი სიტყვაა „deadline“-ის შესაძლო ქართული შესატყვისი?",a:["საბოლოო ვადა","შეხვედრა","მიზეზი","შეთავაზება"],c:0,e:"სამუშაო დავალების კონტექსტში deadline შეიძლება გადმოვცეთ როგორც „საბოლოო ვადა“."},
 {q:"რომელი ფორმაა პირველი პირის სწორი ფორმა?",a:["ჩვენ ვკითხულობთ","ჩვენ კითხულობს","ჩვენ კითხულობ","ჩვენ კითხულობენ"],c:0,e:"„ჩვენ“ პირველი პირის მრავლობითი რიცხვია, ამიტომ სწორია „ვკითხულობთ“."},
 {q:"რას ეწოდება დიალექტი?",a:["ენის რეგიონულ სახესხვაობას","მხოლოდ უცხოურ სიტყვას","წერის ნიშანს","სასვენ ნიშანს"],c:0,e:"დიალექტი ენის რეგიონული სახესხვაობაა, რომელსაც საკუთარი მეტყველებითი თავისებურებები აქვს."},
 {q:"რომელი სიტყვა გამოხატავს უკუკავშირის მნიშვნელობას?",a:["შეფასება და პასუხი მიღებულ ნამუშევარზე","დასვენება","გადაწყვეტილების გადადება","მისამართი"],c:0,e:"„უკუკავშირი“ ხშირად გამოიყენება მიღებულ ნამუშევარზე ან მოქმედებაზე პასუხისა და შეფასების აღსანიშნავად."},
 {q:"რომელი წინადადება იყენებს ზმნას პირველ პირში?",a:["მე ვწერ წერილს.","ის წერს წერილს.","ისინი წერენ წერილს.","შენ წერ წერილს."],c:0,e:"„მე ვწერ“ პირველი პირის მხოლობითი რიცხვის ფორმაა."},
 {q:"რას ნიშნავს „ნეოლოგიზმი“?",a:["ახლად წარმოქმნილ ან ენაში ახლად დამკვიდრებულ სიტყვას","ძველ სასვენ ნიშანს","სიტყვის საპირისპირო მნიშვნელობას","დიალექტის აკრძალვას"],c:0,e:"ნეოლოგიზმი ახალი სიტყვა ან ახალი მნიშვნელობით დამკვიდრებული სიტყვაა."},
 {q:"რომელი ქართული სიტყვა შეიძლება შეესაბამებოდეს „feedback“-ს?",a:["უკუკავშირი","შესასვლელი","სათაური","გადასახადი"],c:0,e:"ბევრ სამუშაო და სასწავლო კონტექსტში feedback-ის შესატყვისია „უკუკავშირი“."},
 {q:"რომელი სიტყვაა ზმნა?",a:["კითხულობს","წიგნი","ლამაზი","სწრაფად"],c:0,e:"„კითხულობს“ მოქმედებას გამოხატავს და ზმნაა."},
 {q:"რომელი სიტყვა არის ზედსართავი სახელი?",a:["მაღალი","სირბილი","წერს","გუშინ"],c:0,e:"„მაღალი“ საგნის ნიშან-თვისებას აღნიშნავს."},
 {q:"რომელი ფორმაა მრავლობითი რიცხვი?",a:["წიგნები","წიგნმა","წიგნის","წიგნად"],c:0,e:"„წიგნები“ სახელის მრავლობითი რიცხვის ფორმაა."},
 {q:"რას აღნიშნავს სინონიმი?",a:["მსგავსი ან ახლო მნიშვნელობის სიტყვას","საპირისპირო მნიშვნელობის სიტყვას","სიტყვის ნაწილს","სასვენ ნიშანს"],c:0,e:"სინონიმები მნიშვნელობით ახლოს მდგომი სიტყვებია."},
 {q:"რას აღნიშნავს ანტონიმი?",a:["საპირისპირო მნიშვნელობის სიტყვას","მსგავსი მნიშვნელობის სიტყვას","უცხოურ სიტყვას","ახალ ასოს"],c:0,e:"ანტონიმებს საპირისპირო მნიშვნელობა აქვთ."},
 {q:"რომელი ნიშანი გამოიყენება კითხვის ბოლოს?",a:["?","!",";",":"],c:0,e:"კითხვითი წინადადების ბოლოს იწერება კითხვის ნიშანი."},
 {q:"რომელი სიტყვაა სწორად დაწერილი?",a:["განვითარება","განვიტარება","განვითარებააა","განვითარებბა"],c:0,e:"სწორი დაწერილობაა „განვითარება“."},
 {q:"რას ნიშნავს „ბარბარიზმი“ ენობრივ კონტექსტში?",a:["უცხო ფორმას, რომელიც კონკრეტულ კონტექსტში არღვევს ენობრივ ნორმას","ყველა ახალ სიტყვას","დიალექტურ სიტყვას","ძველ ქართულ ასოს"],c:0,e:"ბარბარიზმი ენობრივად გაუმართლებელ უცხოურ ფორმას ეწოდება; ყველა ნასესხები სიტყვა ბარბარიზმი არ არის."},
 {q:"რომელი სიტყვაა არსებითი სახელი?",a:["მეგობარი","მეგობრული","მეგობრობს","მეგობრულად"],c:0,e:"„მეგობარი“ პირს/არსებას აღნიშნავს და არსებითი სახელია."},
 {q:"რომელი ფორმაა ბრძანებითი კილოს მაგალითი?",a:["წაიკითხე!","კითხულობს.","წავიკითხავ.","კითხულობდა."],c:0,e:"„წაიკითხე!“ ბრძანებით ან თხოვნით მიმართვის ფორმაა."}
];
const words = [
 {foreign:"deadline",georgian:"საბოლოო ვადა",desc:"დროის ბოლო ზღვარი, რომლისთვისაც დავალება ან სამუშაო უნდა დასრულდეს."},
 {foreign:"feedback",georgian:"უკუკავშირი",desc:"პასუხი, შეფასება ან მოსაზრება შესრულებული სამუშაოს შესახებ."},
 {foreign:"meeting",georgian:"შეხვედრა",desc:"ადამიანების შეკრება სასაუბროდ ან საკითხის განსახილველად."},
 {foreign:"online",georgian:"ონლაინ / ინტერნეტით",desc:"ინტერნეტთან დაკავშირებული ან ინტერნეტის საშუალებით მიმდინარე მოქმედება."},
 {foreign:"download",georgian:"ჩამოტვირთვა",desc:"ფაილის ან ინფორმაციის ინტერნეტიდან მოწყობილობაში გადმოტანა."},
 {foreign:"update",georgian:"განახლება",desc:"პროგრამის, ინფორმაციის ან მონაცემის ახალი ვერსიის დამატება."},
 {foreign:"content",georgian:"შინაარსი / მასალა",desc:"ტექსტი, ფოტო, ვიდეო ან სხვა ინფორმაცია, რომელსაც პლატფორმა გვთავაზობს."},
 {foreign:"design",georgian:"დიზაინი / გაფორმება",desc:"ობიექტის ან ციფრული პროდუქტის ვიზუალური და ფუნქციური გადაწყვეტა."},
 {foreign:"search",georgian:"ძიება",desc:"საჭირო ინფორმაციის პოვნის პროცესი."},
 {foreign:"account",georgian:"ანგარიში",desc:"მომხმარებლის პირადი სივრცე ციფრულ სერვისში."},
 {foreign:"application",georgian:"აპლიკაცია / პროგრამა",desc:"კონკრეტული ამოცანის შესასრულებელი პროგრამული საშუალება."},
 {foreign:"link",georgian:"ბმული",desc:"მისამართი, რომელიც ვებგვერდზე ან სხვა რესურსზე გადაგვიყვანს."}
];
let current=0,score=0,answered=false;
const $=id=>document.getElementById(id);
let currentCorrectIndex=0;
function shuffleAnswers(answers, correctIndex){
 const order=answers.map((_,i)=>i);
 for(let i=order.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [order[i],order[j]]=[order[j],order[i]];
 }
 return {answers:order.map(i=>answers[i]),correctIndex:order.indexOf(correctIndex)};
}
function renderQuestion(){
 const q=questions[current];answered=false;
 const shuffled=shuffleAnswers(q.a,q.c);
 currentCorrectIndex=shuffled.correctIndex;
 $("questionCounter").textContent=`კითხვა ${String(current+1).padStart(2,"0")} / ${questions.length}`;
 $("progressFill").style.width=`${(current/questions.length)*100}%`;
 $("questionText").textContent=q.q;$("feedback").textContent="აირჩიე ერთი პასუხი";$("nextQuestion").disabled=true;
 $("nextQuestion").textContent=current===questions.length-1?"შედეგის ნახვა →":"შემდეგი →";
 $("answers").innerHTML="";
 shuffled.answers.forEach((answer,i)=>{const b=document.createElement("button");b.className="answer-option";b.textContent=answer;b.addEventListener("click",()=>chooseAnswer(i));$("answers").appendChild(b)});
}
function chooseAnswer(index){
 if(answered)return;answered=true;const q=questions[current];const buttons=[...$("answers").children];
 buttons.forEach((b,i)=>{b.disabled=true;if(i===currentCorrectIndex)b.classList.add("correct");if(i===index&&index!==currentCorrectIndex)b.classList.add("wrong")});
 if(index===currentCorrectIndex){score++;$("feedback").textContent="სწორია! "+q.e}else{$("feedback").textContent="სწორი პასუხი: "+buttons[currentCorrectIndex].textContent+". "+q.e}
 $("nextQuestion").disabled=false;
}
function saveAttempt(){
 const key="sitqvaProgress";
 const data=JSON.parse(localStorage.getItem(key)||'{"attempts":[],"totalCorrect":0}');
 data.attempts.push({score, total:questions.length, date:new Date().toISOString()});
 data.totalCorrect+=score;
 localStorage.setItem(key,JSON.stringify(data));
 renderProgress();
}
function renderProgress(){
 const data=JSON.parse(localStorage.getItem("sitqvaProgress")||'{"attempts":[],"totalCorrect":0}');
 const attempts=data.attempts||[];
 const best=attempts.reduce((m,a)=>Math.max(m,a.score),0);
 $("bestScore").textContent=attempts.length?`${best} / ${questions.length}`:"—";
 $("quizAttempts").textContent=attempts.length;
 $("totalCorrect").textContent=data.totalCorrect||0;
 const sorted=[...attempts].sort((a,b)=>b.score-a.score).slice(0,5);
 $("leaderboardList").innerHTML="";
 if(!sorted.length){$("leaderboardList").innerHTML="<li>ჯერ შედეგი არ არის — ითამაშე ქვიზი!</li>";return}
 sorted.forEach((a,i)=>{const li=document.createElement("li");const date=new Date(a.date).toLocaleDateString("ka-GE");li.innerHTML=`<span class="leader-rank">0${i+1}</span><span class="leader-date"></span><strong>${a.score} / ${a.total}</strong>`;li.querySelector(".leader-date").textContent=date;$("leaderboardList").appendChild(li)});
}
function showResult(){
 saveAttempt();
 $("quizContent").classList.add("hidden");$("quizResult").classList.remove("hidden");$("progressFill").style.width="100%";
 $("resultScore").textContent=`${score} / ${questions.length}`;
 const pct=score/questions.length;
 $("resultTitle").textContent=pct>=.8?"შესანიშნავი შედეგია!":pct>=.5?"კარგი დასაწყისია!":"აღმოჩენები წინ არის!";
 $("resultText").textContent=pct>=.8?"ქართული ენის საკითხებში კარგი ცოდნა გამოავლინე. განაგრძე აღმოჩენა!":pct>=.5?"უკვე ბევრი რამ იცი. კიდევ რამდენიმე საკითხის გადახედვა ცოდნას გაგიმყარებს.":"არ შეჩერდე — ყოველი ახალი სიტყვა კიდევ ერთი აღმოჩენაა.";
}
$("nextQuestion").addEventListener("click",()=>{if(!answered)return;if(current<questions.length-1){current++;renderQuestion()}else showResult()});
$("restartQuiz").addEventListener("click",()=>{current=0;score=0;$("quizResult").classList.add("hidden");$("quizContent").classList.remove("hidden");renderQuestion()});
function renderWords(filter=""){
 const filtered=words.filter(w=>(w.foreign+" "+w.georgian+" "+w.desc).toLowerCase().includes(filter.toLowerCase()));
 $("dictionaryCount").textContent=`${filtered.length} ჩანაწერი`;
 $("wordList").innerHTML="";
 if(!filtered.length){$("wordList").innerHTML='<p class="editor-note">ამ საძიებო სიტყვით ჩანაწერი ვერ მოიძებნა.</p>';return}
 filtered.forEach((w,i)=>{const row=document.createElement("div");row.className="word-row";row.innerHTML=`<span class="word-original"></span><span class="word-arrow">→</span><span class="word-georgian"></span><span class="row-number">${String(i+1).padStart(2,"0")}</span><span class="word-description"></span>`;row.children[0].textContent=w.foreign;row.children[2].textContent=w.georgian;row.children[4].textContent=w.desc;$("wordList").appendChild(row)});
}
$("dictionarySearch").addEventListener("input",e=>renderWords(e.target.value));
$("menuToggle").addEventListener("click",()=>$("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>$("mainNav").classList.remove("open")));
renderQuestion();renderWords();

$("resetProgress").addEventListener("click",()=>{if(confirm("ნამდვილად გსურს ამ მოწყობილობაზე შენახული პროგრესის გასუფთავება?")){localStorage.removeItem("sitqvaProgress");renderProgress()}});
renderProgress();
