/* ==========================================================
   📝 data.js : 홈페이지 내용 수정 파일
   ----------------------------------------------------------
   ✔ 이 파일만 고치면 홈페이지 내용이 바뀌어요.
   ✔ 따옴표("") 안의 글자만 바꿔 주세요.
   ✔ 따옴표, 쉼표(,), 중괄호({ }), 대괄호([ ])는 지우면 안 돼요!
     하나라도 지워지면 화면이 하얗게 나올 수 있어요.
   ========================================================== */


/* ==========================================================
   📁 이미지 / 음악 파일 경로 쓰는 법
   ----------------------------------------------------------
   이 파일에서 image, thumb, cover, file 처럼 "파일"을 적는 칸은
   모두 아래 방법 중 하나로 적으면 돼요.

   ① 파일을 index.html 과 같은 곳에 올렸을 때 → 파일 이름만
        image: "char1.png"

   ② 폴더를 만들어서 정리했을 때 → "폴더이름/파일이름"
        추천 폴더 구성 예시)
          index.html
          style.css
          data.js
          img/            ← 그림
            logo.png
            oc/           ← 폴더 안에 폴더도 가능
              char1.png
              char1_au.png
            pair/
              pair1.png
          music/          ← 음악
            bgm1.mp3
          log/            ← TRPG 로그 html
            session1.html

        이렇게 적어요)
          logo:     { image: "img/logo.png" }
          standing: [ { label: "기본", image: "img/oc/char1.png" } ]
          music:    { file: "music/bgm1.mp3" }
          logs:     [ { embed: "log/session1.html" } ]

   ③ 다른 사이트에 올린 파일 → https:// 로 시작하는 주소 전체
        image: "https://example.com/char1.png"
        ※ 트위터, 포스타입 등은 이미지 주소를 바로 쓰면 막히는 경우가 많아요.
          가능하면 나루에 직접 올려서 ① ② 방법으로 쓰는 걸 추천해요.

   ⚠ 자주 하는 실수
   - 대소문자를 정확히 : "Char1.PNG" 와 "char1.png" 는 다른 파일이에요.
   - 확장자까지 적기 : "char1" (✕) → "char1.png" (○)
   - 슬래시 방향은 / : "img\char1.png" (✕) → "img/char1.png" (○)
   - 맨 앞에 / 붙이지 않기 : "/img/char1.png" (✕) → "img/char1.png" (○)
   - 파일 이름은 영어, 숫자, - _ 만 쓰는 게 가장 안전해요.
     (띄어쓰기나 한글 이름은 서버에 따라 안 열릴 수 있어요)
   - 음악은 mp3 / m4a / ogg / wav 만 재생돼요. (유튜브 링크 ✕)
   - 그림이 안 나오면 : 파일 이름과 폴더 이름을 한 글자씩 비교해 보세요.
   ========================================================== */

window.SITE = {

  /* 📱 화면 너비가 이 숫자(px) 이하면 모바일 배치(세로로 쌓기)로 바뀌어요.
        휴대폰은 보통 360~430 / 세로 태블릿 768~820 */
  mobileWidth: 820,

  /* ----------------------------------------------------------
     ① 브라우저 탭에 표시되는 제목
     ---------------------------------------------------------- */
  title: "胡蝶夢",


  /* ----------------------------------------------------------
     ② 색상
     - 흰 바탕 + 지정색(point) 한 가지로 깔끔하게 표시돼요.
       글자, 버튼은 지정색 그대로 / 연한 선, 보조 글자는 지정색을
       흰색에 섞은 옅은 색으로 자동 계산돼요.
     - 특정 부분만 다른 색으로 바꾸고 싶으면 그 항목에 색을 적어요.
       비워 두면("") 자동 색이 그대로 쓰여요.
     - 색 적는 법 : "#ffffff" 같은 색상 코드
                    반투명은 "rgba(0, 0, 0, 0.5)" (마지막 숫자 0~1 = 투명도)
     - point 예시
         블랙        "#2b2b2b"
         차콜 그레이  "#4a4a4a"
         네이비      "#1f2a44"
         딥 그린     "#2f4a3a"
         버건디      "#5a1f2b"
     ---------------------------------------------------------- */
  colors: {
    point: "#35516e",           // ★ 지정색

    /* 바탕 */
    background: "",             // 바탕색 (기본 흰색, 화면 아래쪽 색)
    backgroundTop: "#e2f0ffff",          // 화면 위쪽 색 (기본: 지정색이 아주 옅게)
                                //   완전 흰 바탕을 원하면 "#ffffff"

    /* 로고 (로고 이미지를 쓰면 적용 안 됨) */
    logo: "",                   // 로고 글자색

    /* 메뉴 */
    menuText: "",               // 메뉴 글자색
    menuHover: "#35516e",              // 마우스를 올렸을 때 글자 + 선 색
    menuNumber: "",             // 01, 02 … 번호 색
    menuLine: "#e2f0ffff",               // 번호와 이름 사이 점선 색

    /* 메인 일러스트 액자 (frame: true 일 때) */
    frameBackground: "",        // 액자 안쪽 여백 색
    frameBorder: "",            // 액자 테두리 선 색
    frameShadow: "",            // 액자 뒤 오른쪽 아래 그림자 색
    placeholder: "",            // 이미지 넣기 전 자리 표시 상자 색
    placeholderText: "",        // 자리 표시 상자 글자색

    /* 투명 오브젝트 (frame: false 일 때) */
    objectShadow: "",           // 오브젝트 아래 그림자 색 (반투명 rgba 추천)

    /* 뮤직 플레이어 */
    player: {
      background: "",           // 플레이어 배경 (살짝 비쳐 보여요)
      border: "",               // 테두리 + 위쪽 구분 점선
      title: "",                // 곡 제목 글자색
      subText: "",              // 아티스트, 시간, MUSIC 글자, 작은 버튼 색
      playButton: "",           // 가운데 동그란 재생 버튼 색
      playIcon: "",             // 재생 버튼 안의 ▶ 아이콘 색
      bar: "",                  // 재생 바 / 볼륨 바 채워진 부분
      barEmpty: "",             // 재생 바 / 볼륨 바 빈 부분
      disc: ""                  // 회전 디스크 색 (커버 이미지가 없을 때)
    },

    /* ---------- Oc / Pair / Owner / Guest 화면 세부 색 ----------
       all 에 적으면 네 화면 모두, oc / pair / owner / guest 에 적으면 그 화면만 바뀌어요.
       (뒤에 적은 쪽이 우선 : all → 화면별 → 캐릭터/페어 대표색)
       비워 두면("") 위의 base(지정색)를 따라가요.

       point      : 그 화면의 지정색 (아래 항목을 비우면 이 색으로 자동 계산)
       title      : 큰 제목 글자 (캐릭터 이름, 페어 이름, 탭 제목 등)
       text       : 본문 글자
       sub        : 보조 글자 (날짜, 영문 이름, 설명 등)
       line       : 선, 테두리, 점선
       soft       : 옅은 바탕 (정보 칸, 로그 칸, 설명 칸 등)
       accent     : 강조색 (제목 바, 선택된 탭/버튼, 능력치 막대, 타임라인 점과 선)
       accentText : 강조색 위의 글자 (제목 바 글자, 선택된 버튼 글자)
       card       : 카드 / 칸 바탕 (프로필 카드, 방명록 칸, 탭 내용 칸 등)
       background : 화면 전체 바탕 (비우면 ③ 바탕 이미지와 기본 바탕이 보여요) */
    pages: {
      all:   { point: "", title: "", text: "", sub: "", line: "", soft: "", accent: "", accentText: "", card: "", background: "" },
      oc:    { point: "", title: "", text: "", sub: "", line: "", soft: "", accent: "", accentText: "", card: "", background: "" },
      pair:  { point: "", title: "", text: "", sub: "", line: "", soft: "", accent: "", accentText: "", card: "", background: "" },
      owner: { point: "", title: "", text: "", sub: "", line: "", soft: "", accent: "", accentText: "", card: "", background: "" }
    }
  },


  /* ----------------------------------------------------------
     ③ 바탕 이미지 (무늬, 옅은 일러스트 등)
     - image : 바탕 이미지 주소. 비워 두면("") 이미지 없이 색만 나와요.
               나루에 올린 파일 이름 또는 https:// 로 시작하는 주소
     - type  : 이미지를 까는 방식
               "cover"   → 화면을 꽉 채움 (일러스트, 사진용 / 일부가 잘릴 수 있음)
               "contain" → 이미지 전체가 다 보이게 (남는 곳은 바탕색)
               "pattern" → 작은 이미지를 바둑판처럼 반복 (무늬용)
     - patternSize : type 이 "pattern" 일 때 무늬 한 칸의 가로 크기 (숫자, px)
     - position : 이미지를 어디에 맞출지
                  "center" 가운데 / "top" 위 / "bottom" 아래
                  "left" 왼쪽 / "right" 오른쪽 / "right bottom" 오른쪽 아래 처럼 조합 가능
     - opacity  : 진하기 (0 ~ 1 / 0.1 = 아주 옅게, 1 = 원본 그대로)
     - blur     : 흐림 정도 (숫자, 0 = 선명 / 5~10 = 은은하게 뿌옇게)
     - grayscale: 흑백으로 바꿀지 (true / false, 따옴표 없이)
     - fadeBottom : 화면 아래쪽에서 이미지가 흰색으로 스르륵 사라지게 할지 (true / false)
     - scroll   : 이미지를 천천히 흘러가게 할지 (true / false / pattern 무늬에 잘 어울려요)
     ---------------------------------------------------------- */
  bgImage: {
    image: "",
    type: "cover",
    patternSize: 200,
    position: "center",
    opacity: 0.2,
    blur: 0,
    grayscale: false,
    fadeBottom: true,
    scroll: false
  },


  /* ----------------------------------------------------------
     ④ 로고 (화면 왼쪽)
     - image : 로고 이미지 주소. 비워 두면("") 아래 text 글자가 대신 나와요.
               나루에 이미지를 올렸다면 파일 이름만 적어도 돼요. 예) "logo.png"
               다른 곳에 올린 이미지는 https:// 로 시작하는 주소 전체를 적어요.
     - text  : 로고 이미지가 없을 때 보이는 글자 (줄바꿈은 \n)
     - size  : 로고 이미지 가로 크기 (숫자만, 단위 px / 추천 200~360)
     ---------------------------------------------------------- */
  logo: {
    image: "",
    text: "胡蝶夢",
    size: 300
  },


  /* ----------------------------------------------------------
     ⑤ 메인 일러스트 (화면 가운데)
     - image : 일러스트 이미지 주소 (로고와 같은 방법)
               비워 두면 자리 표시용 회색 상자가 나와요.
     - 세로형, 가로형 모두 가능해요. 비율에 맞춰 자동으로 크기가 조절돼요.
     - frame : 액자 테두리를 쓸지 정해요. (따옴표 없이 true / false)
               true  → 일반 일러스트용. 테두리 + 그림자 액자에 넣어 보여줘요.
               false → 배경을 지운(투명화한) PNG 오브젝트용.
                       액자 없이 바탕 위에 이미지만 떠 있는 것처럼 보여요.
     - shadow : frame 이 false 일 때 오브젝트 아래 은은한 그림자를 넣을지 (true / false)
     - size   : 일러스트(액자형, 오브젝트 모두)의 최대 세로 크기
                (숫자만, 단위 px / 기본 600, 추천 450~750)
                크게 하고 싶으면 숫자를 키우고, 작게 하고 싶으면 줄여요.
     ---------------------------------------------------------- */
  illust: {
    image: "neko.png",
    frame: true,
    shadow: true,
    size: 600
  },


  /* ----------------------------------------------------------
     ⑥ 메뉴 (화면 오른쪽)
     - name : 메뉴에 보이는 글자
     - link : 클릭하면 이동할 화면
              "#oc" Oc / "#pair" Pair / "#owner" Owner / "#guest" Guest
              다른 사이트로 보내고 싶으면 "https://..." 주소를 적어도 돼요.
     - 메뉴를 늘리려면 { name: "", link: "" }, 한 줄을 복사해서 붙여 넣어요.
       (번호 01, 02 … 는 자동으로 붙어요)
     ---------------------------------------------------------- */
  menu: [
    { name: "Oc",    link: "#oc" },
    { name: "Pair",  link: "#pair" },
    { name: "Owner", link: "#owner" }
  ],


  /* ----------------------------------------------------------
     ⑦ 뮤직 플레이어 (화면 왼쪽 아래)
     - 플레이어 윗부분을 잡고 끌면 위치를 옮길 수 있어요.
     - 오른쪽 위 ↗ 버튼을 누르면 새 창으로 분리돼요. ( ― 버튼은 접기) 새 창은 다른 페이지로
       이동해도 음악이 끊기지 않아요. (새 창을 닫으면 원래 자리로 돌아와요)

     - enable   : 플레이어를 쓸지 (true / false, 따옴표 없이)
     - autoplay : 들어오자마자 재생할지 (true / false)
                  ※ 브라우저 정책상 바로 재생이 막히면,
                    화면을 처음 클릭하는 순간 재생이 시작돼요.
     - volume   : 처음 볼륨 (0 ~ 1 사이 숫자 / 예: 0.5 = 50%)

     - list : 재생 목록 (위에서부터 순서대로 재생, 끝나면 처음으로)
         title  : 곡 제목
         artist : 가수 / 아티스트 이름
         file   : 음원 파일 주소 ★ 필수
                  나루에 mp3 파일을 올리고 파일 이름을 적어요. 예) "song.mp3"
                  mp3 / m4a / ogg / wav 파일만 가능해요.
                  ✖ 유튜브 링크는 재생되지 않아요. (자동으로 제외돼요)
         cover  : 디스크 자리에 보일 앨범 커버 이미지 (없으면 "" 비워두기)
     - 곡을 늘리려면 { … }, 한 덩어리를 복사해서 아래에 붙여 넣어요.
     ---------------------------------------------------------- */
  music: {
    enable: true,
    autoplay: false,
    volume: 0.5,
    list: [
      { title: "アイネクライネ", artist: "米津玄師", file: "src=アイネクライネ - 米津玄師.mp3", cover: "" }
    ]
  },

  /* ----------------------------------------------------------
     ⑦-2 캘린더 (메인홈 / 뮤직 플레이어와 같은 창 모양)
     - 윗부분을 잡고 끌면 위치를 옮길 수 있어요. ― 버튼은 접기.
     - 기념일이 있는 날은 숫자 아래 점이 찍히고,
       날짜를 누르면 그날의 기념일이 나와요.
     - 아래쪽에 "함께한 날 D+" 와 "다가오는 기념일 D-" 가 나와요.

     enable    : 캘린더를 쓸지 (true / false)
     position  : 처음 위치 "right-top" 오른쪽 위 / "right-bottom" 오른쪽 아래 / "left-top" 왼쪽 위
     folded    : 처음부터 접어둘지 (true / false)
     weekStart : 0 → 일요일부터 / 1 → 월요일부터
     upcoming  : 아래쪽에 보여줄 다가오는 기념일 개수 (0 이면 숨김)

     events : 기념일 목록
              date   : "03-14"      → 매년 3월 14일
                       "2026-10-31" → 그날 하루만
                       "2020-03-14" + yearly: true → 매년 + "n주년" 자동 표시
              title  : 기념일 이름
     counters : 함께한 날 세기 (D+) / 비우면 [] 숨김
              date   : 시작한 날 "YYYY-MM-DD"
              title  : 이름 (예: "A × B 사귄 지")
     countFromOne : 시작한 날을 1일로 셀지 (true / false, 기본 true)
     ---------------------------------------------------------- */
  calendar: {
    enable: true,
    position: "right-top",
    folded: false,
    weekStart: 0,
    upcoming: 2,
    events: [
      { date: "10-29", title: "아키 생일" },
      { date: "1887-04-24", title: "만남", yearly: true },
      { date: "08-17", title: "리에타 생일" },
      { date: "10-14", title: "에네베스 생일" },
      { date: "12-25", title: "크리스마스" }
    ],
    counters: [
      { date: "1887-04-24", title: "인연" }
    ],
    countFromOne: true
  }
,


  /* ==========================================================
     ⑧ Oc 화면 (주소 #oc)
     ----------------------------------------------------------
     - Oc 메뉴를 누르면 캐릭터 목록이 나오고,
       캐릭터를 누르면 프로필 화면이 열려요.
     - 색상(②), 바탕 이미지(③)는 메인홈과 똑같이 적용돼요.
     ========================================================== */
  oc: {

    /* ---------- 목록 화면 ---------- */
    title: "Oc",                      // 목록 화면 큰 제목
    subtitle: "Original Characters",  // 제목 아래 작은 글자
    listGrayscale: true,              // 목록 카드 이미지를 흑백으로 두고,
                                      // 마우스를 올리면 컬러로 (true / false)

    /* ---------- 프로필 화면 ---------- */
    fadeTime: 1.2,                    // 스탠딩이 나타나는 시간 (초)
    bgStanding: true,                 // 스탠딩을 뒤에 크게, 옅게 한 번 더 깔지 (true / false)
    bgStandingOpacity: 0.12,          // 뒤에 깔리는 스탠딩 진하기 (0 ~ 1)

    /* ---------- 캐릭터 목록 ----------
       캐릭터를 늘리려면 { 부터 }, 까지 한 덩어리를 통째로 복사해서
       아래에 붙여 넣고 내용을 바꿔요.

       id        : 영문/숫자로 된 캐릭터 고유 이름 (띄어쓰기 X, 겹치면 안 돼요)
                   홈페이지주소/#oc/char1 처럼 주소로 바로 프로필을 열 때 쓰여요.
       name      : 캐릭터 이름 (프로필 큰 제목)
       en        : 영문 이름 (목록 카드, 프로필 작은 글자)
       tag       : 이름 위 작은 태그 글자 (예: "No.01 · 주인공")
       subtitle  : 이름 아래 한 줄 소개
       desc      : 그 아래 짧은 설명 (줄바꿈은 \n)
       thumb     : 목록 카드에 보일 이미지 (세로형 추천 / 비우면 첫 스탠딩 사용)
       standingSize : 스탠딩 최대 세로 크기 (숫자, px / 기본 920)

       color     : ★ 캐릭터 대표색 (예: "#3b5b8c")
                   프로필을 열면 그 화면 전체(글자, 선, 제목 바, 버튼, 막대 …)가
                   이 색을 기준으로 바뀌어요. 비우면 기본 색.
       theme     : 대표색보다 더 세세하게 바꾸고 싶을 때 (생략 가능)
                   { title, text, sub, line, soft, accent, accentText, card, background }
                   항목 뜻은 ② colors → pages 와 같아요.
                   예) theme: { background: "#f3f6fb", accent: "#1d2f52" }

       standing  : 스탠딩 / 버전 목록 (기본, AU, 성장 버전, 의상 등)
                   2개 이상이면 왼쪽에 바꿔 보는 버튼이 생겨요.
                   label : 버튼 이름 / image : 스탠딩 이미지 (배경 투명 PNG 추천)
                   thumb : 버튼 작은 이미지 (비우면 image 사용)
                   ★ 버튼을 누르면 오른쪽 본문도 바꿀 수 있어요.
                     아래 항목을 버전 안에 적으면 그 버전에서만 내용이 바뀌어요.
                     tag, name, en, subtitle, desc, stats, badge, tabs, standingSize,
                     color, theme (AU 는 다른 색으로! 버튼을 누르면 색이 스르륵 바뀌어요)
                     적지 않은 항목은 캐릭터 기본 내용이 그대로 나와요.
                     (예: 의상만 다르면 label, image 만 적기
                          AU 처럼 설정이 다르면 tabs 까지 통째로 적기)

       stats     : 능력치 막대 (비우면 [] 숨김)
                   name : 항목 이름 / value : 0 ~ 100 숫자
       faction   : 소속 진영 이름 (없으면 "")
                   (관계 탭 카드에는 thumb 이미지가 쓰여요. 세로로 긴 이미지 추천)
                   글자가 똑같은 캐릭터끼리 관계 탭의 "같은 진영" 에 자동으로 모여요.
                   띄어쓰기까지 똑같이 적어야 같은 진영으로 인식돼요.
       badge     : 오른쪽 위 이미지 (진영 로고, 캐릭터 SD 등)
                   image : 이미지 주소 (배경 투명 PNG 추천)
                   title : 이미지 아래 굵은 글자 (예: "소속 진영") / 비우면 숨김
                   sub   : 그 아래 작은 글자 / 비우면 숨김
                   size  : 이미지 최대 크기 (숫자, px / 기본 160)
                   image, title 모두 비우면 자리 자체가 사라져요.

       tabs      : 아래쪽 탭 (프로필, 관계 … 원하는 만큼)
                   name     : 탭 이름
                   auto     : true 로 적으면 그 탭 맨 위에 관계 목록이 자동으로 나와요.
                              - 페어 : ⑨ pair 에 이 캐릭터가 들어간 페어가 있으면
                                       상대 캐릭터 + 관계 + 페어 화면으로 가는 버튼
                              - 같은 진영 : faction 이 같은 캐릭터들 + 프로필로 가는 버튼
                              페어를 추가하거나 진영을 적기만 하면 알아서 업데이트돼요.
                              (아래 sections 에 직접 쓴 내용은 그 밑에 이어서 나와요)
                   sections : 탭 안의 내용 덩어리들
                     title : 제목 (예: "성격")
                             title 과 en 을 둘 다 비우면("") 검은 제목 바 없이 내용만 나와요.
                     en    : 제목 옆 작은 영문 (예: "CHARACTER")
                     text  : 본문 (줄바꿈은 \n)
                     또는
                     rows  : 표 형식 [ ["항목", "내용"], ["항목", "내용"] ]
                     또는
                     images : 갤러리 (사진을 누르면 크게 보기, ← → 키로 넘기기)
                              { image: "큰 이미지", thumb: "작은 이미지(생략 가능)",
                                caption: "설명(생략 가능)" }
                              간단히 "pic1.png" 처럼 파일 이름만 나열해도 돼요.
                     columns : 갤러리 한 줄에 몇 장씩 (숫자 / 기본 3)
       ---------------------------------- */
    list: [
      {
        id: "char1",
        name: "아키/明",
        en: "AKI",
        tag: "SS-01",
        subtitle: "죽지 못해 사는 불멸자",
        desc: "'너를 다시 만날 수 있다면 몇 번이든 다시 시간을 되돌릴 거야.'",
        thumb: "",
        standingSize: 920,
        color: "",
        theme: { background: "" },

        standing: [
          /* 기본 : 아래 캐릭터 기본 내용이 그대로 나와요 */
          { label: "기본", image: "aki.png", thumb: "" },

          /* 성장 버전 : 능력치와 본문 일부를 바꾼 예시 */
          {
            label: "성장",
            image: "",
            thumb: "",
            tag: "XX-00 · ???",
            subtitle: "성장한 모습의 한 줄 소개",
            stats: [
              { name: "근력", value: 100 },
              { name: "민첩", value: 100 },
              { name: "지능", value: 100 },
              { name: "매력", value: 100 },
              { name: "운",   value: 0 }
            ],
            tabs: [
              {
                name: "프로필",
                sections: [
                  { title: "기본 정보", en: "INFORMATION", rows: [
                    ["나이", "불명"],
                    ["키", "169cm"]
                  ] },
                  { title: "정보", en: "DATA", text: "성장 후의 성격이 들어갑니다." }
                ]
              }
            ]
          }
        ],

        stats: [
          { name: "근력", value: 90 },
          { name: "민첩", value: 98 },
          { name: "지능", value: 85 },
          { name: "매력", value: 99 },
          { name: "운",   value: 40 }
        ],
        faction: ["가족", "이카루스"],
        tabs: [
          {
            name: "프로필",
            sections: [
              { title: "기본 정보", en: "INFORMATION", rows: [
                ["나이", "불명"],
                ["키", "164cm"],
                ["생일", "10월 29일"],
                ["좋아하는 것", "리에타, 가족,단 것, 검술, 면 요리, 귀여운 동물, 그림 그리기, 에쁜 것"],
                ["싫어하는 것", "채소, 어패류, 벌레, 담배, 독한 향수나 냄새, 시끄러운 것, 사람 많은 곳, 무례"]
              ] },
              { title: "성격", en: "CHARACTER", text: "귀차니즘 만렙, 자기희생적, 친한 사람 한정 애교쟁이" },
              { title: "배경", en: "BACKGROUND", text: "감정이 없는 껍데기에서 '스승'에게 주워진다. 그의 밑에서 검술과 기본적인 교육과 감정을 배운다.\n같이 살면서 자신과 비슷한 처지의 사람들과 가족을 맺는다." }
            ]
          },
          {
            name: "관계",
            auto: true,
            sections: [  // 따로 쓸 내용이 없으면 sections: [] 로 비우기
            ]
          },
          {
            name: "비밀설정",
            sections: [
              { title: "비밀설정", en: "SECRET", text: "한 어린아이의 상상 속 친구에서 원인 모를 힘으로 실체화가 된 세상의 법칙에 벗어난 이변적인 존재. 가족들이 모두 죽고 세상에 분노해 모든 신들을 죽이고 시간을 다루는 힘을 훔쳐 전부 처음으로 되돌리고 다시 시작한다." }
            ]
          },
          {
            name: "프롬프트",
            sections: [
              { title: "프롬프트",
                en: "PROMPT",
                text: "기본\n1girl, young woman, flawless pale skin, ethereal beauty, very long wavy silver-white hair, blunt bangs, face-framing strands, side braided hair detail, hair joined in the back with a traditional long red thread and tassel, striking ruby-red eyes, white vertical slit pupils, faint traditional red eyeshadow, confident smirk, confidently looking forward, wearing a white modern hanbok-style cropped jacket, wide sleeves, long sleeves completely covering hands, dark charcoal short-shorts, sky blue sheer ribbon sash tied into a large ornate bow at the back of the waist, long trailing tails, black lace-up combat boots, [pose expression or context - see below], high-quality anime illustration, cel shading style, detailed coloring, clean lines, [lighting condition - see below], [background description - see below]\n\n외형\n(masterpiece:1.3), (best quality:1.3), (ultra detailed:1.2), beautiful young woman, young adult woman, early twenties, attractive face, gentle sharp eyes, refined facial features, oval face, small nose, soft lips, gentle expression, fair skin, slender figure, slim body, graceful build, waist-length white hair, long straight white hair, silky white hair, thick hair, half-up braided hairstyle, single back braid, single red daenggi ribbon, long flowing red ribbon, gem-like crimson eyes, deep ruby red eyes, white vertical slit pupils, detailed irises, subtle traditional red eye makeup, thin eyebrows, long eyelashes\n\n의상\nwearing a white modern hanbok-style cropped jacket, wide long sleeves covering hands, black short-shorts, sky blue sheer ribbon sash tied into a large ornate bow at back of waist with long trailing tails, black lace-up combat boots"
              }
            ]
          },
          {
            name: "갤러리",
            sections: [
              { title: "", en: "", columns: 3, images: [
                { image: "gr-1.png"},
                { image: "gr-2.png"},
                { image: "gr-3.png"}
              ] }
            ]
          }
        ]
      },

      {
        id: "char2",
        name: "리에타/ᚱᛁᛖᛏᚨ",
        en: "RIETA",
        tag: "No.01",
        subtitle: "불멸자를 사랑하게 된 필멸자",
        desc: "'몇 번이든 다시 태어나도 너를 찾아갈게.'",
        thumb: "",
        standingSize: 920,
        color: "",
        standing: [
          { label: "기본", image: "rieta.png", thumb: "" }
        ],
        stats: [
          { name: "근력", value: 60 },
          { name: "민첩", value: 76 },
          { name: "지능", value: 80 },
          { name: "매력", value: 90 },
          { name: "운",   value: 65 }
        ],
        tabs: [
          {
            name: "프로필",
            sections: [
              { title: "기본 정보", en: "INFORMATION", rows: [
                ["나이", "23세"],
                ["키", "166cm"],
                ["생일", "8월 17일"],
                ["좋아하는 것", "아키, 예쁜 것, 양갱"],
                ["싫어하는 것", "더러운  것"]
              ] },
              { title: "성격", en: "CHARACTER", text: "정석적인 츤데레, 강한 책임감, 의외로 따뜻한 사람" },
              { title: "배경", en: "BACKGROUND", text: "10살 무렵, 노예로 팔려 갈 뻔한 걸 아키가 구해줄 때 첫눈에 반한다. 그 뒤로 항상 옆에 있으며 몇 번이든 다시 태어나도 찾아간다는 약속을 한다." }
            ]
          },
          {
            name: "관계",
            auto: true,
            sections: []
          },
          {
            name: "비밀설정",
            sections: [
              { title: "비밀설정", en: "SECRET", text: "이미 전생에 아키를 만난 적이 있으며 친하게 지내다가 모종의 이유로 헤어진다. 헤어지기 직전 몇 번이고 다시 태어나도 찾아간다는 약속을 이미 했었다. 그리고 약속은 계속 지켜지고 있다." }
            ]
          },
          {
            name: "프롬프트",
            sections: [
              { title: "프롬프트",
                en: "PROMPT",
                text: "외형\n1woman, solo, adult woman in her 20s, exceptionally beautiful, elegant mature beauty, sharp fox-like facial features, refined delicate face, pale porcelain skin, cold and aloof expression, dignified atmosphere, narrow upturned fox eyes, sharp almond-shaped eyes, light lavender eyes, pale violet irises, clear delicate eyelashes, cold intimidating gaze, slightly lowered eyelids, pure snow-white hair, chin-length blunt bob haircut, sleek silky straight hair, smooth straight hair, subtly inward-curled hair ends, delicate inward C-shaped tips, slightly curled inward ends only, distinctive three-pronged bangs, three separated pointed bang sections, sharp trident-shaped fringe, bangs swept toward the right side, rightward-swept three-pointed bangs, neat precise fringe, moderately slim feminine figure, naturally balanced body proportions, elegant slender silhouette, graceful feminine appearance"              
              }
            ]
          },
          {
            name: "갤러리",
            sections: [
              { title: "", en: "", columns: 3, images: [
                { image: "gr-4.png"},
                { image: "gr-5.png"}
              ] }
            ]
          }
        ]
      },
      
      {
        id: "char3",
        name: "에네베스/ᛖᚾᛖᚢᛖᛊ",
        en: "ENEVES",
        tag: "SS-02",
        subtitle: "인간에서 신으로 거듭난 불멸자",
        desc: "'너의 결말은 해피엔딩이길.'",
        thumb: "",
        standingSize: 920,
        color: "",
        standing: [
          { label: "기본", image: "eneves.png", thumb: "" }
        ],
        stats: [
          { name: "근력", value: 90 },
          { name: "민첩", value: 90 },
          { name: "지능", value: 60 },
          { name: "매력", value: 80 },
          { name: "운",   value: 70 }
        ],
        faction: "이카루스",
        tabs: [
          {
            name: "프로필",
            sections: [
              { title: "기본 정보", en: "INFORMATION", rows: [
                ["나이", "불명"],
                ["키", "154cm"],
                ["생일", "10월 14일"],
                ["좋아하는 것", "아키, 사랑스럽고 귀여운 것, 치장"],
                ["싫어하는 것", "무섭고 어두운 것, 혼자"]
              ] },
              { title: "성격", en: "CHARACTER", text: "활발하고 발랄한 마이페이스, 높은 친화력, 천연계" },
              { title: "배경", en: "BACKGROUND", text: "영국 후작가 영애 출신, 7살 때 저택 정원에 잘못 들어온 아키를 보고 순수한 마음으로 친구가 되자고 한다. 소중한 사람들을 게속 잃는 아키를 위해 인간의 신분으로 운명을 건드렸다가 죽지 않는 몸이 됐다." }
            ]
          },
          {
            name: "관계",
            auto: true,
            sections: []
          },
          {
            name: "프롬프트",
            sections: [
              { title: "프롬프트",
                en: "PROMPT",
                text: "외형\nmasterpiece, best quality, 1girl, solo, beautiful girl, delicate face, fair skin, slender figure, gentle smile,{{very long hair}}, {{pale icy blue hair}}, almost white hair, silky straight hair, slightly curled hair tips, long straight bangs, face-framing hair, hair below knees,asymmetrical hairstyle, character's left side hair hanging over left shoulder, character's right side hair tucked behind right ear, right ear visible, both sides equally long,{{large round eyes}}, soft rounded eyes, slightly droopy outer eye corners, innocent eyes, {{turquoise blue eyes}}, mint green undertones, sparkling irises\n\n네거티브\nworst quality, low quality, bad anatomy, bad hands, extra fingers, short hair, bob cut, pixie cut, shoulder-length hair, asymmetrical haircut, short side hair, undercut, curly hair, heavily wavy hair, spiral curls, both ears exposed, sharp eyes, narrow eyes, upturned eyes, fox eyes, cat eyes, fierce expression, green eyes, brown eyes, black hair, dark blue hair, pants, trousers, leggings, shorts, divided skirt, miniskirt, short dress, black clothing, colorful clothing, gold ornaments, armor, wings, animal ears, cropped, close-up, chibi"              
              }
            ]
          },
          {
            name: "갤러리",
            sections: [
              { title: "", en: "", columns: 3, images: [
                { image: ""},
                { image: ""}
              ] }
            ]
          }
        ]
      },
      {
        id: "char4",
        name: "카무이/神威",
        en: "KAMUI",
        tag: "SS-03",
        subtitle: "",
        desc: "",
        thumb: "",
        standingSize: 920,
        color: "",
        standing: [
          { label: "기본", image: "kamui.png", thumb: "" }
        ],
        stats: [],
        faction: "가족",
        tabs: [
          {
            name: "프로필",
            sections: [
              { title: "기본 정보", en: "INFORMATION", rows: [
                ["나이", "1000+세"],
                ["키", "192cm"]
              ] },
                ]
          },
          {
            name: "관계",
            auto: true,
            sections: []
          },
          {
            name: "프롬프트",
            sections: [
              { title: "프롬프트",
                en: "PROMPT",
                text: "외형\n1male, handsome mature man, early 30s appearance, youthful but mature facial features, refined masculine face, attractive mature beauty, slightly defined jawline, subtle cheekbone definition, long black hair, thick abundant hair, voluminous natural waves, loose soft curls, thick trident-shaped bangs, loose sidelocks, high voluminous ponytail tied with red cord, hair tips dissolving into dark smoke, black eyes, horizontally elongated eyes, level eye corners, sharp defined eyelids, stern stoic expression, prominent diagonal scar below the ear extending along the side of the jaw, broad shoulders, solid muscular build\n\n네거티브\nteenage boy, young boy, childlike face, baby face, childish features, overly youthful appearance, elderly man, old man, wrinkles, deep wrinkles, beard, mustache, stubble, rugged ugly face, exaggerated square jaw, overly bulky face, upturned eyes, droopy eyes, round eyes, tight curls, afro hair, sparse hair"              
              }
            ]
          },
          {
            name: "갤러리",
            sections: [
              { title: "", en: "", columns: 3, images: [
                { image: ""},
                { image: ""}
              ] }
            ]
          }
        ]
      },
      {
        id: "char5",
        name: "코하쿠/琥珀",
        en: "KOHAKU",
        tag: "No-02",
        subtitle: "",
        desc: "",
        thumb: "",
        standingSize: 920,
        color: "",
        standing: [
          { label: "기본", image: "kohaku.png", thumb: "" }
        ],
        stats: [],
        faction: "자매",
        tabs: [
          {
            name: "프로필",
            sections: [
              { title: "기본 정보", en: "INFORMATION", rows: [
                ["나이", "15세"],
                ["키", "149cm"]
              ] },
                ]
          },
          {
            name: "관계",
            auto: true,
            sections: []
          },
          {
            name: "프롬프트",
            sections: [
              { title: "프롬프트",
                en: "PROMPT",
                text: "1girl, fox girl,{{{short hair}}}, {{chin-length bob cut}}, fluffy hair, soft wavy hair, voluminous hair, short sidelocks, {wispy bangs}, see-through bangs, {{white hair}}, {{strawberry red inner hair}}, two-tone hair, colored inner hair, white outer hair, {{floppy fox ears}}, {{drooping fox ears}}, long floppy ears, downward-pointing ears, hanging fox ears, white fox ears, strawberry red inner ears, {large round eyes}, {red to pink gradient eyes}, multicolored eyes, {{white flower-shaped pupils}}, five-petaled flower pupils, {{fluffy fox tail}}, large bushy tail, white fox tail, strawberry red tail tip, {{cute lolita fashion}}, red and pink color scheme, frilly dress, layered skirt, puff sleeves, lace trims, ribbon decorations, heart-shaped ornaments, flower accessories, white lace details, pink bows, red ribbons, cute and elegant outfit, pastel pink accents"              
              }
            ]
          },
          {
            name: "갤러리",
            sections: [
              { title: "", en: "", columns: 3, images: [
                { image: ""},
                { image: ""}
              ] }
            ]
          }
        ]
      },
      {
        id: "char6",
        name: "카에데/楓",
        en: "KAEDE",
        tag: "No-03",
        subtitle: "",
        desc: "",
        thumb: "",
        standingSize: 920,
        color: "",
        standing: [
          { label: "기본", image: "kaede.png", thumb: "" }
        ],
        stats: [],
        faction: "자매",
        tabs: [
          {
            name: "프로필",
            sections: [
              { title: "기본 정보", en: "INFORMATION", rows: [
                ["나이", "300+세"],
                ["키", "168cm"]
              ] },
                ]
          },
          {
            name: "관계",
            auto: true,
            sections: []
          },
          {
            name: "프롬프트",
            sections: [
              { title: "프롬프트",
                en: "PROMPT",
                text: "girl, solo, adult woman, young adult, beautiful woman, elegant, alluring, kitsune, fox girl,{{white hair}}, {{white hair with crimson red tips}}, gradient hair, red tips, {{hair bun}}, loose hair bun, low bun, updo, {{blunt bangs}}, eyebrow-length bangs, long sidelocks, wavy sidelocks, loose strands of hair, face-framing hair,{{white fox ears}}, {{two fox ears}}, animal ear fluff, ears tilted outwards, red-tipped fox ears, golden bells hanging from fox ears, {{multiple tails}}, {{nine tails}}, fluffy fox tails, white tails, crimson red tail tips,red camellia hair ornament, red flower, golden hair stick, crescent moon hairpin,{{narrow eyes}}, {{tsurime}}, elongated eyes, sharp eyes, fox-like eyes, {{gradient eyes}}, crimson red upper irises, golden yellow lower irises, {{crescent-shaped pupils}}, {{white eyelashes}}, long eyelashes, thin white eyebrows, red eyeliner, red eyeshadow, subtle red shading under eyes,{{mole under right eye}}, fair skin, rosy skin, subtle blush, glossy rosy lips, slight smile, confident smile,long fingernails, red nails, red foxfire, floating red flames"              
              }
            ]
          },
          {
            name: "갤러리",
            sections: [
              { title: "", en: "", columns: 3, images: [
                { image: ""},
                { image: ""}
              ] }
            ]
          }
        ]
      }
    ]
  },


  /* ==========================================================
     ⑨ 페어 (Pair / 주소 #pair)
     ----------------------------------------------------------
     - Pair 메뉴를 누르면 페어 목록이 나오고, 페어를 누르면 페어 화면이 열려요.
     - 여기에 페어를 추가하면 Oc 프로필의 관계 탭(auto: true)에도
       자동으로 나타나요.
     - 페어 화면 : 처음엔 커버(양쪽 클로즈업 + 가운데 스탠딩)가 나오고,
                   아래쪽 탭 버튼을 누르면 그 내용이 열려요.
                   탭 버튼 순서 : [커버] + tabs 에 적은 탭들
                   양쪽 클로즈업을 누르면 그 캐릭터의 Oc 프로필로 바로 이동해요.

     ---------- 목록 / 공통 설정 ----------
     title      : 목록 화면 큰 제목
     subtitle   : 제목 아래 작은 글자
     fadeTime   : 가운데 스탠딩이 나타나는 시간 (초)
     coverTab   : 커버로 돌아가는 탭 버튼 이름 (예: "Cover", "Home")
     scriptFont : 커버의 큰 필기체 글자를 쓸지
                  "Pinyon" → 필기체 / "" (비우기) → 프리텐다드 기울임체

     ---------- 페어 하나에 들어가는 항목 ----------
     id       : 영문/숫자 고유 이름 (홈페이지주소/#pair/pair1 처럼 주소에 쓰여요)
     name     : 페어 이름 (관계 카드 아래쪽 큰 글자 / 예: "하야나세")
     en       : 페어 영문 이름 (이름 아래 작은 글자 / 비우면 "with 상대 이름")
     thumb    : 관계 카드에 들어갈 세로로 긴 이미지 (페어 그림 추천)
                비우면 상대 캐릭터 이미지가 대신 들어가요.
     relation : 둘의 관계 (카드 왼쪽 위 작은 꼬리표 / 예: "연인", "라이벌")
     color    : ★ 페어 대표색 → 페어 화면 전체가 이 색 기준으로 바뀌어요 (비우면 기본)
     theme    : 더 세세하게 { title, text, sub, line, soft, accent, accentText, card, background }
     members  : 페어에 속한 캐릭터들 (최대 4인)
                2인 → 왼쪽 1 / 오른쪽 1, 3인 → 왼쪽 2 / 오른쪽 1, 4인 → 왼쪽 2 / 오른쪽 2
                - 내 Oc 목록에 있는 캐릭터 : ⑧ 의 id 를 그대로 "char1"
                  (이름, 이미지는 Oc 에서 자동으로 가져오고, 누르면 그 프로필로 이동)
                - 다른 오너 캐릭터 등 목록에 없는 캐릭터 :
                  { name: "이름", en: "영문", thumb: "세로 이미지", link: "누르면 갈 주소(생략 가능)" }

     --- 페어 화면 커버 ---
     portraits    : 클로즈업 이미지 (members 순서대로, 최대 4개) [ "1번", "2번", "3번", "4번" ]
                    비우면 각 멤버 이미지가 대신 들어가요.
     standing     : 가운데 둘이 함께 있는 스탠딩 (배경 투명 PNG 추천)
     standingSize : 가운데 스탠딩 최대 세로 크기 (숫자, px / 기본 860)
     standings    : 스탠딩을 여러 장 넣고 싶을 때 (AU, 성장, 표정 차분 등)
                    2장 이상이면 동그란 도장을 누를 때마다 다음 스탠딩으로 바뀌어요.
                    (standings 를 쓰면 위의 standing 은 무시돼요)
                    label     : 도장에 작게 표시되는 이름 (예: "기본", "AU", "성장")
                    image     : 스탠딩 이미지
                    size      : 이 스탠딩만 크기를 다르게 (생략 가능)
                    portraits : 이 버전에서만 양쪽 클로즈업도 바꾸기 (생략 가능)
                    script    : 이 버전에서만 뒤 필기체 글자 바꾸기 (생략 가능)
                    color     : 이 버전에서만 화면 색 바꾸기 (생략 가능 / 도장을 누르면 색도 스르륵)
                    theme     : 이 버전에서만 세부 색 바꾸기 (생략 가능)
     script       : 뒤에 크게 깔리는 필기체 글자 (비우면 en 사용)
     desc         : 왼쪽 아래 페어 이름 밑 짧은 설명 (줄바꿈은 \n)
     stamp        : 동그란 도장 { title: "큰 글자", text: "작은 글자" }
                    둘 다 비워도 standings 가 2장 이상이면 버전 표시와 함께 나와요.
     date         : 오른쪽 아래 숫자 { big: "01", sub: "January", small: "2026.01" }
                    기념일, 만난 날 등 / 셋 다 비우면 숨김

     --- 탭 내용 ---
     tabs         : Oc 의 tabs 와 똑같은 형식 (text / rows / images 모두 가능)
                    탭 이름이 아래쪽 버튼이 되고, 누르면 오른쪽 칸에 내용이 나와요.

     --- 타임라인 탭 ---
     탭 안에 timelines 를 적으면 가로 타임라인이 그려져요. (내용 칸이 넓게 열려요)
     timelines : 타임라인 목록. 2개 이상이면 위쪽에 전환 버튼이 생겨요.
                 (본편, AU 1, AU 2 … 처럼 따로따로 만들 수 있어요)
       name   : 전환 버튼 이름 (예: "본편", "AU · 학원")
       desc   : 타임라인 위 짧은 설명 (생략 가능)
       events : 사건 목록 (왼쪽부터 순서대로)
         date  : 날짜/시기 (예: "2020.03", "1년 전")
         title : 사건 이름
         text  : 점을 누르거나 마우스를 올리면 아래 칸에 나오는 설명 (생략 가능)
         size  : 점 크기 1 (작게) / 2 (중간) / 3 (크게) — 중요한 사건은 크게

     --- TRPG 로그 백업 탭 ---
     탭 안에 logs 를 적으면 로그 보관함이 돼요. (왼쪽 목록 / 오른쪽 로그)
     logs : 로그 목록 (세션마다 하나씩)
       title    : 세션 / 시나리오 이름
       date     : 날짜
       system   : 룰 (예: "CoC 7th", "인세인")
       gm       : GM / KP 이름
       players  : 참가자 (예: "A (PL1), B (PL2)")
       desc     : 짧은 설명 (생략 가능)
       link     : 원본 로그 주소 → "원본 보기" 버튼 (생략 가능)
       embed    : 코코포리아 등에서 내보낸 html 로그 파일을 통째로 보여주기
                  나루에 올린 파일 이름 (예: "log1.html") / 이걸 쓰면 raw 는 무시돼요
       speakers : 말하는 사람 설정 (생략 가능)
                  { "이름": { image: "프사.png", side: "right" } }
                  side: "right" → 오른쪽 진한 말풍선 / gm: true → GM 말풍선
       raw      : 로그 글을 그대로 붙여 넣는 곳. ` (백틱) 사이에 여러 줄로 적어요.
                  이름: 대사      → 말풍선
                  # 장면 이름     → 장면 구분선
                  > 판정 결과     → 시스템 (주사위 등)
                  그 외 글        → 지문 (가운데 기울임체)
                  ※ raw 안에서는 ` (백틱) 글자를 쓰면 안 돼요.
     ========================================================== */
  pair: {
    title: "pair",
    subtitle: "Couples & Pairs",
    fadeTime: 1.2,
    coverTab: "Cover",
    scriptFont: "Pinyon",

    list: [
      {
        id: "pair1",
        name: "인연",
        en: "Rinne",
        thumb: "pr-1.png",
        relation: "운명",
        color: "",
        theme: { background: "" },
        members: ["char1", "char2"],

        portraits: ["", ""],
        standingSize: 860,
        standings: [
          { label: "기본", image: "pr-1.png" }
        ],
        script: "",
        desc: "타임리프 불멸자 & 기억을 잃지 않는 필멸자",
        date: { big: "04", sub: "April", small: "1887.04" },

        tabs: [
          {
            name: "갤러리",
            sections: [
              { title: "", en: "", columns: 3, images: [
                { image: "pr-3.png" }
              ] }
            ]
          }
        ]
      },
      {
        id: "pair2",
        name: "단짝",
        en: "Shinyu",
        thumb: "pr-2.png",
        relation: "소꿉친구",
        members: ["char1", "char3"],

        portraits: ["", ""],
        standing: "pr-2.png",
        script: "",
        desc: "시간 & 운명",
        stamp: { title: "", text: "" },
        date: { big: "04", sub: "April", small: "1887.04" },
        tabs: [
          {
            name: "갤러리",
            sections: [
              { title: "", en: "", columns: 3, images: [
                { image: "", caption: "그림 설명" }
              ] }
            ]
          }
        ]
      }
    ]
  },


  /* ==========================================================
     ⑩ 오너 (Owner / 주소 #owner)
     ----------------------------------------------------------
     - 왼쪽 : 오너 프로필 카드 (사진, 닉네임, 소개, 그 아래 배너)
     - 오른쪽 : 탭 (About 등) + 탭 옆에 트위터/포스타입 링크 버튼
     ========================================================== */
  owner: {
    title: "Owner",                   // 큰 제목
    subtitle: "About the owner",      // 제목 아래 작은 글자

    /* ---------- 왼쪽 프로필 카드 ---------- */
    profile: {
      image: "chya-chya.png",                      // 프로필 사진 (SD, 프사 등)
      shape: "circle",                // 사진 모양 "circle" 동그라미 / "square" 둥근 네모
      name: "챠챠",
      en: "Chya Chya",
      intro: "뉴비예요...",
      /* 링크 버튼 : 오른쪽 탭 버튼 옆에 나와요 (원하는 만큼 추가 / 새 창으로 열려요) */
      links: [
        { name: "X (Twitter)", url: "https://x.com/gnt_r_002" }
      ]
    },

    /* ---------- 오른쪽 탭 ----------
       Oc 의 tabs 와 똑같은 형식 (text / rows / images 모두 가능) */
    tabs: [
      {
        name: "About",
        sections: [
          { title: "오너 정보", en: "PROFILE", rows: [
            ["활동명", "챠챠"],
            ["성인 여부", "성인"],
            ["주 활동", "그림, 사담, 짤뽑"],
            ["연락", "DM 편하게 주세요!"]
          ] },
          { title: "주의사항", en: "NOTICE", text: "X 활동에 익숙하지 않아요." }
        ]
      }
    ],

    /* ---------- 배너 (왼쪽 카드의 닉네임, 소개 아래) ----------
       배너를 모두 비우면 배너 칸은 숨겨져요.
       왼쪽 카드는 스크롤되지 않고, 소개 글은 최대 4줄까지 보여요. */
    banner: {
      columns: 2,                     // 한 줄에 배너 몇 개씩 (숫자 / 기본 2)
                                      // 배너가 많아 카드 밖으로 넘치면 자동으로 개수를 늘려 작게 맞춰요

      /* 링크 배너 모음 : 묶음(groups)을 원하는 만큼 만들 수 있어요
         name  : 묶음 이름 (예: "Friends", "Pair", "Site")
         items : 배너 목록
                 name  : 배너 이름 (마우스를 올리면 표시 / 이미지가 없으면 글자로)
                 image : 배너 이미지
                 link  : 눌렀을 때 갈 주소 (새 창으로 열려요) */
      groups: [
        {
          name: "Friends",
          items: [
            { name: "루", image: "", link: "https://ru-curated-character-archive.lovable.app/" },
            { name: "리엔", image: "", link: "https://reinend.vercel.app/" },
            { name: "설효", image: "", link: "https://seolhyo2323.luv3r.me/" },
            { name: "유나", image: "", link: "https://yuna222.naru.pub/prompt-shelf" },
            { name: "조랭", image: "", link: "https://joreng-i.naru.pub/joreng_i/" },
            { name: "맛탕", image: "", link: "https://t__tang.luv3r.me/" },
            { name: "소벤", image: "", link: "https://soben_0.luv3r.me/" },
            { name: "유람", image: "", link: "https://yuram.lovable.app/" },
            { name: "해율", image: "", link: "https://sealaw_030.luv3r.me/" }
          ]
        }
      ]
    }
  },
};
