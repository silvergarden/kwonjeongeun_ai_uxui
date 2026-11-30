# 이 저장소에서 일하는 Claude에게

권정은(kwonjeongeun)의 포트폴리오 저장소입니다. 사용자는 GitHub를 잘 모릅니다. "포트폴리오에 올려 줘", "새 작업 올려 줘"라고만 말해도 아래 순서대로 끝까지 해 주세요.

## 새 작업 올리기

1. 저장소를 처음부터 새로 받는다(`git clone`). 예전 사본은 쓰지 않는다. 이력을 정리한 적이 있어서 옛 사본에서 push하면 지운 사진이 되살아날 수 있다.
2. 새 브랜치를 만든다.
3. 작업 폴더를 만든다. 영문 소문자와 `-`만 쓴다. 결과물은 `index.html`, 설명은 `_template/README.md`를 복사해 채운다.
4. `_template/CHECKLIST.md`의 개인 정보 항목을 확인한다. 실제 집·얼굴·주소·전화번호 사진은 올리지 않는다.
5. 시연 영상과 GIF를 폴더에 넣는다(GIF는 5MB 이하). 파일 이름은 `(모델) 작업이름-v버전.mp4`, `(모델) 작업이름-v버전.gif`로 한다. 예: `(Fable) room-tour-v1.0.mp4`, `(Fable+Opus) Remile-v3.0.gif`. 괄호로 시작해야 폴더에서 영상과 GIF가 맨 위에 온다. 모델은 작업에 쓴 Claude 모델 이름이고, 둘 이상이면 `+`로 잇는다. 올리기 전에 마지막으로 만든 영상인지 확인한다.
   멘토링 작업(다른 팀의 원본을 개선한 작업)이면 README의 '내가 한 일' 다음에 `## 초안과 v버전` 칸을 넣는다. 초안 첫 화면 `before-home.png`와 개선한 첫 화면 `after-home.png`를 같은 크기로 찍어 나란히 놓고, 아래에 이름·메뉴 등 무엇이 바뀌었는지 비교표를 붙인다. 형식은 `matchumpyo/README.md`를 따른다. 학교 이름, 실제 지도처럼 공개하면 안 되는 부분은 흐리게 처리하고 그렇게 했다고 적는다.
6. `works.json`의 `works`에 한 덩어리를 추가한다. 형식은 파일 맨 위 `_사용법`에 있다.
7. `python3 scripts/build_home.py`를 돌려 README와 `index.html`의 작업 목록을 다시 만든다. `index.html`의 작업 목록은 손으로 고치지 않는다.
8. PR을 열고 자동 점검이 통과하면 squash로 합친다. 열린 이슈를 고친 PR이면 본문에 `Closes #번호`를 적어, 합칠 때 이슈가 저절로 닫히게 한다. 커밋과 PR 제목에 쓰는 작업 이름은 `works.json`의 `title`과 똑같이 쓴다. 합친 커밋의 이름은 폴더의 파일 목록에 그대로 보이고, 나중에 바꾸려면 이력을 고쳐 써야 한다.
9. 1~2분 뒤 `https://silvergarden.github.io/kwonjeongeun_ai_uxui/폴더이름/`이 열리는지 확인하고, 사용자에게 바로 보기 링크를 알려 준다.

## 지킬 것

- 커밋 작성자 이름은 `kwonjeongeun`, 이메일은 `46354124+silvergarden@users.noreply.github.com`.
- 이메일 주소를 README나 페이지에 글자로 적지 않는다. 사이트 첫 화면의 [이메일 복사] 버튼만 쓴다.
- `room-tour/photos/`는 올리지 않는다(`.gitignore`에 있음).
- 사용자는 README를 GitHub에서 직접 고치기도 한다. 그러면 Actions가 고친 글을 `works.json`과 첫 화면에 옮긴다. 문구를 바꿀 때는 먼저 `python3 scripts/build_home.py --from-readme`를 돌려 사용자 문구를 가져온 뒤 작업한다.

## 링크드인 글

- 작업 폴더의 `linkedin-post.md`는 사용자가 링크드인에 실제로 올린 글과 글자 하나까지 같게 둔다. 사용자가 올린 글을 붙여 주면 그대로 맞춘다.
- 해시태그는 5개 정도만 넣는다. 예: `#Claude #Fable #바이브코딩 #디자인 #멘토링`
