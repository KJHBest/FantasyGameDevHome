# FantasyGameDev 게임 모음

공개한 게임을 한곳에 모은 페이지입니다. 웹게임은 페이지 안에서 바로 플레이하고, 체험판은 내려받고, 정식판은 스팀으로 연결됩니다.

**https://kjhbest.github.io/FantasyGameDevHome/**

빌드 과정이 없는 정적 페이지입니다. `main` 브랜치에 올리면 GitHub Pages에 그대로 반영됩니다.

## 로컬에서 보기

```sh
python -m http.server 8777    # http://localhost:8777
```

## 게임 추가하기

1. `js/games.js`에 항목을 하나 추가합니다. 필드 설명은 파일 위쪽에 있습니다.
2. `assets/img/`에 이미지를 넣습니다.
   - `<id>-t.webp`: 목록 썸네일 (288×144)
   - `<id>-0.webp`, `<id>-1.webp` …: 정보 창 화면. 장수를 `shots`에 적습니다.

`play.itch`는 itch 업로드 번호입니다. 게임 페이지 소스의 `itch.zone/html/<번호>/`에서 볼 수 있습니다.

## itch에 새 빌드를 올린 뒤

itch는 새 파일을 올리면 업로드 번호가 바뀌어서, 페이지의 바로 플레이가 옛 버전을 가리키거나 열리지 않습니다. 아래를 실행하면 번호를 찾아 고칩니다(Node.js 18 이상). 고친 뒤 커밋하고 올리세요.

```sh
node tools/check-links.mjs --fix
```

## 고친 내용이 바로 보이게 하기

`js`와 `css` 주소에는 내용 지문(`?v=…`)이 붙어 있어서, 방문자가 예전 파일을 보지 않습니다. 커밋할 때 자동으로 갱신됩니다. 저장소를 새로 내려받은 PC에서는 한 번만 켜 주세요.

```sh
git config core.hooksPath .githooks
```

## 링크로 바로 열기

- 게임: `#succubus`, `#slime`처럼 `js/games.js`의 `id`
- 분류: `#steam`, `#play`, `#download`, `#kids`, `#lab`

## 라이선스

글꼴 [Galmuri](https://github.com/quiple/galmuri)는 SIL Open Font License 1.1입니다(`assets/fonts/OFL-Galmuri.txt`). 게임 이미지의 권리는 FantasyGameDev에 있습니다.
