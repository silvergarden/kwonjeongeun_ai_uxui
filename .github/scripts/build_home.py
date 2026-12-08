"""works.json을 읽어 README.md와 index.html의 작업 목록 부분을 다시 쓴다.

- 작업 둘러보기: GIF 카드 (README는 날짜가 가장 최근인 3개, 사이트는 전부)
- 작업 목록: 모든 작업을 최신순 표로

각 파일의 <!-- works:latest:start --> ~ end, <!-- works:all:start --> ~ end 사이만 바꾸고 나머지는 건드리지 않는다.
실행: python3 .github/scripts/build_home.py               (works.json 기준으로 README와 index.html을 고침)
      python3 .github/scripts/build_home.py --from-readme (README에서 직접 고친 글을 works.json에 먼저 옮긴 뒤 위와 같이 고침)
      python3 .github/scripts/build_home.py --check       (고칠 것이 있으면 실패, 자동 점검용)

--from-readme가 옮기는 것: 작업 둘러보기 카드의 제목·날짜·설명·내가 한 일, 작업 목록 표의 제목·날짜·한 줄 설명·작업 시간.
"""
import html, json, os, re, sys
from urllib.parse import quote

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SITE = "https://silvergarden.github.io/kwonjeongeun_ai_uxui/"
REPO = "https://github.com/silvergarden/kwonjeongeun_ai_uxui"
LATEST = 3          # README의 작업 둘러보기 카드 수
PAGE_CARDS = None   # 사이트 첫 화면 카드 수 (None이면 모든 작업을 최근 순으로)
NEED = ["folder", "title", "date", "summary", "oneLine", "hours", "roles", "gif", "gifAlt", "docs"]


def load():
    with open(os.path.join(ROOT, ".github", "works.json"), encoding="utf-8") as f:
        works = json.load(f)["works"]
    errs = []
    for i, w in enumerate(works):
        miss = [k for k in NEED if k not in w]
        if miss:
            errs.append("%d번째 작업(%s)에 빠진 칸: %s" % (i + 1, w.get("title", "?"), ", ".join(miss)))
            continue
        if not re.fullmatch(r"\d{4}-\d\d-\d\d", w["date"]):
            errs.append("%s: date는 YYYY-MM-DD 모양이어야 합니다" % w["title"])
        for p in [w["gif"]] + [d["file"] for d in w["docs"]] + ["index.html"]:
            if not os.path.exists(os.path.join(ROOT, w["folder"], p)):
                errs.append("%s: %s/%s 파일이 없습니다" % (w["title"], w["folder"], p))
    if errs:
        sys.exit("works.json 오류\n- " + "\n- ".join(errs))
    return sorted(works, key=lambda w: w["date"], reverse=True)


def dot(d, spaced):
    y, m, dd = d.split("-")
    return "%s. %s. %s." % (y, m, dd) if spaced else "%s.%s.%s" % (y, m, dd)


def url(folder, name=""):
    return quote(folder) + "/" + quote(name)


def readme_latest(works):
    out = []
    for w in works[:LATEST]:
        f = w["folder"]
        links = ["[바로 보기](%s%s/)" % (SITE, f), "[작업 설명](%s/)" % f]
        links += ["[%s](%s)" % (d["label"], url(f, d["file"])) for d in w["docs"]]
        out.append("### %s (%s)\n\n%s\n\n내가 한 일: %s\n\n%s\n\n![%s](%s)"
                   % (w["title"], dot(w["date"], True), w["summary"], w["roles"], " · ".join(links), w["gifAlt"], url(f, w["gif"])))
    return "\n\n".join(out)


def readme_all(works):
    rows = ["| 날짜 | 작업 | 한 줄 설명 | 작업 시간 | 링크 |", "|---|---|---|---|---|"]
    for w in works:
        f = w["folder"]
        # 작업 이름에 작업 설명(폴더) 링크를 걸고, 링크 칸에는 바로 보기만 둔다. &nbsp;로 짧은 칸이 두 줄로 깨지지 않게 한다.
        rows.append("| %s | [%s](%s/) | %s | %s | [바로&nbsp;보기](%s%s/) |"
                    % (dot(w["date"], True).replace(" ", "&nbsp;"), w["title"], f, w["oneLine"], w["hours"].replace(" ", "&nbsp;"), SITE, f))
    return "\n".join(rows)


def page_latest(works):
    e = html.escape
    out = []
    for w in works[:PAGE_CARDS]:
        f = w["folder"]
        out.append("""    <li>
      <img loading="lazy" src="%s" alt="%s">
      <div class="body">
        <span class="date">%s</span>
        <h2>%s</h2>
        <p>%s</p>
        <p class="role"><b>내가 한 일</b> %s</p>
        <div class="links"><a class="btn go" href="%s/">바로 보기</a><a class="btn doc" href="%s/tree/main/%s">작업 설명</a></div>
      </div>
    </li>""" % (e(url(f, w["gif"])), e(w["gifAlt"]), dot(w["date"], True), e(w["title"]), e(w["summary"]), e(w["roles"]), e(f), REPO, e(f)))
    return "\n".join(out)


def page_all(works):
    e = html.escape
    return "\n".join('          <tr><td class="date">%s</td><td><a href="%s/">%s</a></td><td>%s</td><td>%s</td></tr>'
                     % (dot(w["date"], True), e(w["folder"]), e(w["title"]), e(w["oneLine"]), e(w["hours"])) for w in works)


def put(text, name, body, path):
    a, b = "<!-- works:%s:start -->" % name, "<!-- works:%s:end -->" % name
    pat = re.compile(re.escape(a) + r".*?" + re.escape(b), re.S)
    if len(pat.findall(text)) != 1:
        sys.exit("%s에 %s ~ %s 표시가 한 쌍 있어야 합니다" % (path, a, b))
    # GitHub 편집 화면에서만 보이는 안내
    note = ("<!-- 자동으로 맞춰지는 부분입니다. 카드의 제목·날짜·설명·내가 한 일, 표의 제목·날짜·한 줄 설명·작업 시간은 여기서 고쳐도 1~2분 뒤 사이트 첫 화면에 반영됩니다. 링크와 순서는 고치지 마세요. -->"
            if path.endswith(".md") else "")
    return pat.sub(lambda m: a + "\n" + (note + "\n" if note else "") + body + "\n" + b, text)


def from_readme():
    """README의 자동 부분에서 사람이 고친 글을 읽어 works.json에 옮긴다. 바뀐 칸 목록을 돌려준다."""
    jp = os.path.join(ROOT, ".github", "works.json")
    with open(jp, encoding="utf-8") as f:
        data = json.load(f)
    by = {w["folder"]: w for w in data["works"]}
    with open(os.path.join(ROOT, "README.md"), encoding="utf-8") as f:
        text = f.read()

    def section(name):
        m = re.search(r"<!-- works:%s:start -->(.*?)<!-- works:%s:end -->" % (name, name), text, re.S)
        return re.sub(r"<!--.*?-->", "", m.group(1), flags=re.S) if m else ""

    def ymd(s):
        m = re.fullmatch(r"\s*(\d{4})\.\s*(\d{1,2})\.\s*(\d{1,2})\.?\s*", s.replace("&nbsp;", " "))
        return "%s-%02d-%02d" % (m.group(1), int(m.group(2)), int(m.group(3))) if m else None

    changes = []

    orig = {f: dict(w) for f, w in by.items()}

    def setv(w, k, v):
        # 원래 works.json 값과 다를 때만 옮긴다. 카드와 표 중 한 곳만 고쳐도 고친 쪽이 이긴다.
        v = v.strip()
        if v and v != orig[w["folder"]].get(k) and w.get(k) != v:
            changes.append("%s.%s" % (w["folder"], k)); w[k] = v

    # 작업 둘러보기 카드: ### 제목 (YYYY.MM.DD) / 설명 / 내가 한 일: ... / ... [작업 설명](폴더/)
    for block in re.split(r"(?m)^### ", section("latest"))[1:]:
        lines = [l.strip() for l in block.strip().split("\n")]
        fm = re.search(r"\[작업 설명\]\(([^)/]+)/\)", block)
        if not fm or fm.group(1) not in by:
            continue
        w = by[fm.group(1)]
        hm = re.fullmatch(r"(.*?)\s*\(([^()]*)\)", lines[0])
        if hm:
            setv(w, "title", hm.group(1))
            if ymd(hm.group(2)): setv(w, "date", ymd(hm.group(2)))
        paras = [l for l in lines[1:] if l]
        for l in paras:
            if l.startswith("내가 한 일:"):
                setv(w, "roles", l[len("내가 한 일:"):])
        plain = [l for l in paras if not l.startswith(("내가 한 일:", "[", "!["))]
        if plain:
            setv(w, "summary", " ".join(plain))

    # 작업 목록 표: | 날짜 | [제목](폴더/) | 한 줄 설명 | 작업 시간 | 링크 |
    for row in section("all").strip().split("\n")[2:]:
        cells = [c.strip() for c in row.strip().strip("|").split("|")]
        if len(cells) < 4:
            continue
        tm = re.fullmatch(r"\[(.*)\]\(([^)/]+)/\)", cells[1])
        if not tm or tm.group(2) not in by:
            continue
        w = by[tm.group(2)]
        setv(w, "title", tm.group(1))
        if ymd(cells[0]): setv(w, "date", ymd(cells[0]))
        setv(w, "oneLine", cells[2])
        setv(w, "hours", cells[3].replace("&nbsp;", " "))

    if changes:
        with open(jp, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
            f.write("\n")
    print("README에서 옮긴 칸: " + (", ".join(changes) if changes else "없음"))


def main():
    if "--from-readme" in sys.argv:
        from_readme()
    works = load()
    plan = {
        "README.md": [("latest", readme_latest(works)), ("all", readme_all(works))],
        "index.html": [("latest", page_latest(works)), ("all", page_all(works))],
    }
    changed = []
    for path, parts in plan.items():
        full = os.path.join(ROOT, path)
        with open(full, encoding="utf-8") as f:
            old = f.read()
        new = old
        for name, body in parts:
            new = put(new, name, body, path)
        if new != old:
            changed.append(path)
            if "--check" not in sys.argv:
                with open(full, "w", encoding="utf-8") as f:
                    f.write(new)
    if "--check" in sys.argv and changed:
        sys.exit("works.json과 맞지 않는 파일: " + ", ".join(changed))
    print("바뀐 파일: " + (", ".join(changed) if changed else "없음"))


if __name__ == "__main__":
    main()
