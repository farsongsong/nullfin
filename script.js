// ── 결과물(result) 넣는 법 ──────────────────────────────────────────
// 사이트 링크일 때:  result: { type:"link",  value:"https://rad-parfait-79836c.netlify.app/" }
// 사진일 때:        result: { type:"image", value:"https://example.com/photo.jpg" }
//                   (사진은 인터넷에 올라가 있는 이미지 주소를 넣어야 해요.
//                    내 컴퓨터 사진을 쓰려면 imgbb.com 같은 곳에 올리고 그 주소를 넣으면 돼요)
// 아직 없으면:       result: null
const students = [
  {id:"30135", name:"황준하", career:"신소재 공학과", lang:"C", team:"사이트 개발", work:"시우와 함께 제작", result: { type:"link",  value:"https://rad-parfait-79836c.netlify.app/" }},
  {id:"30202", name:"강태영", career:"컴퓨터 공학과", lang:"Python", team:"게임 개발", work:"캐릭터 디자인 및 게임 영웅 공격모션 제작", result: { type:"image", value:"강태영.png" }},
  {id:"30216", name:"박석민", career:"컴퓨터공학", lang:"", team:"게임 개발", work:"html로 슈팅 게임 제작", result: { type:"link",  value:"https://sldpal.vercel.app/" }},
  {id:"30226", name:"이소연", career:"기계공학", lang:"C", team:"사이트 개발", work:"프론트엔드 개발", result: { type:"link",  value:"https://debate-dqy7.onrender.com/" }},
  {id:"30332", name:"주세훈", career:"게임 소프트웨어 학과", lang:"C, C++, C#, Python", team:"게임 개발", work:"스네이크 게임 개발 (html 이용)", result: { type:"link",  value:"https://snake-game-bay-seven.vercel.app/" }},
  {id:"30405", name:"김서후", career:"게임 소프트웨어 학과", lang:"C, C++, C#", team:"게임 개발", work:"유니티 써서 게임 제작 및 동아리 부원들한테 깃의 기초에 대해 알려줌.", result: { type:"link",  value:"https://drive.google.com/file/d/1LzpePWwSDtyAL3SlR6l2FPg3an2-NnEF/view?usp=sharing" }},
  {id:"30510", name:"박수환", career:"컴퓨터 공학과", lang:"", team:"사이트 개발", work:"infra 외부 연동", result: { type:"link",  value:"https://debate-dqy7.onrender.com/" }},
  {id:"30515", name:"양준서", career:"", lang:"", team:"게임 개발", work:"열심히 수업에 참여함", result: null},
  {id:"30619", name:"오승민", career:"전기공학", lang:"C++", team:"게임 개발", work:"", result: { type:"link",  value:"https://drive.google.com/file/d/1A5yKr3gcsTIHGb0G52LD2TfiTO_9iC2-/view?usp=sharing" }},
  {id:"30622", name:"이기영", career:"마케팅", lang:"", team:"사이트 개발", work:"프론트 엔드 구성(어떻게 디자인해 접속을 유도할 것인가)", result: { type:"link",  value:"https://debate-dqy7.onrender.com/" }},
  {id:"30706", name:"김민주", career:"방송미디어학과", lang:"C", team:"사이트 개발", work:"UI/UX 디자인 및 아이디어", result: { type:"link",  value:"https://debate-dqy7.onrender.com/" }},
  {id:"30715", name:"박민우", career:"데이터 분석가", lang:"C++, Python", team:"사이트 개발", work:"데이터베이스 연동 및 구축·관리", result: { type:"link",  value:"https://debate-dqy7.onrender.com/" }},
  {id:"30813", name:"박지호", career:"포크레인 조종사", lang:"", team:"게임 개발", work:"게임 사이트 개발", result: { type:"link",  value:"https://qkrwlgh.vercel.app/" }},
  {id:"30915", name:"양시우", career:"기계공학", lang:"C++", team:"사이트 개발", work:"준하와 함께 제작", result: { type:"link",  value:"https://rad-parfait-79836c.netlify.app/" }},
  {id:"31009", name:"김태우", career:"컴퓨터공학과 또는 AI소프트웨어 공학과", lang:"C++", team:"게임 개발", work:"짝맞추기 게임 제작 및 배포)", result: { type:"link",  value:"https://rlaxodn.vercel.app/" }},
  {id:"31118", name:"석동규", career:"미술 계열 게임 학과·학부", lang:"C++", team:"게임 개발", work:"프로그래밍 진행 중", result: { type:"link",  value:"https://tjrehdrb.vercel.app/" }},
  {id:"31205", name:"김산", career:"컴퓨터 공학", lang:"C, Python", team:"게임 개발", work:"유니티 게임 개발(Zip파일 다운->압축해제->ARTD.exe 실행\n(알 수 없는 게시자~~ 뜨는 경우) 추가정보->실행)", result: { type:"link",  value:"https://drive.google.com/file/d/1nCMNFzFnWEzuMTH3cu1s1WBh4CmbXZYv/view?usp=drivesdk" }},
  {id:"31207", name:"김주헌", career:"컴퓨터 / 인공지능", lang:"C, Python", team:"게임 개발", work:"산과 공동개발", result: { type:"link",  value:"https://drive.google.com/file/d/1nCMNFzFnWEzuMTH3cu1s1WBh4CmbXZYv/view?usp=drivesdk" }},
  {id:"31230", name:"최우준", career:"인공지능 및 머신러닝 분야", lang:"C, Python", team:"사이트 개발", work:"MVC 구조 설계", result: { type:"link",  value:"https://debate-dqy7.onrender.com/" }},
  {id:"31303", name:"권송현", career:"컴퓨터 공학 / 소프트웨어 공학", lang:"C, Python, Java, JS, HTML5", team:"사이트 개발", work:"사이트 개발, 사이트 전체에 틀 잡고 전체적으로 총괄함, 그후 배포", result: { type:"link",  value:"https://debate-dqy7.onrender.com/" }},
  {id:"31306", name:"김민준", career:"컴퓨터 공학", lang:"Python", team:"게임 개발", work:"", result: { type:"link",  value:"https://alswns.vercel.app/" }}
];

const clubDates = [
  "2026-03-25",
  "2026-04-18",
  "2026-05-06",
  "2026-05-13",
  "2026-06-10",
  "2026-06-24",
  "2026-07-15"
];

// 날짜별로 한 것을 여기에 적으면 돼요. 팀 항목을 안 적거나 null로 두면 "작성 안됨"으로 보여요.
const clubLog = {
  "2026-03-25": {
    "사이트 개발": "JDK, IntelliJ, MySQL을 깔아보고 사이트를 개발할 준비를 함. 야멜 파일을 작성하고 컨트롤러·메인·컨피그·html을 사용해 사이트를 켜면 / 이 나오게 함.",
    "게임 개발": null
  },
  "2026-04-18": { "사이트 개발": "프론트엔드/ 백엔드가 뭔지 알아보고 MVC구조에 대해서 탐구함", "게임 개발": null },
  "2026-05-06": { "사이트 개발": "사이트 개발", "게임 개발": null },
  "2026-05-13": { "사이트 개발": "시험전 자습", "게임 개발": null },
  "2026-06-10": { "사이트 개발": "사이트 개발", "게임 개발": null },
  "2026-06-24": { "사이트 개발": "시험 전 자습", "게임 개발": null },
  "2026-07-15": { "사이트 개발": null, "게임 개발": null }
};

let selectedDate = null;

function renderSchedule(){
  const today = new Date();
  today.setHours(0,0,0,0);
  const list = document.getElementById("scheduleList");
  list.innerHTML = clubDates.map(d=>{
    const dateObj = new Date(d);
    const isPast = dateObj < today;
    const isSelected = d === selectedDate;
    const [y,m,day] = d.split("-");
    return `<button type="button" class="schedule-pill${isPast ? " past" : ""}${isSelected ? " selected" : ""}" data-date="${d}">${m}월 ${day}일</button>`;
  }).join("");

  list.querySelectorAll(".schedule-pill").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      selectedDate = (selectedDate === btn.dataset.date) ? null : btn.dataset.date;
      renderSchedule();
      renderScheduleDetail();
    });
  });
}

function renderScheduleDetail(){
  const detail = document.getElementById("scheduleDetail");
  if(!selectedDate){
    detail.style.display = "none";
    detail.innerHTML = "";
    return;
  }
  const [y,m,day] = selectedDate.split("-");
  const log = clubLog[selectedDate] || {};
  const teams = ["사이트 개발", "게임 개발"];
  detail.style.display = "block";
  detail.innerHTML = `
    <div class="detail-date">${m}월 ${day}일에 한 것</div>
    ${teams.map(t=>{
      const text = log[t];
      const cls = t === "게임 개발" ? "게임" : "사이트";
      return `
        <div class="detail-row">
          <div class="detail-team ${cls}">${t}</div>
          <div class="detail-text${text ? "" : " empty"}">${text || "작성 안됨"}</div>
        </div>
      `;
    }).join("")}
  `;
}

const grid = document.getElementById("grid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("search");
const toast = document.getElementById("toast");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

function openLightbox(src, name){
  lightboxImg.src = src;
  lightboxCaption.textContent = name ? `${name} 결과물` : "";
  lightbox.classList.add("show");
}
function closeLightbox(){
  lightbox.classList.remove("show");
  lightboxImg.src = "";
}
lightbox.addEventListener("click", closeLightbox);
document.addEventListener("keydown", (e)=>{
  if(e.key === "Escape") closeLightbox();
});

let activeTeam = "전체";

function teamClass(team){
  if(team === "게임 개발") return "게임";
  if(team === "사이트 개발") return "사이트";
  return "미정";
}

function showToast(msg){
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(()=>toast.classList.remove("show"), 1600);
}

function cardText(s){
  const r = s.result;
  let resultLine = "결과물: 미제출";
  if(r){
    resultLine = r.type === "image" ? `결과물(사진): ${r.value}` : `결과물(링크): ${r.value}`;
  }
  return [
    `${s.name} (${s.id})`,
    `희망진로: ${s.career || "미정"}`,
    `사용가능 언어: ${s.lang || "미정"}`,
    `팀: ${s.team}`,
    `한 것: ${s.work || "기록 없음"}`,
    resultLine
  ].join("\n");
}

function copyText(text, btn){
  navigator.clipboard.writeText(text).then(()=>{
    if(btn){
      const orig = btn.textContent;
      btn.textContent = "복사됨 ✓";
      btn.classList.add("copied");
      setTimeout(()=>{ btn.textContent = orig; btn.classList.remove("copied"); }, 1200);
    }
    showToast("클립보드에 복사했어요");
  }).catch(()=>{
    showToast("복사에 실패했어요");
  });
}

function renderResultBox(s){
  const r = s.result;
  let inner = "";
  if(r && r.type === "image"){
    inner = `<div class="result-preview" data-img="${r.value}" data-name="${s.name}"><img src="${r.value}" alt="${s.name} 결과물"></div>`;
  } else if(r && r.type === "link"){
    inner = `<a class="result-link" href="${r.value}" target="_blank" rel="noopener">🔗 사이트 바로가기</a>`;
  } else {
    inner = `<div class="result-empty">아직 등록된 결과물이 없어요.</div>`;
  }

  return `<div class="result-box" data-id="${s.id}">${inner}</div>`;
}

function render(){
  const q = searchInput.value.trim().toLowerCase();
  const filtered = students.filter(s=>{
    const matchesTeam = activeTeam === "전체" || (activeTeam === "미정" ? teamClass(s.team)==="미정" : s.team === activeTeam);
    const haystack = `${s.name} ${s.id} ${s.career} ${s.lang} ${s.work}`.toLowerCase();
    const matchesQuery = q === "" || haystack.includes(q);
    return matchesTeam && matchesQuery;
  });

  emptyState.style.display = filtered.length ? "none" : "block";

  grid.innerHTML = filtered.map(s => `
    <div class="card" data-id="${s.id}">
      <div class="card-top">
        <div class="name-block">
          <div class="id">#${s.id}</div>
          <div class="name">${s.name}</div>
        </div>
        <div class="team-tag ${teamClass(s.team)}">${s.team === "" ? "미정" : s.team}</div>
      </div>
      <div class="meta">
        <div><b>희망진로</b> · ${s.career || "미정"}</div>
        <div><b>사용가능 언어</b> · ${s.lang || "미정"}</div>
      </div>
      <div class="work ${s.work ? "" : "empty"}">${s.work || "아직 기록된 활동이 없어요."}</div>
      <div class="result-label">결과물</div>
      ${renderResultBox(s)}
      <div class="card-bottom">
        <button class="copy-btn">이 카드 복사</button>
      </div>
    </div>
  `).join("");

  // wire up events
  grid.querySelectorAll(".card").forEach(card=>{
    const id = card.dataset.id;
    const student = students.find(s=>s.id===id);

    card.querySelector(".copy-btn").addEventListener("click", (e)=>{
      copyText(cardText(student), e.currentTarget);
    });

    const preview = card.querySelector(".result-preview");
    if(preview){
      preview.addEventListener("click", ()=>{
        openLightbox(preview.dataset.img, preview.dataset.name);
      });
    }
  });
}

document.querySelectorAll(".chip").forEach(chip=>{
  chip.addEventListener("click", ()=>{
    document.querySelectorAll(".chip").forEach(c=>c.classList.remove("active"));
    chip.classList.add("active");
    activeTeam = chip.dataset.team;
    render();
  });
});

searchInput.addEventListener("input", render);

document.getElementById("copyAll").addEventListener("click", (e)=>{
  const q = searchInput.value.trim().toLowerCase();
  const filtered = students.filter(s=>{
    const matchesTeam = activeTeam === "전체" || (activeTeam === "미정" ? teamClass(s.team)==="미정" : s.team === activeTeam);
    const haystack = `${s.name} ${s.id} ${s.career} ${s.lang} ${s.work}`.toLowerCase();
    const matchesQuery = q === "" || haystack.includes(q);
    return matchesTeam && matchesQuery;
  });
  const text = filtered.map(cardText).join("\n\n---\n\n");
  copyText(text, e.currentTarget);
});

render();
renderSchedule();
