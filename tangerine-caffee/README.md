# TANGERINE Caffee v2.0 프로토타입

![TANGERINE Caffee v2.0 시연](%28Opus%29%20TANGERINE-Caffee-v2.0.gif)

Claude와 대화하며 만든 동네 카페의 태블릿 주문 메뉴판입니다. 코드는 직접 쓰지 않았습니다.

TANGERINE COFFEE CLUB은 직접 만든 재료로 기본 커피는 진지하게, 시그니처 음료는 재밌게 내는 동네 카페입니다. 귤은 카페 이름과 색, 그리고 오렌지 계열 커피 맛을 위해 가져왔습니다. 손님은 동네 단골과 근처 산업단지 직장인이고, 자리에 앉아 테이블의 태블릿으로 메뉴를 고르고 옵션을 정해 직원을 부르지 않고 주문합니다.

- 바로 보기: https://silvergarden.github.io/kwonjeongeun_ai_uxui/tangerine-caffee/
- Claude 아티팩트: https://claude.ai/artifact/3uw78gQG5Jkm49xVmq4BeS
- Figma 디자인: https://www.figma.com/design/41jTOAf9MAyr2oih5OJjsu
- 작업 기간: 2026. 12. 4.~2026. 12. 7.
- 작업 시간: 약 7시간
- 대상: 동네 단골, 산업단지 직장인, 처음 온 손님 (포장 주문은 다루지 않음)
- 내가 한 일: 기획 · PRD · 디자인 시스템 · 유니버설 디자인 · 접근성 점검 · 사용성 평가

## 무엇을 하는 화면인가

1. 카테고리(SIGNATURE, COFFEE, NON-COFFEE, BAKE)를 바꿔 메뉴를 찾습니다.
2. 메뉴를 눌러 온도·사이즈·우유·샷 옵션을 고르고, 추가 금액을 확인하며 담습니다.
3. 「주문 확인」에서 수량과 옵션을 바꾸거나 메뉴를 빼고, 실수로 뺐으면 「되돌리기」로 살립니다.
4. 「주문하기」를 누르면 주문 번호가 나오고, 「처음으로」로 다음 손님을 맞습니다.

## 초안에서 v2.0으로

처음 만든 v1.0 「느린 오후」 메뉴판(https://claude.ai/artifact/Gk8aB8qSARQaLqNpoAPn1m)은 메뉴 세 개를 보여 주기만 하는 차분한 화면이었습니다. v2.0에서는 카페의 성격을 새로 정하고, 메뉴를 보는 데서 끝나지 않고 옵션을 골라 주문까지 하는 메뉴판으로 바꿨습니다. 자세한 비교는 `PRD.md` 9장에 있습니다.

작업하며 얻은 교훈: Claude Design은 메뉴판은 잘 만들지만 개성을 만들어 주지는 못합니다.

## 파일

| 파일 | 내용 |
|---|---|
| `index.html` | 메뉴판 전체. 브라우저로 열면 됩니다(글꼴은 인터넷 연결 필요). |
| `images/` | 메뉴 사진 13장과 히어로 사진 2장 |
| `PRD.md` | 기획 문서. Figma 스펙(https://www.figma.com/spec/EjE30BAujJU2KUk8ZSM0q7)과 같은 내용입니다. |
| `(Opus) TANGERINE-Caffee-v2.0.mp4`, `(Opus) TANGERINE-Caffee-v2.0.gif` | 시연 영상(34초, 소리 없음)과 미리 보기 GIF |

## 알아 둘 점

- 메뉴 사진은 모두 AI로 만든 이미지입니다.
- 834×1194 태블릿 세로 화면에 맞춘 메뉴판이라, 휴대폰에서는 줄어든 크기로 보입니다.
- 빨강 위 흰 글자 대비가 WCAG 기준(4.5:1)에 못 미치는 등, 남은 접근성 문제는 `PRD.md` 13장에 적어 두었습니다.
- 디자인 시스템(색·글꼴·간격 토큰)은 Figma 디자인 파일의 Design System 섹션과 `PRD.md` 10장에 있습니다.

## 사용한 것

- [Anton](https://fonts.google.com/specimen/Anton), [Archivo](https://fonts.google.com/specimen/Archivo), [Gothic A1](https://fonts.google.com/specimen/Gothic+A1) (SIL Open Font License)
