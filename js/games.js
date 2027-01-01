// 게임 목록. 새 게임은 여기에 한 덩어리만 추가하면 됩니다. (자세한 설명은 README.md)
//
// group : main(대표작) | kids(어린이) | lab(시제품)
// shots : assets/img/<id>-0.webp 부터 번호순 장수. 목록 썸네일은 <id>-t.webp
// play  : 페이지 안에서 바로 플레이. { itch: 업로드번호 } 또는 { url: 주소 }, w/h 는 게임 화면 크기
// steam : 스팀 앱 번호, release: 출시일(이 날짜 전이면 '찜하기', 지나면 '스팀에서 구매')

const ITCH = "https://jeremykim84.itch.io/";
const PAGES = "https://kjhbest.github.io/";

export const GAMES = [
  {
    id: "dystopia", group: "main", shots: 6,
    title: "Dystopia Girls : Countdown", genre: "덱빌딩 로그라이트",
    desc: "빼앗긴 지상을 되찾기까지 30일. 여섯 안드로이드 소녀와 덱을 짜서 인류 최후의 보루를 지키고, 한 명 한 명의 이야기를 따라갑니다.",
    info: [["상태", "정식 출시 · 2026.1.26"], ["기종", "Windows"]],
    steam: 4016940, release: "2026-01-26",
  },
  {
    id: "succubus", group: "main", shots: 6,
    title: "Succubus Crawler", genre: "3D 증분 던전 크롤러",
    desc: "방향은 당신이, 싸움은 서큐버스가. 스스로 걸으며 마법을 쏘는 릴리를 좌우로 이끌어 적을 겨누고 탄을 피합니다. 쓰러져도 골드는 남고, 각인 트리는 계속 자랍니다.",
    info: [["상태", "2027.1.4 출시 예정 · 체험판 공개 중"], ["기종", "Windows"], ["언어", "한국어, 영어, 일본어, 중국어(간체)"], ["안내", "노출 있는 의상이 나옵니다"]],
    steam: 5434190, release: "2027-01-04", demo: 5548030,
    itch: ITCH + "succubus-crawler", download: "체험판 다운로드 (itch, 228MB)",
  },
  {
    id: "loremarch-idle", group: "main", shots: 6,
    title: "LOREMARCH IDLE", genre: "픽셀 방치형 RPG",
    desc: "걷는 것도 싸우는 것도 파티가 알아서 합니다. 당신은 동료를 모으고 장비를 벼려 그들을 더 세게 만들면 됩니다. 막히면 환생해서 더 멀리 행군하세요.",
    info: [["상태", "개발 중 · 웹 체험판 공개 중"], ["기종", "웹, Windows(스팀 예정)"]],
    steam: 5788810, release: null,
    play: { itch: 21103905, w: 1280, h: 760 }, itch: ITCH + "loremarch-idle",
  },
  {
    id: "loremarch", group: "main", shots: 5,
    title: "LOREMARCH", genre: "로그라이크 파티 RPG",
    desc: "쓰러진 자는 전승이 되고, 남은 자는 행군한다. 선술집에서 동료를 모아 매번 새로 그려지는 대륙을 걷습니다. 지난 파티가 남긴 기억이 다음 행군을 이끕니다.",
    info: [["상태", "개발 중"], ["기종", "웹, Windows"]],
    play: { itch: 20922938, w: 1280, h: 720 }, itch: ITCH + "loremarch",
    download: "윈도우판 다운로드 (itch, 151MB)",
    site: PAGES + "loremarch/", siteLabel: "공식 사이트 · 도감",
  },
  {
    id: "dystopia-vn", group: "main", shots: 5,
    title: "Dystopia Girls : Visual Novel", genre: "비주얼 노벨",
    desc: "Dystopia Girls : Countdown의 이야기를 비주얼 노벨로 읽습니다. 설치 없이 브라우저에서 바로 시작됩니다.",
    info: [["상태", "공개 · 무료"], ["기종", "웹"]],
    play: { itch: 21493904, w: 1280, h: 720 }, itch: ITCH + "dystopia-girls-countdown-visual-novel",
  },
  {
    id: "loremarch-world", group: "main", shots: 3,
    title: "LOREMARCH WORLD", genre: "온라인 협동 오픈월드 RPG",
    desc: "「귀여운 영웅 : 미르의 땅」의 온라인판입니다. 넓은 땅을 함께 걸으며 장비를 모으고 벼려, 마왕과 바다 너머의 전설에 맞섭니다. 투기장과 레이드도 있고, 혼자 시작할 수도 있습니다.",
    info: [["상태", "공개 · 무료"], ["기종", "웹 (PC, 폰)"], ["언어", "영어, 한국어 (첫 화면 ⚙에서 변경)"], ["조작", "WASD, 마우스, 터치, 게임패드"]],
    play: { url: "https://loremarch-world.kjhbest.workers.dev/" },
  },
  {
    id: "clean-villa", group: "main", shots: 5,
    title: "뿅! 클린빌라", genre: "슬라임 청소 액션",
    desc: "말랑한 젤리 슬라임 포무를 굴려 집 안 가득한 쓰레기를 꿀꺽 삼킵니다. 먹을수록 커져서 과자 봉지에서 신발, 쿠션, 빨래 더미까지 삼키게 됩니다. 풀빌라, 학교, 놀이터, 쇼핑몰, 유럽 마을에서 혼자 하거나 최대 4명이 겨룹니다.",
    info: [["상태", "공개 · 무료"], ["기종", "웹 (PC, 태블릿, 폰)"], ["언어", "한국어, 영어"], ["조작", "WASD, 마우스, 터치"]],
    play: { url: "https://pop-clean-villa.kjhbest.workers.dev/" },
  },
  {
    id: "skyforge", group: "main", shots: 4,
    title: "SKYFORGE", genre: "메카 슈트 비행 시뮬레이션",
    desc: "메카 슈트 AEGIS Mk.VII를 입고 노을 지는 하늘을 자유롭게 납니다. 뉴욕, 서울, 사막, 알프스·히말라야 가운데 골라 날 수 있고, 거리나 옥상에 내려 걸을 수도 있습니다. 서울에서는 한강 물속까지 들어갑니다.",
    info: [["상태", "공개 · 무료"], ["기종", "웹 (PC, 태블릿, 폰)"], ["언어", "한국어"], ["조작", "WASD, 마우스, 터치"]],
    play: { url: "https://skyforge-nyc.pages.dev/" },
  },
  {
    id: "slime", group: "kids", shots: 1,
    title: "말랑 슬라임 대모험", genre: "3D 놀이터 모험",
    desc: "말랑말랑한 슬라임이 되어 별조각을 모읍니다. 불, 물, 얼음으로 변신하고 놀이기구도 탑니다.",
    info: [["상태", "공개 · 무료"], ["기종", "웹 (PC, 태블릿, 폰)"], ["조작", "WASD, 마우스, 터치, 게임패드"]],
    play: { url: PAGES + "3DKidsRPG/" },
  },
  {
    id: "momo-abc", group: "kids", shots: 1,
    title: "모모의 뉴욕 ABC 산책", genre: "알파벳 · 파닉스",
    desc: "고양이 모모와 3D 뉴욕 골목을 걸으며 알파벳과 파닉스를 배웁니다. 스테이지 88개, 단어 264개, 동화 8편이 들어 있습니다.",
    info: [["상태", "공개 · 무료"], ["기종", "웹 (아이패드 가로, PC)"]],
    play: { url: PAGES + "momo-abc/" },
  },
  {
    id: "hangul", group: "kids", shots: 3,
    title: "뿅! 한글빌라", genre: "한글 놀이",
    desc: "젤리 슬라임 포무를 굴려 들려준 글자를 찾아 꿀꺽 삼킵니다. 자음과 모음을 배 속에서 합쳐 글자를 만들고, 낱말까지 익힙니다.",
    info: [["상태", "공개 · 무료"], ["기종", "웹 (PC, 태블릿, 폰)"]],
    play: { url: PAGES + "hangul-villa/" },
  },
  {
    id: "dino", group: "kids", shots: 1,
    title: "공룡 나라", genre: "백과사전 · 3D 탐험",
    desc: "공룡 200종을 그림과 음성으로 만나는 백과사전과, 차를 타고 섬을 돌며 공룡을 찾는 3D 테마파크가 함께 있습니다.",
    info: [["상태", "공개 · 무료"], ["기종", "웹 (PC, 태블릿)"]],
    play: { url: PAGES + "dino-encyclopedia/" },
  },
  {
    id: "pet-friends", group: "kids", shots: 5,
    title: "몽실몽실 내 친구", genre: "강아지 · 고양이 돌보기",
    desc: "강아지 8품종과 고양이 6품종 가운데 친구를 골라 이름을 지어 주고 함께 삽니다. 쓰다듬고, 밥을 주고, 씻기고, 공원을 산책하다 보면 점점 친해지고 어른으로 자랍니다. 벌도 없고 아픈 일도 없어 어린이가 혼자 놀기 좋습니다.",
    info: [["상태", "공개 · 무료"], ["기종", "웹 (PC, 태블릿, 폰)"], ["언어", "한국어"], ["조작", "마우스, 터치"]],
    play: { url: PAGES + "KidzPetFriends/" },
  },
  {
    id: "archmage", group: "lab", shots: 2,
    title: "Archmage : BattleSiege", genre: "뱀서라이크 디펜스",
    desc: "대마법사가 되어 몰려오는 적에게서 성을 지킵니다. 반응을 보려고 만든 한 스테이지짜리 시제품입니다.",
    info: [["상태", "시제품"], ["기종", "웹"]],
    play: { itch: 16703039, w: 1280, h: 760 }, itch: ITCH + "archmage-battlesiege",
  },
  {
    id: "deathparade99", group: "lab", shots: 1,
    title: "Death Parade 99", genre: "불릿 헤븐 로그라이크",
    desc: "집에 가고 싶은 마법 여고생이 99층 탑을 오르게 된 건에 대하여. 이동만 하면 마법은 자동으로 나갑니다. 정상에 귀가의 문이 있습니다.",
    info: [["상태", "개발 중"], ["기종", "웹"], ["조작", "WASD"]],
    play: { itch: 19668010, w: 1920, h: 1080 }, itch: ITCH + "deathparade99",
  },
  {
    id: "rabbity", group: "lab", shots: 2,
    title: "FindingRabbity", genre: "액션 · 니케 팬게임",
    desc: "바니 앨리스가 사라진 토끼 씨를 찾아 나섭니다. 비공식 팬게임입니다.",
    info: [["상태", "공개 · 무료"], ["기종", "웹, Windows"], ["조작", "WASD, 마우스 왼쪽 버튼"]],
    play: { itch: 18343608, w: 1280, h: 720 }, itch: ITCH + "findingrabbity",
    download: "윈도우판 다운로드 (itch, 125MB)",
  },
  {
    id: "lovebug", group: "lab", shots: 2,
    title: "러브버그 소탕작전", genre: "클릭 액션",
    desc: "사랑은 자유, 러브버그는 용납불가. 몰려드는 러브버그를 클릭해서 소탕합니다.",
    info: [["상태", "시제품"], ["기종", "웹"], ["조작", "마우스"]],
    play: { itch: 18098423, w: 1280, h: 720 }, itch: ITCH + "lovebug",
  },
  {
    id: "traffic", group: "lab", shots: 1,
    title: "TrafficJamTrash", genre: "탑다운 드라이빙",
    desc: "차로 꽉 막힌 도로를 위에서 내려다보며 달리는 짧은 웹게임입니다.",
    info: [["상태", "공개 · 무료"], ["기종", "웹"]],
    play: { itch: 18012806, w: 1280, h: 960 }, itch: ITCH + "trafficjamtrash",
  },
  {
    id: "jigsaw", group: "lab", shots: 2,
    title: "Anime JigSaw", genre: "직소 퍼즐",
    desc: "조각을 맞춰 일러스트를 수집하는 퍼즐입니다. 압축을 풀고 JigSawPuzzleFrame.exe를 실행하세요.",
    info: [["상태", "개발 중"], ["기종", "Windows"]],
    itch: ITCH + "jigsaw-anime-test", download: "다운로드 (itch, 266MB)",
  },
];
