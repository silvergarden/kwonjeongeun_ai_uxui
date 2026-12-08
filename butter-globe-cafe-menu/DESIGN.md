# Butter Globe Cafe Menu · DESIGN.md

- 버전: v2.0 · 2026. 12. 8.
- 기준: 최신 [프로토타입 아티팩트](https://claude.ai/artifact/G3QFJ8YJG39jUJANM138Qm)(파일 `index.html`)와 Figma `Examples` 페이지의 `v2.0 Design System` · `v2.0 Components` · `v2.0` 섹션
- 세 곳(이 문서, 코드 `:root`, Figma 변수·스타일·컴포넌트)은 같은 이름과 값을 쓴다. 다르면 이 문서를 고친 뒤 코드, Figma 순서로 맞춘다(아래 「운영」).

## 1. 서비스와 화면 틀

- 카페 테이블에 놓인 태블릿으로 메뉴를 보고 담아 주문하는 테이블 오더 화면이다. 결제는 화면에서 하지 않는다.
- 화면 크기: 가로 1194 × 834(Flow 2), 세로 834 × 1194(Flow 1). 홈 버튼 없는 iPad 기준 안전 영역 위 24, 아래 20.
- 분위기: 종이 톤 바탕, 검정 글자, 굵은 영문 로고(Bowlby One). 장식은 줄이고 사진과 글자로 말한다.
- 라이트 모드만 쓴다(매장 조명 아래 고정 설치). 다크 모드는 정하지 않았다.

## 2. 토큰

### 2.1 색 · 기본값(Primitives)

| 이름 | 값 | 쓰임 |
|---|---|---|
| ink/900 | #141414 | 글자, 검정 채움 |
| ink/700 | #3A3936 | 누름 상태 |
| ink/500 | #6E6A63 | 보조 글자, 선택 전 테두리 |
| ink/300 | #A8A299 | 비활성 글자 |
| paper/white | #FFFFFF | 카드·창 바탕 |
| paper/wall | #F4F1EA | 화면 바탕 |
| paper/sleeve | #E8E3D8 | 사진 자리, 진행 막대 바탕 |
| paper/greige | #CFC6B8 | 테두리, 비활성 버튼 바탕 |
| accent/cream | #F6EFD2 | 알약 버튼 눌렀을 때 |
| accent/baked | #8A5A2B | 강조 글자, 「✓ N개 담음」 칩, 초점 테두리 |
| accent/mustard | #D9B867 | 인기 배지 |

v1.0에서 쓰던 accent/blush, accent/butter, accent/leaf는 v2.0 화면에서 쓰지 않는다(기록용으로 남김).

### 2.2 색 · 역할(Semantic)

한 색이 두 역할을 맡지 않게, 화면에는 역할 이름만 쓴다.

| 이름 | 연결 | 쓰임 |
|---|---|---|
| color/bg/canvas | paper/wall | 화면, 상단 바, 주문 막대 바탕 |
| color/bg/surface | paper/white | 카드, 상세 창, 서랍, 알약 버튼 |
| color/bg/inverse | ink/900 | 주요 버튼, 선택된 탭·칩·온도 |
| color/bg/pressed | ink/700 | 주요 버튼 누름 |
| color/bg/placeholder | paper/sleeve | 사진이 없을 때, 진행 막대 트랙 |
| color/bg/subtle | paper/sleeve | 탭·「되돌리기」 hover |
| color/bg/cream | accent/cream | 알약 버튼 hover·누름 |
| color/bg/disabled | paper/greige | 비활성 주요 버튼, 빈 수량 칩 |
| color/bg/accent | accent/baked | 「✓ N개 담음」 칩 바탕 |
| color/bg/overlay | ink/900 58% | 상세 창·서랍 뒤 어두운 막 |
| color/text/primary | ink/900 | 본문, 제목 |
| color/text/secondary | ink/500 | 설명, 영문, 합계 이름 |
| color/text/inverse | paper/white | 검정 바탕 위 글자 |
| color/text/disabled | ink/300 | 비활성 수량 버튼 글자 |
| color/text/accent | accent/baked | 오버라인, 담음 칩 |
| color/border/default | paper/greige | 카드·구분선 |
| color/border/strong | ink/900 | 상단 바 아래 선, 알약 버튼 테두리 |
| color/border/control | ink/500 | 선택 전 온도 버튼·종류 칩 테두리, 카드 hover |
| color/border/focus | accent/baked | 키보드 초점 테두리(3px) |
| color/logo/ink | ink/900 | 로고 채움·선 |
| color/logo/paper | paper/white | 로고 지구본 바탕 |
| color/badge/v2/popular | accent/mustard | 인기 배지(글자 ink/900) |
| color/badge/v2/recommend | ink/900 | 추천 배지(글자 흰색) |
| color/badge/v2/soldout | color/bg/surface | 품절 배지 바탕(글자 color/text/primary) |
| color/badge/v2/soldout-border | color/border/strong | 품절 배지 테두리 1.5(카드) · 2(상세). 채움이 아닌 테두리로 모양을 달리함 |

코드 변수 이름은 `--color-` 뒤에 Figma 이름의 `/`를 `-`로 바꿔 쓴다(`color/bg/cream` → `--color-bg-cream`). 배지는 버전 표시 `v2`를 빼고 쓴다(`--color-badge-soldout`). v1.0 변수(color/badge/soldout → ink/500 등)는 v1.0 화면 기록용으로 Figma에만 남긴다.

### 2.3 서체

| 서체 | 쓰임 |
|---|---|
| Noto Sans KR 400·500·700 | 한글 전부(제목, 본문, 버튼) |
| Bowlby One | 로고, 카테고리 영문 보조 제목 |
| Courier Prime | 영문 메뉴 이름, 오버라인, 주문 번호(내역) |

### 2.4 글자 스타일(Figma 이름 = 크기 / 굵기 / 줄 높이)

| 스타일 | 값 | 쓰임 |
|---|---|---|
| Heading/XL | 30 / 700 / 1.3 | 상세 메뉴 이름, 주문 완료 제목 |
| 카테고리 제목(Section Header v2) | 32 / 700 / 35px | 「커피」 등 한국어 제목. 옆에 Bowlby One 16 영문 |
| Heading/M | 22 / 700 / 1.3 | 서랍 제목 |
| 테이블 번호 | 24 / 700 / 1.3, 자간 -0.2 | 상단 「테이블 7」 |
| Price/Detail | 24 / 700 | 상세 가격, 합계 |
| Price/KRW | 20 / 700 | 카드 가격 |
| Label/L | 18 / 700 | 아래 주문 막대 |
| Title/Menu | 18 / 500 | 카드 메뉴 이름, 장바구니 줄 이름 |
| Body/L | 17 / 400 / 1.7 | 상세 설명, 주문 완료 안내 |
| Label/M | 16 / 700 | 알약 버튼, 칩, 온도 버튼, 「온도 선택」 |
| Body/M | 16 / 400 | 합계 이름, 빈 상태, 알림, 내역 줄 |
| Body/S | 14 / 400 / 1.55 | 카드 설명, 카테고리 부제 |
| Label/Badge L | 16 / 500 | 상세 창 배지 |
| Label/S | 13 / 500 | 카드 배지 |
| Body/Note | 13 / 400 | 알레르기 예시 안내 |
| Mono/Caption | 13 Courier Prime | 카드 영문 이름 |
| Mono/Overline M | 13 Courier Prime, 자간 0.8 | 「BUTTER GLOBE MENU」 |
| Mono/Overline | 11 Courier Prime, 자간 0.8 | 「STORE INFO」 |
| Body/XS | 12 / 400 / 1.55 | 영업시간 안내 |
| Mono/Body | 15 Courier Prime / 1.45 | 상세 영문 이름, 시작 화면 소개 문장 |
| Mono/Label | 14 Courier Prime, 자간 0.8 | 주문 내역 주문 번호 |
| Label/Toast | 14 / 500 | 「✓ N개 담음」 칩(알림 자체는 Body/M 16) |
| Label/Button S | 14 / 700 | v1.0 작은 버튼(v2.0 화면에서는 16으로 올려 씀) |
| Heading/L | 28 / 700 | v1.0 제목(v2.0 화면에서는 Heading/XL 30) |

Display/XL·L·M·S와 Price/L·M(Bowlby One)은 v1.0 화면 기록용이다. v2.0에서는 시작 화면 로고만 Bowlby One을 쓴다.

조작에 필요한 글자(버튼, 합계, 알림, 빈 상태)는 16px 아래로 쓰지 않는다(U4).

### 2.5 간격 · 모서리 · 크기

| 이름 | 값 |
|---|---|
| spacing/2xs · xs · sm · md · lg · xl · 2xl · 3xl | 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 |
| radius/sm · md · lg · full | 8 · 16 · 24 · 999 |
| radius/dialog | 20 (상세 창, 주문 완료 창) |
| radius/notice | 12 (되돌리기 상자) |
| safe-area/top · bottom | 24 · 20 (코드 `--safe-area-top`, `--safe-area-bottom`) |
| size/touch-min | 48 (누를 수 있는 것의 최소 높이·폭) |
| size/button-m | 48 (알약 버튼, 칩, 수량 버튼) |
| size/button-v2 | 56 (담기·주문하기·확인, 온도 버튼) |
| size/button-l | 64 (아래 주문 막대 버튼) |

### 2.6 움직임

| 장면 | 값 |
|---|---|
| 시작 화면 진행 막대 | 0 → 320px, 0.6초 linear, 뒤이어 0.35초 사라짐 |
| 장바구니·주문 내역 서랍 열기 | 오른쪽에서 들어옴 0.3초 ease-out, 뒤 막만 0 → 58% |
| 서랍 닫기 | 오른쪽으로 나감 0.3초 ease-in-out. 서랍은 흐려지지 않음 |
| 상세 창·주문 완료 창 | 막 0.16초 fade, 창 12px 위로 0.2초 |
| 알림(토스트) | 0.2초 fade, 1.8초 보임 |
| 동작 줄이기 설정 | 위 움직임을 모두 끔 |

Figma 프로토타입은 서랍 슬라이드를 「들어오기 전 / 나간 뒤」 보조 화면과 Smart Animate로 만든다(Figma API로 오버레이 위치를 정할 수 없어서).

### 2.7 로고 (v5, 2026. 12. 8.)

- 심볼: B 모양 안에 지구본(경도선 3개·적도선 1개). B 높이 250 기준 276 × 250, 지구본 중심 (124, 125), 반지름 88. v4에서 지구본만 오른쪽으로 2px 옮긴 모양.
- 색: 채움·선은 color/logo/ink, 지구본 바탕은 color/logo/paper. 검정 바탕에서는 Inverse 컴포넌트를 쓴다.
- 원본 파일: `logo/` 폴더의 SVG·PNG.

| Figma 컴포넌트 | 쓰는 곳 |
|---|---|
| Logo/Lockup/Horizontal | 상단 바 왼쪽(높이 44) |
| Logo/Lockup/Circle | 시작 화면(가로·세로 모두 380). 원 안에 Stacked/Ink를 품는다 |
| Logo/Lockup/Stacked/Ink | Circle 로크업 안 |
| Logo/Symbol/Ink · Inverse | 위 로크업 안의 심볼. 로크업을 거치지 않고 따로 놓지 않는다 |
| Logo/Wordmark/Solid · Inverse · Outline, Lockup/Stacked/Inverse, Lockup/Oval | 로고 시트용. v2.0 화면에서는 쓰지 않는다 |

쓰지 말 것: 심볼과 워드마크의 비율·간격을 바꾸지 않는다. 사진 위에 바로 얹지 않는다. 코드에서는 SVG 색을 `var(--color-logo-ink)`, `var(--color-logo-paper)`로 쓰고 색 코드를 직접 넣지 않는다.

## 3. 컴포넌트

Figma `v2.0 Components`에 있는 것과 v1.0에서 이어 쓰는 것. 이름은 Figma 이름 그대로.

| 컴포넌트 | 상태·속성 | 규칙 |
|---|---|---|
| Top Bar v2 | Table, Cart Button | 로고 · (빈 칸) · 「테이블 7」 · 「주문 내역」 · 「장바구니 N」. 아래 선 border/strong 2 |
| Pill Button | Label | 높이 48, 좌우 24, 흰 바탕 + border/strong 1.5, Label/M. 「주문 내역」, 카드 「담기」 |
| Cart Button | State=Empty/Filled, Count | Pill Button과 같고 좌 24 · 우 16. 개수 칩 28, 0개면 greige |
| Close Button | — | 「닫기」, Pill Button과 같은 모양 |
| Category Tab | 선택/기본 | 높이 56, 16/700. 선택 = 검정 채움. 탭 6개(커피, 논커피라떼, 에이드, 티, 스무디, 디저트) |
| Section Header v2 | Title, English, Subtitle | 한국어 제목 먼저, 영문은 작게 곁들임(U5) |
| Group Chip | Selected=On/Off, Label | 디저트 종류 필터(휘낭시에 12 · 케이크·타르트 5 · 러스크 2 · 아이스크림 1). 높이 48, 좌우 24, 선택 = 검정 채움, 기본 = ink/500 1px 테두리 |
| Menu Card v2 | Name, English, Description, Price KRW, Badge 1·2, Quick add, In cart, In cart count | 사진 4:3, 가격 줄 높이 48 + 오른쪽 「담기」(품절이면 숨김). 담긴 메뉴는 사진 오른쪽 아래 「✓ N개 담음」. 정렬은 인기 → 추천 → 나머지, 그 안은 가나다 |
| Badge / Badge v2 | Type=Recommend·Popular·Soldout, Size=M·L | 카드 13/500(M), 상세 16/500(L). 이름은 Figma 배리언트·변수·코드 클래스 모두 recommend · popular · soldout으로 같게 쓴다(`.badge.recommend` 등). 한 카드 안 표시 순서는 추천 → 인기 → 품절 |
| Detail Modal v2 | Orientation=Landscape(900)/Portrait(770, 사진 400) | 메뉴 이름 Heading/XL, 가격·수량 한 줄, 「온도 선택」, 담기, 알레르기 정보 |
| Option Toggle(온도) | Selected=None/HOT/ICE | 「따뜻하게」「차갑게」 한국어만. 처음엔 None. 선택 = 검정 채움 + ✓, 기본 = ink/500 테두리. 높이 56, 간격 8 |
| Temp fixed | — | 차갑게만 되는 메뉴: 「온도 / 차갑게만 가능」 |
| Stepper | State=Default/Min, Qty | 48 원형 버튼 두 개, 1~20 |
| Button(v1) | Primary·Secondary × Default·Pressed·Disabled | 높이 56(size/button-v2). 비활성 = greige 바탕 + ink/900 글자(품절 안내도 읽히게, A5) |
| Order Bar | Summary | 담은 것이 있을 때만 화면 아래. 「N개 담음 · 금액」 + 「장바구니 보고 주문하기」, 높이 64 |
| Cart Drawer | State=Empty/Filled, Undo | 폭 440. 줄 이름 18, 옵션·단가 15. 합계 위 Undo Bar |
| Cart Line | Name, Sub, Total | 「차갑게 · 3,800원」, 오른쪽 「삭제」(48 × 48 이상) |
| Undo Bar | Message | 「○○ N개를 삭제했습니다」 / 「장바구니를 비웠습니다」 + 「되돌리기」. paper/wall 바탕, 1px border/default, 모서리 12 |
| History Drawer | State=Empty/Filled | 「주문 내역 테이블 7」, 주문 시각별 묶음과 소계, 「지금까지 총 N개」, 「주문을 바꾸려면 직원에게 말씀해 주세요.」 |
| Order Complete | Order No | 「테이블 7 · 주문 번호 A-101」, 「주문이 접수되었습니다」(30), 「자리로 가져다드리겠습니다.」, 목록, 합계, 확인. 확인으로만 닫힘 |
| Toast | Message | 검정 바탕, 16/500, 주문 막대 위 32 |
| Store Note / Store Strip | — | 영업 시간. 가로는 왼쪽 아래, 세로는 화면 맨 아래 띠 |

## 4. 문구

- 버튼 이름은 동사로, 한 화면 안에서 같은 말을 쓴다: 담기, 주문하기, 확인, 닫기, 삭제, 전체 비우기, 되돌리기, 주문 내역, 장바구니.
- 온도는 「따뜻하게 / 차갑게」, 장바구니·완료·내역에서도 「(차갑게)」로 쓴다. HOT/ICE는 화면에 쓰지 않는다.
- 메뉴 이름만 보고도 무엇인지 알게 쓴다: 상하목장 소프트아이스크림, 딸기 요거트 스무디, 블루베리 요거트 스무디, 망고 요거트 스무디.
- 말투는 「~습니다 / ~해 주세요」 한 가지.

## 5. 유니버설 디자인 기준

항목과 값은 `universal-design-check`와 접근성 점검(WCAG 2.2, KWCAG 2.2) 결과를 따른다. 이 프로젝트에서 반영한 것:

| 번호 | 기준 | 화면에 반영한 것 |
|---|---|---|
| U1 | 주문 뒤 무엇이 일어나는지 알린다 | 주문 완료에 테이블·주문 번호, 「자리로 가져다드리겠습니다.」, 확인으로만 닫힘 |
| U2 | 잘못 고르기 쉬운 기본값을 두지 않는다 | 온도는 아무것도 고르지 않은 채 시작, 고르기 전 담기 잠김 |
| U3 | 주문을 끝내는 길이 늘 보인다 | 담은 것이 있으면 아래 주문 막대 |
| U4 | 조작 글자 16px 이상 | 2.4 참고 |
| U5 | 한국어 먼저 | 카테고리 제목 한국어 + 작은 영문, 온도 한국어 |
| U7 | 알레르기 정보 | 메뉴별 표시 + 「예시 정보입니다」 안내(매장 성분표로 바꿔야 함) |
| U13 | 세로 상세에서 가격과 수량이 한 줄 | 세로 상세 사진 폭 400 |
| A1 | 품절도 글자 대비 유지 | 품절 카드는 흐리게 하지 않고 사진 위 종이색 막 60%, 품절 배지는 테두리형 |
| A5 | 비활성 버튼 글자도 읽힘 | 비활성 담기 글자 ink/900 |
| P3 | 시작 화면은 짧게 | 0.6초 |
| — | 누를 수 있는 것 48 × 48 이상 | 알약 버튼, 칩, 삭제, 수량, 되돌리기 |

정하지 않은 것: U8, U11, U12와 접근성·플랫폼 몇 건(미정).

## 6. 사용성 평가 반영(2026. 12. 8.)

고침: H2(테이블 번호·주문 내역), H4(디저트 종류 칩, 탭 6개), H6(메뉴 이름), H8(삭제 되돌리기), H10(카드에서 바로 담기, 담음 표시). 그대로: H1, H3, H5, H7, H9.

## 7. 운영

1. 이 문서의 토큰·컴포넌트 표를 먼저 고친다.
2. 코드 `index.html`의 `:root`와 부품 CSS를 같은 이름·값으로 고친다.
3. Figma 변수·글자 스타일·컴포넌트를 고친다. 이전 버전(v1.0) 값은 바꾸지 않고 새 변수(`…/v2/…`)·새 컴포넌트로 더한다. 바꾼 내용은 Figma `v2.0` 섹션의 「0. 변경점」 블록에도 적는다.
4. Figma 프로토타입(Flow 1 세로, Flow 2 가로)의 연결을 다시 확인한다.

코드 작성 규칙
- 부품 CSS에는 역할 변수(`--color-…`, `--radius-…`, `--size-…`)만 쓴다. 기본값(`--ink-900` 등)과 색 코드는 `:root`에만 둔다. 예외는 태블릿 밖 무대(벽, 기기 테두리)뿐이다.
- 바뀐 값은 기본 규칙에 바로 고친다. 검토 단계별로 `body`에 클래스를 달아 덮어쓰는 층을 만들지 않는다.

## 8. 변경 이력

| 날짜 | 버전 | 내용 |
|---|---|---|
| 2026. 12. 7. | v2.0 | 아트팩트 프로토타입 기준으로 v2.0 묶음 시작. 장바구니·주문 흐름 부품 11종, 가로·세로 전 화면, Standby, 프로토타입 2흐름 |
| 2026. 12. 7. | v2.0 | 배지 색(인기 머스터드, 추천 검정), 표시 순서 추천 → 인기, 닫기 알약 모양, 주요 버튼 56, 장바구니 슬라이드 |
| 2026. 12. 8. | v2.0 | 메뉴 사진 43장 통일, 유니버설 디자인 수정(U1–U5, U7, U13), 접근성 A1·A5·P3 |
| 2026. 12. 8. | v2.0 | 사용성 평가 H2·H4·H6·H8·H10 반영, 이 문서 작성 |
| 2026. 12. 8. | v2.0 | 배지 이름 통일(popular · recommend · soldout, Figma Type=Popular/Recommend/Soldout), 주문 완료 안내를 습니다체 「자리로 가져다드리겠습니다.」로 통일 |
| 2026. 12. 8. | v2.0 | 디자인 시스템 검토 2차 8건 반영: 역할 변수 추가(bg/subtle·cream·disabled·accent, text/disabled, border/control·focus, logo/ink·paper, badge/v2/soldout·soldout-border), radius/dialog·notice, 로고 v5 항목, 글자 스타일 보강, 코드 덮어쓰기 층 정리 |
