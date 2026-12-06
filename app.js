const EMAIL="Ibragimoverasyl546@gmail.com";
const T={
en:{skip:"Skip to content",nav_home:"Home",nav_about:"About me",nav_proj:"Projects & plans",
 t_home:"Home",t_about:"About me",t_projects:"Projects & plans",d:"Personal website of Yerassyl Ibragimov, Information Systems student at KBTU.",
 case:"Case file: who is Yerassyl, what has he learned, where is he heading?",
 intro:"I am a 3rd-year Information Systems student at KBTU. I love playing football, reading detective books and playing PlayStation.",
 intro2:"Think of this site as my case file: who I am, what I have learned and where I am heading.",
 intro3:"Here you will find my education, the subjects I study, my hobbies, my programming skills and my plans for the future. Use the menu to move between pages and the KK / RU / EN buttons to change the language.",edu_text:"I study Information Systems at the Kazakh-British Technical University. This major combines programming, databases and the analysis of how technology supports real organisations. Before university I studied at a school in my home city, Shymkent.",sub_text:"These are some of the subjects I have studied or am studying at KBTU:",skill_text:"I work with several programming languages and tools. I use them in my studies and to build my own projects.",h_con:"Contact",mail:"Write to me by email",privacy:"Privacy: this site shows only information I chose to publish. I do not publish my phone number, address, grades or documents.",
 h_edu:"Education",l_uni:"University",uni:"Kazakh-British Technical University (KBTU)",l_major:"Major",major:"Information Systems, 3rd year",l_school:"Previous school",school:"School No. 26 named after Zhambyl Zhabayev, Shymkent",
 h_sub:"Subjects",subj:["Programming","Databases","Web technologies","Algorithms and data structures","Software Engineering"],
 h_ach:"Achievements",ach:["3rd-year student of Information Systems at KBTU","Built this trilingual website in the Software Engineering course (2026)"],
 h_fun:"Hobbies",fun:["Football: I love playing it, and it helps me stay active and clear my head.","Detective books: I enjoy reading detective books and trying to work out the answer before the end.","PlayStation: I like playing video games to relax and have fun in my free time."],
 h_proj:"Projects",proj:["This website: a trilingual (Kazakh, Russian, English) portfolio built with an AI coding assistant, then reviewed and deployed by me. It has three pages, works on phones and computers, and remembers the language you choose.","Why I built it: this is my work for the Software Engineering course, where I practised planning, coding, testing and publishing a real website."],
 h_skill:"Skills shown",skill:["Python","Java","JavaScript","React","HTML","CSS","Free hosting deployment","Working with AI assistants"],
 h_plan:"Plans",plans:"I want to keep learning software development and information systems, and to work as a developer or systems analyst."},
ru:{skip:"Перейти к содержимому",nav_home:"Главная",nav_about:"Обо мне",nav_proj:"Проекты и планы",
 t_home:"Главная",t_about:"Обо мне",t_projects:"Проекты и планы",d:"Личный сайт Ерасыла Ибрагимова, студента КБТУ (Информационные системы).",
 case:"Дело: кто такой Ерасыл, чему он научился и куда идёт?",
 intro:"Я студент 3 курса КБТУ, специальность «Информационные системы». Люблю играть в футбол, читать детективные книги и играть на PlayStation.",
 intro2:"Считайте этот сайт моим досье: кто я, чему научился и куда иду.",
 intro3:"Здесь вы найдёте моё образование, изучаемые предметы, увлечения, навыки программирования и планы на будущее. Меню позволяет переходить между страницами, а кнопки KK / RU / EN меняют язык.",edu_text:"Я учусь по специальности «Информационные системы» в Казахстанско-Британском техническом университете. Эта специальность сочетает программирование, базы данных и анализ того, как технологии помогают реальным организациям. До университета я учился в школе в родном городе Шымкент.",sub_text:"Вот некоторые предметы, которые я изучал или изучаю в КБТУ:",skill_text:"Я работаю с несколькими языками программирования и инструментами. Использую их в учёбе и в собственных проектах.",h_con:"Контакты",mail:"Написать мне на email",privacy:"Конфиденциальность: на сайте только та информация, которую я решил опубликовать. Я не публикую телефон, адрес, оценки и документы.",
 h_edu:"Образование",l_uni:"Университет",uni:"Казахстанско-Британский технический университет (КБТУ)",l_major:"Специальность",major:"Информационные системы, 3 курс",l_school:"Предыдущая школа",school:"Школа № 26 имени Жамбыла Жабаева, Шымкент",
 h_sub:"Предметы",subj:["Программирование","Базы данных","Веб-технологии","Алгоритмы и структуры данных","Программная инженерия"],
 h_ach:"Достижения",ach:["Студент 3 курса КБТУ, «Информационные системы»","Создал этот трёхъязычный сайт на курсе «Программная инженерия» (2026)"],
 h_fun:"Увлечения",fun:["Футбол: люблю играть в него, он помогает мне оставаться активным и отвлечься от учёбы.","Детективные книги: люблю читать детективные книги и пытаться угадать развязку до конца истории.","PlayStation: люблю играть в видеоигры, чтобы отдохнуть и весело провести свободное время."],
 h_proj:"Проекты",proj:["Этот сайт: трёхъязычное (казахский, русский, английский) портфолио, созданное с помощью ИИ-ассистента, проверенное и опубликованное мной. На нём три страницы, он работает на телефонах и компьютерах и запоминает выбранный язык.","Зачем я его сделал: это моя работа по курсу «Программная инженерия», где я попрактиковался в планировании, написании кода, тестировании и публикации настоящего сайта."],
 h_skill:"Навыки",skill:["Python","Java","JavaScript","React","HTML","CSS","Публикация на бесплатном хостинге","Работа с ИИ-ассистентами"],
 h_plan:"Планы",plans:"Хочу продолжать изучать разработку ПО и информационные системы и работать разработчиком или системным аналитиком."},
kk:{skip:"Мазмұнға өту",nav_home:"Басты бет",nav_about:"Мен туралы",nav_proj:"Жобалар және жоспарлар",
 t_home:"Басты бет",t_about:"Мен туралы",t_projects:"Жобалар және жоспарлар",d:"КБТУ студенті Ерасыл Ибрагимовтың жеке сайты (Ақпараттық жүйелер).",
 case:"Іс: Ерасыл кім, нені үйренді және қайда бара жатыр?",
 intro:"Мен КБТУ-дың «Ақпараттық жүйелер» мамандығының 3-курс студентімін. Футбол ойнағанды, детектив кітаптарын оқығанды және PlayStation ойнағанды жақсы көремін.",
 intro2:"Бұл сайтты менің құжат папкам деп қабылдаңыз: мен кіммін, нені үйрендім және қайда бара жатырмын.",
 intro3:"Мұнда менің білімімді, оқитын пәндерімді, хоббилерімді, бағдарламалау дағдыларымды және болашақ жоспарларымды таба аласыз. Мәзір беттер арасында жүруге, KK / RU / EN батырмалары тілді ауыстыруға көмектеседі.",edu_text:"Мен Қазақстан-Британ техникалық университетінде «Ақпараттық жүйелер» мамандығында оқимын. Бұл мамандық бағдарламалауды, деректер қорларын және технологиялардың нақты ұйымдарға қалай көмектесетінін талдауды біріктіреді. Университетке дейін туған қаламдағы мектепте оқыдым (Шымкент).",sub_text:"Мен КБТУ-да оқыған немесе оқып жатқан кейбір пәндер:",skill_text:"Мен бірнеше бағдарламалау тілімен және құралмен жұмыс істеймін. Оларды оқуда және өз жобаларымда қолданамын.",h_con:"Байланыс",mail:"Маған email арқылы жазыңыз",privacy:"Құпиялылық: сайтта тек мен жариялауды таңдаған ақпарат бар. Телефонды, мекенжайды, бағалар мен құжаттарды жарияламаймын.",
 h_edu:"Білім",l_uni:"Университет",uni:"Қазақстан-Британ техникалық университеті (КБТУ)",l_major:"Мамандық",major:"Ақпараттық жүйелер, 3-курс",l_school:"Бұрынғы мектеп",school:"Жамбыл Жабаев атындағы №26 мектеп, Шымкент",
 h_sub:"Пәндер",subj:["Бағдарламалау","Деректер қорлары","Веб-технологиялар","Алгоритмдер және деректер құрылымдары","Бағдарламалық инженерия"],
 h_ach:"Жетістіктер",ach:["КБТУ-дың «Ақпараттық жүйелер» мамандығының 3-курс студенті","Осы үш тілді сайтты «Бағдарламалық инженерия» курсында жасадым (2026)"],
 h_fun:"Хоббилер",fun:["Футбол: оны ойнағанды жақсы көремін, ол мені белсенді болуға және оқудан сергуге көмектеседі.","Детектив кітаптары: детектив оқып, оқиғаның соңына дейін шешімін тапқым келеді.","PlayStation: бос уақытымда демалу және көңіл көтеру үшін видеоойындар ойнаймын."],
 h_proj:"Жобалар",proj:["Осы сайт: ЖИ көмекшісімен жасалған, мен тексеріп, жариялаған үш тілді (қазақ, орыс, ағылшын) портфолио. Онда үш бет бар, ол телефонда да, компьютерде де жұмыс істейді және таңдалған тілді еске сақтайды.","Мен оны неге жасадым: бұл «Бағдарламалық инженерия» курсы бойынша менің жұмысым, онда нақты сайтты жоспарлауды, кодтауды, тестілеуді және жариялауды жаттықтым."],
 h_skill:"Дағдылар",skill:["Python","Java","JavaScript","React","HTML","CSS","Тегін хостингте жариялау","ЖИ көмекшілерімен жұмыс"],
 h_plan:"Жоспарлар",plans:"Мен бағдарламалық жасақтама мен ақпараттық жүйелерді одан әрі оқып, әзірлеуші немесе жүйелік талдаушы болып жұмыс істегім келеді."}};
const page=document.body.dataset.page;
function setLang(l){
 if(!T[l])l="en";const s=T[l];
 document.documentElement.lang=l;document.title=s["t_"+page]+" | Yerassyl Ibragimov";
 document.querySelector("meta[name=description]").content=s.d;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=s[e.dataset.i18n]);
 document.querySelectorAll("[data-list]").forEach(e=>e.innerHTML=s[e.dataset.list].map(x=>"<li>"+x+"</li>").join(""));
 const m=document.getElementById("mail");if(m){m.textContent=s.mail+": "+EMAIL;m.href="https://mail.google.com/mail/?view=cm&to="+EMAIL;m.target="_blank";m.rel="noopener"}
 document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===l));
 try{localStorage.setItem("lang",l)}catch(e){}
}
document.querySelectorAll("nav li a").forEach(a=>{if(a.dataset.p===page)a.setAttribute("aria-current","page")});
document.querySelectorAll(".lang button").forEach(b=>b.onclick=()=>setLang(b.dataset.lang));
let sv=null;try{sv=localStorage.getItem("lang")}catch(e){}
setLang(sv||({kk:"kk",ru:"ru"}[navigator.language.slice(0,2)])||"en");
