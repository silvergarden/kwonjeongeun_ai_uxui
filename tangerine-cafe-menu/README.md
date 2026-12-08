# TANGERINE Cafe Menu 프로토타입

![TANGERINE Cafe Menu 프로토타입 시연](%28Opus%29%20TANGERINE-Cafe-Menu-v2.0.gif)

Claude와 대화하며 만든 가상 동네 카페의 태블릿 주문 메뉴판입니다. 코드는 직접 쓰지 않았습니다.

TANGERINE COFFEE CLUB은 직접 만든 재료로 기본 커피는 진지하게, 시그니처 음료는 재밌게 내는 가상의 동네 카페입니다. 귤은 카페 이름과 색, 그리고 오렌지 계열 커피 맛을 위해 가져왔습니다. 손님은 동네 단골과 근처 산업단지 직장인이고, 자리에 앉아 테이블의 태블릿으로 메뉴를 고르고 옵션을 정해 직원을 부르지 않고 주문합니다.

- [바로 보기](https://silvergarden.github.io/kwonjeongeun_ai_uxui/tangerine-cafe-menu/)
- [Claude 아티팩트](https://claude.ai/artifact/3uw78gQG5Jkm49xVmq4BeS)
- [Figma 디자인](https://www.figma.com/design/41jTOAf9MAyr2oih5OJjsu)
- 디자인 시스템: [DESIGN.md](DESIGN.md)
- 작업 기간: 2026. 12. 7.
- 작업 시간: 약 7시간
- 대상: 동네 단골, 산업단지 직장인, 처음 온 손님 (포장 주문은 다루지 않음)
- 내가 한 일: 기획 · PRD · 디자인 시스템 · 유니버설 디자인 · 접근성 점검 · 사용성 평가

## 초안과 v2.0

| 초안 v1.0 첫 화면 | v2.0 첫 화면 |
|---|---|
| ![초안 v1.0 첫 화면](before-home.png) | ![v2.0 첫 화면](after-home.png) |

초안은 처음 만든 [v1.0 「느린 오후」 메뉴판](https://claude.ai/artifact/Gk8aB8qSARQaLqNpoAPn1m#artboard-d2a505927832)을 그대로 열어 찍었습니다. 두 장 모두 834×1194 태블릿 세로 크기입니다.

| | 초안 v1.0 | v2.0 |
|---|---|---|
| 카페 | 느린 오후(SLOW AFTERNOON), 차분하고 미니멀한 감성 카페 | TANGERINE COFFEE CLUB, 귤빛 레트로 포스터 느낌의 동네 카페 |
| 하는 일 | 메뉴를 보고, 누르면 가격과 설명을 팝업으로 봄 | 자리에서 메뉴를 고르고 옵션을 정해 주문까지 함 |
| 메뉴 | 3개, 카테고리 없음 | 13개, 카테고리 4개, BEST·NEW 태그, BEST 메뉴 히어로 |
| 옵션 | 태그 글자로만 표시 | 온도·사이즈·우유·샷·데우기를 고르고 금액에 바로 반영 |
| 주문 | 없음 | 담기, 주문 확인(수량·옵션 바꾸기·빼기와 되돌리기), 주문 완료와 주문 번호 |
| 색·글꼴 | 흰색·회색 계열, Pretendard | 노랑·빨강·잉크·흰색, Anton·Archivo·Gothic A1 |

작업하며 얻은 교훈: Claude Design은 메뉴판은 잘 만들지만 개성을 만들어 주지는 못합니다.

## 무엇을 하는 화면인가

1. 카테고리(SIGNATURE, COFFEE, NON-COFFEE, BAKE)를 바꿔 메뉴를 찾습니다.
2. 메뉴를 눌러 온도·사이즈·우유·샷 옵션을 고르고, 추가 금액을 확인하며 담습니다.
3. 「주문 확인」에서 수량과 옵션을 바꾸거나 메뉴를 빼고, 실수로 뺐으면 「되돌리기」로 살립니다.
4. 「주문하기」를 누르면 주문 번호가 나오고, 「처음으로」로 다음 손님을 맞습니다.

## 파일

| 파일 | 내용 |
|---|---|
| `index.html` | 메뉴판 전체. 브라우저로 열면 됩니다(글꼴은 인터넷 연결 필요). |
| `images/` | 메뉴 사진 13장과 히어로 사진 2장 |
| `before-home.png`, `after-home.png` | 초안 v1.0과 v2.0의 첫 화면(834×1194) |
| `DESIGN.md` | 디자인 방향, 색·글자·간격·그림자·움직임 토큰, 컴포넌트, 유니버설 디자인 기준, 고치는 순서 |
| `PRD.md` | 기획 문서. [Figma 스펙](https://www.figma.com/spec/EjE30BAujJU2KUk8ZSM0q7)과 같은 내용입니다. |
| `(Opus) TANGERINE-Cafe-Menu-v2.0.mp4`, `(Opus) TANGERINE-Cafe-Menu-v2.0.gif` | 시연 영상(36초, 소리 없음)과 미리 보기 GIF |

## 알아 둘 점

- 메뉴 사진은 모두 AI로 만든 이미지입니다.
- 834×1194 태블릿 세로 화면에 맞춘 메뉴판이라, 휴대폰에서는 줄어든 크기로 보입니다.
- 빨강 위 흰 글자 대비가 WCAG 기준(4.5:1)에 못 미치는 등, 남은 접근성 문제는 `PRD.md` 13장에 적어 두었습니다.
- 디자인 시스템(색·글꼴·간격 토큰)은 [DESIGN.md](DESIGN.md)에 정리했고, Figma 디자인 파일의 Design System 섹션과 같은 값입니다.

## 사용한 것

- [Anton](https://fonts.google.com/specimen/Anton), [Archivo](https://fonts.google.com/specimen/Archivo), [Gothic A1](https://fonts.google.com/specimen/Gothic+A1) (SIL Open Font License)
