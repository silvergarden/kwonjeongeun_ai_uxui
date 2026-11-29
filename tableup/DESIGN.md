# TableUp v2.0 디자인 시스템

- 대상: 팀 모임 테이블 플래너 TableUp의 개선안 v2.0 (웹 프로토타입 `index.html`, Figma의 v2.0 섹션)
- 기준일: 2026. 11. 29.
- 기준: Figma 변수 모음 'Tokens v2'(Light/Dark 두 모드)가 원본이다. `index.html`의 색·움직임 CSS 변수는 이 변수를 내보낸 값으로 만든다. 손으로 따로 고치지 않는다.
- 성격: 크림색 종이 바탕에 잉크색 글자와 버튼. 색은 테이블을 알아보는 데 쓰고, 브랜드는 잉크·종이와 도형 4가지(원·네모·세모·아치)로 만든다.

---

## 1. 정체성과 주요 Task

TableUp은 단톡방에서 정한 팀 모임 시간에, 팀이 다 같이 앉을 로비 테이블을 지난 기록으로 골라 두고 당일에 센서로 다시 확인해 알려 주는 앱이다. 예약 앱이 아니다.

| 순서 | Task | 어디서 |
|---|---|---|
| 1 | 새로운 팀 모임 자리 정하고 팀원에게 알리기 | 팀 모임 탭의 + 버튼 |
| 2 | 당일 알림 받고 대안 테이블로 바꾸기 | 알림 |
| 3 | 지금 바로 앉을 자리 찾기 | 지금 지도 탭 |
| 4 (보조) | 정한 모임 바꾸기·취소하기 | 모임 상세 |

## 2. 색

| 변수 | 라이트 | 다크 |
|---|---|---|
| `paper` | `#f7f5f0` | `#121211` |
| `surface` | `#ffffff` | `#1d1c1a` |
| `ink` | `#141414` | `#f2efe8` |
| `ink-2` | `#5f5b55` | `#bdb7ad` |
| `ink-3` | `#75706a` | `#9a948a` |
| `line` | `#e7e4de` | `#2e2c29` |
| `line-strong` | `#d6d2cb` | `#3d3a36` |
| `track` | `#e6e2da` | `#33302c` |
| `table/pink` | `#ff4f9a` | `#ff4f9a` |
| `table/lemon` | `#ffe14d` | `#ffe14d` |
| `table/sky` | `#3c7bff` | `#3c7bff` |
| `table/lavender` | `#b69cff` | `#b69cff` |
| `status/mint` | `#2bd67b` | `#2bd67b` |
| `status/mint-soft` | `#dff8ea` | `#133524` |
| `status/mint-text` | `#0b6b3a` | `#6fe3a6` |
| `status/sun` | `#ffb020` | `#ffb020` |
| `status/sun-soft` | `#fff1cc` | `#3a2d0e` |
| `status/sun-text` | `#7a4a00` | `#ffc85a` |
| `status/coral` | `#ff5a4e` | `#ff5a4e` |
| `status/coral-soft` | `#ffe4e1` | `#3e1916` |
| `status/coral-text` | `#b4231a` | `#ff9a91` |
| `status/stone` | `#bdb8b0` | `#bdb8b0` |
| `status/stone-soft` | `#eeebe6` | `#2a2825` |
| `status/stone-text` | `#5f5b55` | `#bdb7ad` |
| `on-ink` | `#ffffff` | `#141414` |
| `table/aqua` | `#4fd8f0` | `#4fd8f0` |
| `table/orchid` | `#e58bff` | `#e58bff` |
| `border/control` | `#9d978f` | `#77716a` |
| `on-color` | `#141414` | `#141414` |
| `noti` | `#e2574c` | `#ff6a5e` |
| `table/lemon-edge` | `#a68b00` | `#a68b00` |
| `table/aqua-edge` | `#138ea8` | `#138ea8` |

- 테이블 정체성 색(`table/*`)은 테이블 심볼과, 그 테이블을 정하는 버튼에만 쓴다. 테이블과 상관없는 버튼은 잉크색.
- 테이블 색 위 글자는 `on-color`(두 모드 모두 #141414), 잉크색 위 글자는 `on-ink`.
- 보조 배지는 잉크와 회색(stone)만 쓴다.
- 레몬(C)과 아쿠아(E)는 밝아서 대비가 낮다. 심볼에는 늘 글자를 같이 쓴다.

## 3. 간격·둥글기·움직임

| 변수 | 값 |
|---|---|
| `space/4` | 4 |
| `space/6` | 6 |
| `space/8` | 8 |
| `space/10` | 10 |
| `space/12` | 12 |
| `space/16` | 16 |
| `space/20` | 20 |
| `space/24` | 24 |
| `space/32` | 32 |
| `radius/12` | 12 |
| `radius/24` | 24 |
| `radius/28` | 28 |
| `radius/full` | 999 |
| `motion/duration/fast` | 140 |
| `motion/duration/base` | 250 |
| `motion/duration/slow` | 380 |
| `motion/duration/spring` | 450 |
| `motion/easing/standard` | cubic-bezier(.2,.9,.3,1) |
| `motion/easing/spring` | cubic-bezier(.3,1.6,.5,1) |
| `motion/easing/sheet` | cubic-bezier(.25,1.25,.4,1) |

- 간격과 둥글기 단위는 px, 움직임 시간 단위는 ms다.
- 움직임 줄이기 설정이면 모든 움직임을 끈다.

## 4. 글자

- 한글: Noto Sans KR (400·500·700). 숫자·시간: Geist Mono.
- 큰 제목 28/40 Bold, 화면 제목 22/30 Bold, 카드 제목 17/24 Bold, 본문 15/22, 보조 12/16.
- 표기: 문장 속 시간은 15:00, 칩과 표 축만 15시. 날짜는 늘 요일과 함께(11/28 (금), 11월 28일 (금)).

## 5. 컴포넌트

| 컴포넌트 | 변형 | 규칙 |
|---|---|---|
| Button | dark · secondary · table-a~f · disabled | 높이 52, 둥글기 full. 비활성은 흐리게 하지 않고 외곽선으로 구분 |
| Choice Chip | on · off | 높이 44. 선택은 잉크 채움 |
| Table Symbol | A~F | 4가지 도형 × 색. 글자를 늘 같이 씀 |
| Status | 비어 있음 · 잠시 비움 · 사용 중 · 확인 불가 | 색 + 모양(빈 원·반 원·꽉 찬 원·점선 원) + 글자 |
| Badge | ink · stone | 추천, 지금 정한 테이블, 바뀜, 취소됨 |
| Sheet | 공유 · 바뀐 내용 알리기 · 직접 복사 · 테이블 상세 | 열리면 포커스가 안으로, 닫으면 원래 버튼으로 |
| Tab Bar | 팀 모임 · 지금 지도 · 내 정보 | 1뎁스 화면에만 |

## 6. 누구나 쓸 수 있게

- 누를 수 있는 요소는 44px 이상. 글자 대비 4.5:1 이상, 컨트롤 테두리 3:1 이상.
- 상태는 색에만 기대지 않는다. 지도 상태 점과 좌석 그림은 모양으로도 구분한다. 기록 표의 0~2번 칸은 점선 테두리.
- 지도는 목록 보기로 바꿀 수 있다(큰 글자, 화면 읽기).
- 기록 표는 요약 문장을 먼저 읽고, 칸마다 "목요일 15:00, 6번 중 5번 비어 있었음"처럼 읽는다.
- 시트 바깥 배경은 화면 읽기에서 숨긴다. Tab은 시트 안에서만 돈다. Esc로 닫는다.
- 다크 모드는 같은 변수의 Dark 값으로 바뀐다.
