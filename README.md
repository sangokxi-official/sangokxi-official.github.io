# 산곡역 자이 힐스테이트 하늘채 — 새 홈페이지 배포 패키지

- 대상 주소: **https://sangokxi-official.github.io/**
- 기준 시안: `downloads/산곡역자이힐스/분양의신스타일_시안_20261206/` (분양의신 스타일)
- 기존 사이트: `work/sangokxi-hills.github.io/` (기능만 이식, 원본은 수정하지 않음)
- 작업일: 2026-12-07

## 구성

```
index.html                     메인 (시안 디자인 + 실제 접수·추적·방어)
privacy/index.html             개인정보처리방침 (동의 문구에서 링크)
robots.txt                     새 주소 기준
sitemap.xml                    / , /privacy/ 2개
favicon.ico
favicon-48x48.png
favicon-192x192.png
apple-touch-icon.png
og-image.jpg                   OG/Twitter 카드 이미지 (기존 사이트와 동일)
.nojekyll                      GitHub Pages Jekyll 처리 비활성
assets/img/…                   시안 이미지 16장 (조감도·평면·옵션·커뮤니티·입지)
assets/ad-guard.js             광고 유입 감지·폼 도배 방어 (기존 사이트와 동일 파일)
```

## 기존 사이트에서 그대로 가져온 기능

| 기능 | 내용 |
|---|---|
| 방문예약 → 구글폼 | `POST https://docs.google.com/forms/d/e/1FAIpQLSdqUy4WBMFuWrciAhOCYx-BhXFupqbf_LggzlmqCD-ial2TWQ/formResponse` |
| 폼 필드 | 성함 `entry.1323426107` · 연락처 `entry.1738718895` · 방문일시 `entry.1263458129`(_year/_month/_day/_hour/_minute) · 동의 `entry.78958199` · 유입경로 `entry.116777553` + `fvv=1&pageHistory=0` |
| 유입경로 추적 | `utm_source` 우선, 없으면 `document.referrer` 추정, 30일 localStorage 보관. `c` 파라미터도 utm 묶음에 저장(기존 로직과 동일) |
| 폼 방어 | `assets/ad-guard.js` — 허니팟, 40초 재제출 쿨다운, 같은 번호 10분 중복, 기기당 하루 5회, tel 연타 방지, 광고 유입 로그 |
| 스마트로그 | `hpt_info {_account:'UHPT-301854', _server:'a300'}` + `//cdn.smlog.co.kr/core/smart_renew.js` + noscript 픽셀 |
| 접수 완료 안내 | 성함·연락처·방문희망 요약 모달 + 1800-8919 전화 버튼 |
| 전화 | 모든 전화 링크 `tel:1800-8919` |
| SEO | title/description, canonical, OG/Twitter, JSON-LD(ApartmentComplex, 새 주소), robots, sitemap |

## 시안에서 정리한 것

- "시안 화면입니다 · 실제 접수는 되지 않습니다" 문구 제거 → 실제 접수 안내로 교체
- `meta robots`를 `noindex, nofollow` → `index, follow`로 변경
- 사은품(캐리어·항공권) 문구·배지 없음, 카카오톡/톡톡 버튼 없음 유지
- 희망 시간 선택을 10:00~18:00 30분 단위(18개)로 확장 (기존 사이트와 동일)
- 개인정보 동의에 `/privacy/` 링크 추가

## 검증 결과 (2026-12-07, Chromium 헤드리스 + 로컬 HTTP)

| 항목 | 데스크톱 1440×900 | 모바일 390×844 |
|---|---|---|
| 콘솔 에러 / 페이지 에러 | 0 / 0 | 0 / 0 |
| 로컬 리소스 실패(4xx·5xx) | 0 (19건 모두 200) | 0 (19건 모두 200) |
| 이미지 로드 | 16/16 | 16/16 |
| 가로 스크롤 넘침 | 없음 (1440=1440) | 없음 (390=390) |
| 폼 필드·허니팟·동의·완료 모달 | 있음 | 있음 |
| SGXIGuard / 스마트로그 스크립트 | 로드됨 | 로드됨 |
| 빈 폼 제출 시 검증 문구 | 5개 모두 표시 | 5개 모두 표시 |
| 유효 입력 제출(구글폼 요청 가로채 확인) | 9개 필드 + `fvv`, `pageHistory` 전송 확인 | 동일 |
| 완료 모달 | 정상 표시·닫힘 | 정상 표시 |
| 평형 탭 전환 | 정상 | 정상 |
| 방문예약 이동 시 하단 고정 바 숨김 | 정상 | 정상 |
| 개인정보처리방침 `/privacy/` | 200 · 콘솔 에러 0 · canonical 새 주소 | 동일 |

- 실제 구글폼에는 테스트 제출하지 않았습니다. 위 제출 검증은 브라우저에서 `docs.google.com` 요청을 가로채 200으로 응답시킨 것이며, 전송 본문만 확인했습니다.
- `?utm_source=instagram&utm_campaign=1207` → `인스타그램·1207`로 기록됨.
- `?c=blog`만 있는 경우: 기존 사이트와 동일하게 utm 묶음에는 `c:blog`가 저장되지만 기록되는 유입경로는 `직접(링크)`입니다(기존 로직 그대로).
- 검증용 스크린샷: `work/qa_official/` (데스크톱·모바일 첫 화면/전체/예약폼/완료모달)
- 배포용 ZIP: `downloads/산곡역자이힐스/sangokxi-official.github.io_20261207.zip`

## 배포 절차 (아직 배포하지 않음)

1. GitHub에서 **`sangokxi-official` 이름의 계정(또는 조직)** 을 만들고 로그인합니다.
   - 2026-12-07 확인: `https://github.com/sangokxi-official` 및 저장소 모두 404 (아직 없음)
2. `sangokxi-official.github.io` 이름으로 저장소를 만들고 이 폴더 내용을 그대로 올립니다.
   - `git init && git add -A && git commit -m "sangokxi-official.github.io 오픈" && git branch -M main && git remote add origin https://github.com/sangokxi-official/sangokxi-official.github.io.git && git push -u origin main`
3. 저장소 Settings → Pages → Source `Deploy from a branch` / `main` / `/ (root)` → 저장 → `Enforce HTTPS` 켜기.
4. 배포 후 확인: `/`, `/privacy/`, `/robots.txt`, `/sitemap.xml`, 파비콘, 폼 접수 1건(본인 번호로), 스마트로그 유입 기록.

## 배포 후 따로 해야 할 일

- **네이버 서치어드바이저·구글 서치콘솔**에 새 도메인을 등록하고 소유 확인 코드를 받아 `<head>`에 넣기 (기존 사이트의 확인 코드는 도메인 전용이라 새 사이트에 넣지 않았습니다). 사이트맵 제출.
- **스마트로그** 콘솔에서 새 도메인이 수집 대상으로 잡히는지 확인 (계정 `UHPT-301854`).
- 기존 `sangokxi-hills.github.io`는 그대로 두고, 네이버 파워링크·블로그·인스타의 링크만 새 주소로 교체.
