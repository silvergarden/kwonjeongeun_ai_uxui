# TANGERINE Cafe Menu 프로토타입 디자인 시스템

- 대상: 가상 동네 카페 TANGERINE의 태블릿 주문 메뉴판 v2.0 (웹 프로토타입 `index.html`, Figma 디자인 파일의 v2.0 Design System 섹션)
- 기준일: 2026. 12. 7.
- 기준: Figma 디자인 파일의 Tokens 보드(2026. 12. 7. v2.1 확정본)와 `index.html`의 `:root` 토큰. 두 곳은 같은 이름과 값을 쓴다. 기획 내용은 `PRD.md`를 따른다.
- 성격: 카페가 직접 만든 포스터 메뉴. 굵은 Anton 영문, 3px 잉크 테두리, 노랑과 빨강, 흐림 없는 오프셋 그림자.
- 화면: 834×1194 태블릿 세로 화면 하나. 라이트 모드만 있다(다크 모드는 비목표).

---

## 1. 정체성과 주요 Task

가상 동네 카페 TANGERINE의 테이블에서 쓸 태블릿 메뉴판이다. 손님이 메뉴를 고르고 옵션을 정해 직원을 부르지 않고 주문한다.

| Task | 시작 → 끝 |
|---|---|
| T1 카테고리 바꿔 메뉴 찾기 | 첫 화면 → 원하는 카테고리의 메뉴 목록 |
| T2 옵션 골라 담기 | 메뉴 누르기 → 메뉴 시트 → 「담기」 |
| T3 주문 확인하고 바꾸기 | 「주문 확인」 → MY ORDER 시트 |
| T4 주문 완료하고 처음으로 | 「주문하기」 → 주문 완료 → 「처음으로」 |

## 2. 디자인 방향

인상은 세 단어로 정했다: **포스터처럼, 귤빛, 장난스럽게.** 기본 커피는 진지하게, 시그니처 음료는 재밌게 내는 카페의 성격을 메뉴판이 직접 보여 주게 한다.

| 가져온 것 | 화면에서 | 버린 것 |
|---|---|---|
| 레트로 카페 포스터 | 굵은 Anton 제목, 3px 잉크 테두리로 칸을 나눈 구성 | 낡은 종이 질감, 일부러 번지게 한 인쇄 효과 |
| 스티커와 손글씨 간판 | OPEN! 스티커 글자, FRESH DAILY 원형 스티커, 살짝 기울인 사진 | 스티커를 여러 장 흩뿌리는 배치(정보가 묻힘) |
| 만화의 효과음 | 담는 순간 튀어 오르는 노란 느낌표(!), THANK YOU! | 화면 곳곳의 장식용 느낌표 |
| 귤 | 노랑·빨강 두 색과 카페 이름 | 귤 사진·일러스트 패턴 배경 |

뺀 'AI 기본 느낌': 흰 카드에 흐린 그림자, 둥근 모서리 카드 3열, 회색 보조 글자, 화면 전체 그라데이션. 초안 v1.0 「느린 오후」가 이 모습이었다.

### 태블릿 바깥 배경

태블릿 바깥(stage)에는 흰 바탕 위에 GOOD MOOD, BETTER COFFEE, TANGERINE!을 외곽선 글자로 크게, 12% 진하기로 흐리게 깐 **타이포 벽**을 둔다. 귤 점무늬, 차양 줄무늬, 스티커, 체크무늬, 카페 테이블 사진 등을 비교한 뒤 정했다. 메뉴판과 같은 글꼴이라 겹쳐도 시끄럽지 않고, 태블릿 안의 색을 가리지 않는다.

| 항목 | 값 |
|---|---|
| 글자 | GOOD MOOD / BETTER COFFEE(오른쪽 정렬) / TANGERINE! |
| 글꼴 | Anton, `min(30vh, 300px)`, 줄 간격 0.9 |
| 모양 | 채우지 않고 1.5px 잉크 외곽선, 불투명도 0.35 |
| 화면 낭독 | 숨김(`aria-hidden`), 누를 수 없음 |

## 3. 색

화면에는 역할 이름으로 연결하고, 기본 색(brand/red, brand/yellow)을 바로 연결하지 않는다. 색 코드를 직접 입력하지 않는다.

### 기본 색

| Figma 변수 | 코드 변수 | 값 | 쓰는 곳 |
|---|---|---|---|
| `base/ink` | `--ink` | `#19140f` | 글자, 3px 테두리, 활성 옵션 바탕, BEST 태그 바탕 |
| `brand/red` | `--red` | `#f04420` | 로고 마크, 카테고리 영역, 주요 버튼, NEW 태그 |
| `brand/yellow` | `--yellow` | `#ffd51e` | 헤더, 선택 상태, 완료 화면, 브랜드 느낌표 |
| `surface/cream` | `--cream` | `#ffffff` | 메뉴판 바탕, 시트 바탕 (2026. 12. 8. 베이지 `#f4ead4`에서 흰색으로 바꿈) |
| `surface/paper` | `--paper` | `#ffffff` | 메뉴 목록, 보조 버튼 바탕 (2026. 12. 8. `#fffaf0`에서 흰색으로 바꿈) |
| `surface/stage` | `--stage` | = cream `#ffffff` | 태블릿 바깥 배경, 타이포 벽을 얹음. 타이포 벽은 잉크 외곽선 글자를 12% 진하기로 깐다 |
| `base/white` | `--white` | `#ffffff` | 흰 글자, 닫기·+ 버튼 바탕 |
| (코드 전용) | `--case` | `#141414` | 태블릿 틀 |

### 역할 색

| 역할 | 연결한 색 | 규칙 |
|---|---|---|
| `surface/header` | yellow | 헤더, 주문 완료 바탕, FRESH DAILY 스티커 |
| `surface/brand` | red | T! 로고 마크, 카테고리 영역, 주문 번호 원 |
| `state/selected` | yellow | 선택된 카테고리, 활성 옵션 글자, 히어로 점, 주문 바 개수 |
| `action/primary` | red | 「담기」, 「주문하기」, 「처음으로」. 4px 잉크 오프셋 그림자 |
| `action/highlight` | yellow | 「주문 확인」, 「되돌리기」 |
| `accent/bang` | yellow | 브랜드 느낌표 !, BEST 태그 글자 |
| `accent/count` | red | 메뉴 줄의 개수 배지, NEW 태그, 「N개 담김」 |

- 선택은 노랑, 주요 행동은 빨강, 개수도 빨강이다.
- 빨강 글자는 큰 글자(18.7px 굵게 이상)에만 쓴다.
- 브랜드 느낌표 !는 메뉴를 담는 순간과 주문 완료의 THANK YOU!에만 쓴다.

### 대비 (WCAG 2.2, 2026. 12. 8. 다시 계산)

| 글자 / 바탕 | 대비 | 판정 |
|---|---|---|
| ink / cream·paper (흰색) | 18.3:1 | 통과 |
| ink / yellow | 12.9:1 | 통과 |
| ink / white | 18.3:1 | 통과 |
| yellow / ink (활성 옵션) | 12.9:1 | 통과 |
| white / red (「담기」·「주문하기」 18px, 개수 배지 12px) | 3.78:1 | 큰 글자 기준 3:1만 통과, 4.5:1에 못 미침 |
| red / cream·paper (흰색, 「N개 담김」 26px) | 3.78:1 | 큰 글자라 통과 |

빨강을 `#d9320f`로 바꾼 v2.2 보류안이 Tokens 모드에 따로 있다. 지금 버전(v2.1)은 `#f04420`을 그대로 쓴다.

## 4. 글자

| 글꼴 | 쓰는 곳 |
|---|---|
| Anton | 로고, 제목, 메뉴명, 가격, 숫자 |
| Archivo | 영문 라벨 (SIGNATURE, MY ORDER 등) |
| Gothic A1 | 한글 |

- 크기 단계: 11, 12, 13, 14, 15, 16, 17, 18, 20, 22, 26, 28, 30, 34, 38, 42, 46, 56, 60, 92, 150px. 이 밖의 크기를 새로 만들지 않는다.
- 가장 작은 글자는 11px다(유니버설 디자인 검토에서 9~10px를 올림).
- 글자는 텍스트 스타일로만 넣는다. 한글과 영문 글꼴이 섞인 줄만 예외다.

### 텍스트 스타일

| 스타일 | 글꼴·굵기·크기 | 쓰는 곳 |
|---|---|---|
| Display/Mark 42 | Anton 42 | T! 로고 마크 |
| Display/Logo 42 | Anton 42 | TANGERINE |
| Display/Thank 150 | Anton 150 | THANK YOU! |
| Display/Order No 92 | Anton 92 | 주문 번호 |
| Display/Bang 60 | Anton 60 | 담을 때 튀어 오르는 ! |
| Display/Title 56 | Anton 56 | 메뉴 시트 메뉴명, MY ORDER |
| Display/Total 46 | Anton 46 | MY ORDER 합계 금액 |
| Display/Item 30 | Anton 30 | 메뉴 목록 메뉴명 |
| Display/Bar Total 28 | Anton 28 | 주문 바 합계 |
| Display/Cart Item 26 | Anton 26 | MY ORDER 줄 메뉴명 |
| Display/Stepper 26 · 20 | Anton 26 · 20 | 수량 (메뉴 시트 · MY ORDER) |
| Display/Badge 22 | Anton 22 | 주문 바 개수 |
| Display/Open 22 | Anton 22 | OPEN! 스티커 글자 |
| Display/Sticker 16 | Anton 16 | FRESH DAILY |
| KO Display/Hero 46 | Gothic A1 ExtraBold 46 | 히어로 문구 |
| KO Display/Nav 38 | Gothic A1 ExtraBold 38 | 오늘의 기분을 골라요 |
| KO/Cart Count 26 | Gothic A1 ExtraBold 26 | 「N개 담김」 |
| KO/Button 18 · 15 · 13 | Gothic A1 ExtraBold | 주요 버튼 · 옵션·보조 버튼 · 「옵션 바꾸기」 |
| KO/Body 16 | Gothic A1 SemiBold 16 | 완료 안내, 옵션 이름 |
| KO/Story 14 | Gothic A1 Regular 14 | 메뉴 시트 맛 이야기 (줄 간격 1.7) |
| KO/Bar 14 · Empty 14 | Gothic A1 SemiBold 14 | 주문 바 문구, 빈 상태 문구 |
| KO/Order No Label 14 | Gothic A1 Bold 14 | 주문 번호 라벨 |
| KO/Item 13 · Summary 13 | Gothic A1 SemiBold · Bold 13 | 카테고리 안내 · 완료 요약 |
| KO/Option 12 | Gothic A1 SemiBold 12 | MY ORDER 옵션 요약 |
| Text/Price 14 | Archivo Bold 14 | 메뉴 목록 가격 |
| Text/Cart Total 16 | Archivo ExtraBold 16 | MY ORDER 줄 금액 |

- 영문 라벨은 Archivo 11~13px, 굵게, 자간 0.1em으로 쓴다.
- 금액은 "6,500원"처럼 원 단위로 쓰고, 숫자는 고정 폭(`tabular-nums`)이다.

## 5. 간격·반경·그림자·움직임

### 간격과 반경

| 변수 | 값 | 변수 | 값 |
|---|---|---|---|
| `space-hair` | 2 | `radius-sm` | 8 |
| `space-1` | 4 | `radius-md` | 14 |
| `space-2` | 8 | `radius-lg` | 16 |
| `space-3` | 12 | `radius-case` | 30 |
| `space-4` | 16 | `radius-pill` | 999 |
| `space-5` | 20 | | |
| `space-6` | 24 | | |
| `space-7` | 32 | | |

- 단위는 px다. 테두리는 큰 칸 3px, 버튼·사진 2px, 카테고리 칩 1.5px.
- 버튼·칩·옵션·스티커는 모두 pill 모양이다. 사진은 `radius-sm`(목록)과 `radius-md`(시트·MY ORDER).

### 그림자와 그라데이션

| 이름 | 값 | 쓰는 곳 |
|---|---|---|
| Shadow/Offset 4 | 4px 4px 0 ink | 주요 버튼, 메뉴 시트 사진 |
| Shadow/Offset 6 | 6px 6px 0 ink | 주문 번호 원 |
| Shadow/Tablet | 0 18px 40px, 22% | 태블릿 틀 |
| Shadow/Hero Text | 0 2px 14px, 25% | 히어로 위 흰 글자 |
| Hero/Scrim | 왼쪽 ink 62% → 0 (68%) + 아래 22% | 히어로 사진 위 |

- 흐린 그림자는 Shadow/Tablet과 Shadow/Hero Text에만, 그라데이션은 Hero/Scrim에만 쓴다. 나머지는 흐림 없는 오프셋 그림자다.

### 움직임

| 움직임 | 시간·곡선 |
|---|---|
| 시트 올라옴 | 260ms, cubic-bezier(.2,.8,.2,1) |
| 바탕 어두워짐 | 180ms ease |
| 주문 완료 나타남 | 220ms ease |
| 히어로 넘김 | 800ms, cubic-bezier(.65,0,.35,1). 손으로 밀면 460ms |
| 히어로 자동 넘김 | 5초마다. 시트나 주문 완료가 열려 있으면 멈춤 |
| 담는 순간 느낌표 | 900ms, 찌그러졌다 튀어 오르고 사라짐 |
| 주문 바 개수 | 320ms 튀어 오름, cubic-bezier(.3,1.6,.5,1) |
| 주요 버튼 누름 | 100ms, 3px 눌리고 그림자 4 → 1 |
| 호버·선택 | 120~140ms ease |

- 움직임 줄이기 설정을 켠 기기에서는 시트, 완료 화면, 느낌표, 히어로 넘김 움직임을 끈다.

## 6. 컴포넌트

Figma의 v2.0 Components 섹션에 있는 컴포넌트다. 다음 버전은 이 컴포넌트를 이어서 쓰고, 바꿀 때는 새 배리언트로 더한다.

| 컴포넌트 | 변형 | 규칙 |
|---|---|---|
| Header | | T! 로고 마크(빨강), TANGERINE, COFFEE CLUB, GOOD MOOD, BETTER COFFEE., OPEN! 스티커 글자. 높이 100. T! 로고 마크부터 GOOD MOOD, BETTER COFFEE.까지가 버튼 하나로, 누르면 SIGNATURE 목록으로 돌아감 (2026. 12. 14.). OPEN!은 누르는 요소가 아님 |
| Hero | slide=01 · 02 | 높이 250. BEST 메뉴 사진, FRESH DAILY 스티커, 아래 오른쪽 점. 누르면 그 메뉴의 시트가 열림 |
| CategoryChip | active · default · focus | 높이 48 이상. 기본은 흰 1.5px 테두리, 선택은 노랑 채움에 잉크 글자. 메뉴 개수를 함께 보여 줌 |
| MenuItem | default · in-cart · added | 한 줄 전체가 버튼. 사진 80, 영문 이름, 한국어 이름, 설명, 가격, + 버튼(42). 담으면 + 버튼이 잉크로, 빨간 개수 배지 |
| Tag | BEST · NEW | BEST는 잉크 바탕에 노랑 글자, NEW는 빨강 바탕에 흰 글자. 11px |
| OrderBar | empty · has-items | 높이 76. 비었을 때는 paper 바탕에 "메뉴를 눌러 담아보세요", 담으면 잉크 바탕 |
| OrderButton | enabled · disabled | 「주문 확인」. 높이 52, 노랑. 비활성은 투명 바탕, 불투명도 35% |
| SheetTop | item · cart | 맨 위 줄에 카테고리 이름 또는 MY ORDER, 오른쪽에 닫기 ✕ |
| CloseButton | default · focus | 44×44, 흰 바탕, 2px 테두리 |
| OptionGroup | choices · fixed | 왼쪽 150px에 한국어 옵션 이름과 영문 라벨, 오른쪽에 선택지. 고정은 점선 테두리(ICED ONLY) |
| OptionChoice | active · default · focus | 높이 52. 기본은 paper, 고른 것은 잉크 바탕에 노랑 글자. 추가 금액을 작게 붙임 |
| Stepper | md · sm, minus=enabled · disabled | md는 높이 64(메뉴 시트, 1~20), sm은 높이 52(MY ORDER, 0~20). 끝 값에서 버튼 비활성 |
| PrimaryButton | default · disabled · pressed · focus | 높이 64, 빨강, 3px 테두리, Shadow/Offset 4. 「담기 · 금액」, 「바꾸기 · 금액」, 「주문하기 · 금액」, 「처음으로」 |
| SecondaryButton | | 높이 64, paper. 「메뉴 더 담기」 |
| CartLine | | 왼쪽부터 − 빼기(44), 사진 168, 이름과 옵션 요약, 「옵션 바꾸기 ›」(높이 44), 수량, 줄 금액 |
| CartSummary | | TOTAL, 「N개 담김」(빨강 26px, 사진 열 오른쪽 끝에 맞춤), 합계 금액 |
| CartUndo | | 합계 위에 떠 있는 잉크 막대. "「메뉴 이름」 메뉴를 뺐어요", 「되돌리기」(노랑), ✕. 5초 뒤 사라지고 시트 높이를 바꾸지 않음 |
| 아이콘 | plus · minus · close · arrow · chevron-right | 선 아이콘 한 벌. 14~20px |

### 상태 규칙

- 키보드 초점: 버튼·칩·옵션·닫기에 3px 잉크 외곽선, 간격 2px.
- 눌림: 주요 버튼은 3px 눌리고 그림자가 4에서 1로 줄어든다.
- 비활성: 주요 버튼 40%, 「주문 확인」 35%, 수량 버튼 25% 불투명도.
- 빈 상태: 주문 바 "메뉴를 눌러 담아보세요", MY ORDER "담은 메뉴가 없어요. 메뉴판에서 골라주세요.", 옵션 없는 메뉴 "추가 옵션 없이 바로 담을 수 있어요."

## 7. 유니버설 디자인 기준

`universal-design-check`의 기준 항목을 따르고, 이 화면의 값은 아래와 같다. 2026. 12. 7. 유니버설 디자인 검토와 접근성 점검(WCAG 2.2 AA, KWCAG 2.2)을 반영했다.

| 항목 | 이 화면의 값 |
|---|---|
| 글자 크기 | 11px 이상. 한국어 메뉴 이름을 영문 설명보다 크고 굵게(17px ExtraBold) |
| 누르는 크기 | 44px 이상(iPad 기준). 카테고리 버튼·옵션·수량(MY ORDER) 48~52px. 메뉴 줄의 + 버튼은 42px지만 줄 전체(104px)가 버튼 |
| 대비 | 일반 글자 4.5:1 이상 목표. 빨강 위 흰 글자 3.78:1은 못 미침(3장, 보류안 있음) |
| 색에만 기대지 않기 | 선택된 카테고리는 채움으로, 고른 옵션은 바탕 반전으로, 담은 메뉴는 개수 숫자로도 보여 줌 |
| 실수 되돌리기 | 줄을 빼면 5초 동안 「되돌리기」. 옵션은 담은 뒤에도 「옵션 바꾸기」로 고침 |
| 금액 미리 보기 | 옵션별 추가 금액을 선택지에, 합계를 버튼에 보여 줌 |
| 움직임 | 움직임 줄이기 설정을 따름. 히어로는 시트가 열려 있으면 멈춤 |
| 키보드 | 모든 버튼에 초점 외곽선 |

**아직 못 지킨 것** (`PRD.md` 13장)
- 빨강 위 흰 글자 대비 3.78:1.
- 히어로 자동 넘김을 멈출 수 없고, 히어로 사진은 키보드로 열 수 없다(같은 메뉴는 목록에서 열 수 있음).
- 시트가 열려도 초점이 시트로 옮겨지지 않고, Esc로 닫히지 않는다.
- 「되돌리기」 막대 시간을 늘릴 수 없다.
- 834×1194 고정 화면이라 글자 200% 확대와 시스템 글자 크기를 따르지 않는다.

## 8. 고치는 순서

1. 문서: 이 문서와 `PRD.md` 10장, Figma Tokens 보드의 기준을 먼저 고친다.
2. 코드: `index.html`의 `:root` 토큰(`--fs-*`, `--space-*`, `--radius-*`, 역할 이름)을 고친다.
3. Figma: Tokens 변수, 텍스트 스타일, 컴포넌트를 같은 이름과 값으로 맞춘다.
4. 기록: Figma의 변경점과 검토 기록에 한 줄 남긴다.

하지 말 것: 색 코드 직접 입력, 단계 밖 글자 크기 새로 만들기, 같은 역할에 다른 스타일 두기.
