# drgnvision.github.io

ONAI 상세페이지 공용 이미지 저장소입니다. 스마트스토어와 쿠팡 상세페이지에 HTML `<img>` 태그로 연결해 씁니다.

- 주소 형식: `https://drgnvision.github.io/<폴더>/<파일>.png`
- 이미지 규격: 디자인 대지에서 PNG 2x로 내보낸 파일 (상세 1720px 폭, 썸네일 2000×2000)
- 파일명: 영문 소문자, 순서 번호 + 섹션 이름 (예: `03-why.png`)

## 폴더 구조

```
common/                         여러 상품에 같이 쓰는 이미지
  partners-guide.png            제휴 안경원 안내 (모든 상세페이지 맨 아래)
  ip-notice.png                 무단 모방 경고
  material/01~04                이너프레임 소재 안내

even-g2/
  g2a/  g2b/                    ONAI 이너프레임 (detail/01~11, thumb/01)
  g2a-limited/  g2b-limited/    리미티드 컬러 (cherry, orchid, mint 각 detail.png, thumb.png)
  g2a-set/  g2b-set/            이너프레임 + YOROKE 세트 (detail/, thumb/)
  yoroke-g2a/  yoroke-g2b/      YOROKE 안경테 (detail/, material/, thumb/)
  multi-diopter/                다도수 패키지 (detail/01~12)

memomind/archive/  memomind/gotham/   (detail/, thumb/, preorder/)
meta/rayban-display/                  (detail/, thumb/, preorder/)
temple-grip/                          템플 팁 그립 (detail/, thumb/)
```

## 상세페이지에 붙여 넣기

상품 폴더마다 `detail.html`이 있습니다. 상세 이미지를 순서대로 놓고 맨 아래에 제휴 안경원 안내를 붙인 HTML입니다. 파일 내용을 그대로 복사해 스마트스토어(HTML 작성)나 쿠팡 상세 편집기의 HTML 입력란에 붙여 넣으면 됩니다.

| 상품 | 붙여 넣을 HTML |
|---|---|
| G2A 이너프레임 | `even-g2/g2a/detail.html` |
| G2B 이너프레임 | `even-g2/g2b/detail.html` |
| G2A / G2B 리미티드 (체리·오키드·민트) | `even-g2/g2a-limited/<컬러>/detail.html`, `even-g2/g2b-limited/<컬러>/detail.html` |
| G2A / G2B 세트 | `even-g2/g2a-set/detail.html`, `even-g2/g2b-set/detail.html` |
| YOROKE G2A / G2B | `even-g2/yoroke-g2a/detail.html`, `even-g2/yoroke-g2b/detail.html` |
| 다도수 패키지 | `even-g2/multi-diopter/detail.html` |
| MemoMind Archive / Gotham | `memomind/archive/detail.html`, `memomind/gotham/detail.html` (예약 판매: `preorder/detail.html`) |
| Meta Ray-Ban Display | `meta/rayban-display/detail.html` (예약 판매: `preorder/detail.html`) |
| 템플 팁 그립 | `temple-grip/detail.html` |

## 이미지 바꾸는 방법

같은 경로, 같은 파일명으로 덮어써서 올리면 그 이미지를 쓰는 모든 상세페이지에 반영됩니다. 상세페이지 HTML은 다시 수정할 필요가 없습니다.
GitHub Pages는 약 10분 동안 캐시하므로, 교체 후 바로 안 바뀌어 보이면 잠시 뒤 새로고침하면 됩니다.

예: 제휴 안경원이 늘면 `common/partners-guide.png` 한 장만 교체합니다.
