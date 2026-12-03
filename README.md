# 의상 디자이너 정적 포트폴리오

Adri Fluid 다크 테마 스타일의 단일 페이지 자기소개 사이트입니다. 콘텐츠 원본은 [자기소개서.md](./자기소개서.md)를 참고하세요.

## 로컬에서 보기

프로젝트 루트에서:

```bash
python -m http.server 8080
```

브라우저에서 [http://localhost:8080](http://localhost:8080) 을 엽니다.

`file://`로 직접 열기보다 로컬 서버 사용을 권장합니다.

## 구조

```
index.html
css/tokens.css, base.css, components.css
js/main.js
assets/images/placeholder.svg
```

## GitHub Pages 배포

1. 저장소를 만들고 이 폴더 내용을 `main` 브랜치 루트에 push
2. **Settings → Pages** → Source: `main` / folder: `/ (root)`
3. User site: `username.github.io` 또는 Project site: `username.github.io/<repo-name>`

상대 경로를 사용하므로 project site에서도 추가 설정 없이 동작합니다. 루트의 `.nojekyll` 파일은 Jekyll 비활성화용입니다.

## 수정 포인트

- `index.html`의 이름, 브랜드·경력 문구
- `mailto:` 연락처
- `assets/images/*.jpg` — 본인 룩북·스케치 사진으로 교체

### 데모 이미지 출처 (Unsplash License)

| 파일 | 용도 |
|------|------|
| `hero.jpg` | Domingo Alvarez E — 여성복 에디토리얼 |
| `case-outer.jpg` | 아우터·시즌 룩 |
| `case-knit.jpg` | 니트웨어 |
| `case-evening.jpg` | 이브닝·포멀 드레스 |

배포 시 실사진으로 바꾸거나 Unsplash 크레딧을 푸터에 표기하세요.