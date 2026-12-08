# Butter Globe Cafe Menu 프로토타입

![Butter Globe Cafe Menu 프로토타입 시연](%28Fable%2BOpus%29%20Butter-Globe-Cafe-Menu-v1.0.gif)

Claude와 대화하며 만든, 실제로 있는 카페 버터글로브를 위한 태블릿 주문 메뉴 제안입니다. 코드는 직접 쓰지 않았습니다.

[버터글로브(Butter Globe)](https://naver.me/FfeOUnKY)는 북서울꿈의숲 앞에 있는 카페로, 휘낭시에를 중심으로 디저트와 커피를 팝니다. 카페의 로고, 공간 사진, 메뉴와 가격, 가게 정보를 바탕으로 이 카페에 아직 없는 태블릿 메뉴판을 만들어 봤습니다. 개인 작업으로 만든 제안이라 매장에서 실제로 쓰는 메뉴판은 아닙니다.

메뉴 사진 43장은 모두 실제 메뉴 사진을 참고해 AI로 만든 목업 이미지입니다.

- [바로 보기](https://silvergarden.github.io/kwonjeongeun_ai_uxui/butter-globe-cafe-menu/)
- [Claude 아티팩트](https://claude.ai/artifact/G3QFJ8YJG39jUJANM138Qm)
- [Figma 디자인](https://www.figma.com/design/xqpjb730SIwTMKP9J9Bj0E?node-id=3-76)
- 디자인 시스템: [DESIGN.md](DESIGN.md)
- 카페 위치: [네이버 지도에서 버터글로브 보기](https://naver.me/FfeOUnKY)
- 작업 기간: 2026. 12. 7.~2026. 12. 8.
- 작업 시간: 약 9시간 이상
- 대상: 매장에 앉아 디저트와 음료를 주문하는 손님. 태블릿 주문이 처음인 손님, 작은 글자를 읽기 어려운 손님, 알레르기 성분을 확인해야 하는 손님도 함께 고려했습니다.
- 내가 한 일: 기획 · PRD · 디자인 시스템 · 유니버설 디자인 · 접근성 점검 · 플랫폼 가이드라인 점검 · 사용성 평가

## 무엇을 하는 화면인가

1. 카테고리 6개(커피, 논커피라떼, 에이드, 티, 스무디, 디저트)를 바꿔 메뉴의 이름, 설명, 가격, 품절 여부를 살펴봅니다.
2. 메뉴를 골라 수량과 온도("따뜻하게", "차갑게")를 정하고 장바구니에 담습니다. 온도를 고르지 않는 메뉴는 카드의 "담기"로 바로 담습니다.
3. 장바구니에서 수량을 바꾸거나 지우고 주문합니다. 실수로 지웠으면 "되돌리기"로 살리고, 주문한 것은 "주문 내역"에서 다시 봅니다.

태블릿을 가로(1194×834)로 두든 세로(834×1194)로 두든 같은 흐름으로 씁니다. 화면 위의 버튼으로 가로와 세로를 바꿔 볼 수 있습니다.

## 파일

| 파일 | 내용 |
|---|---|
| `index.html` | 메뉴판 전체. 브라우저로 열면 됩니다(글꼴은 인터넷 연결 필요). |
| `photos/` | 메뉴 사진 43장(AI로 만든 목업 이미지) |
| `DESIGN.md` | 색·글자·간격 토큰, 컴포넌트, 유니버설 디자인 기준, 고치는 순서 |
| `PRD.md` | 기획 문서. [Figma 스펙](https://www.figma.com/spec/qnKEwBBhyscfTrTx0fGWrv)과 같은 내용입니다. |
| `(Fable+Opus) Butter-Globe-Cafe-Menu-v1.0.mp4`, `(Fable+Opus) Butter-Globe-Cafe-Menu-v1.0.gif` | 시연 영상(36초, 소리 없음)과 미리 보기 GIF |

## 알아 둘 점

- 메뉴 사진은 실제 메뉴 사진을 참고해 AI로 만든 목업 이미지입니다. 실제 메뉴의 모습과 다를 수 있습니다.
- 메뉴 이름, 가격, 품절은 2026. 12. 7.에 공개된 메뉴판을 따랐고 그 뒤의 변경은 반영하지 않았습니다. 영어 메뉴 이름은 임의로 붙였습니다.
- 알레르기 성분은 메뉴 이름을 보고 추정한 예시입니다.
- 로고는 사진을 보고 다시 그렸고, 워드마크 글꼴은 비슷한 무료 글꼴(Bowlby One)로 대신했습니다.
- 주문과 결제는 목업입니다. 주문이 어디로도 보내지지 않고 결제도 하지 않습니다. 테이블 번호 "테이블 7"은 예시입니다.
- 태블릿 화면에 맞춘 메뉴판이라, 휴대폰에서는 줄어든 크기로 보입니다.
- 사용성 평가는 AI 평가자 한 명이 했고 실제 사용자 테스트를 대신하지 않습니다. 남은 문제는 `PRD.md` 11장과 12장에 적어 두었습니다.

## 사용한 것

- [Bowlby One](https://fonts.google.com/specimen/Bowlby+One), [Courier Prime](https://fonts.google.com/specimen/Courier+Prime), [Noto Sans KR](https://fonts.google.com/specimen/Noto+Sans+KR) (SIL Open Font License)
- Figma Make, Figma Design, Figma Weave, Google AI Studio, Gemini (화면 초안과 메뉴 사진 목업)
