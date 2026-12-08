# 산곡역 자이힐스테이트 하늘채 — 공식 랜딩 (sangokxi-official.github.io)

- 라이브 주소: **https://sangokxi-official.github.io/**
- 디자인: `downloads/산곡역자이힐스/경쟁사카피_시안_20261208/` (경쟁사 1페이지 랜딩 구성·톤 재현, 데이터·연락처·이미지·폼은 우리 것)
- 반영일: 2026-12-08

## 구성

```
index.html                 메인 (1페이지 랜딩)
privacy/index.html         개인정보처리방침
assets/site.css            전체 스타일
assets/site.js             노선도 메뉴·평면 탭·라이트박스·구글폼 전송·유입경로 추적
assets/ad-guard.js         광고 유입 감지·폼 도배 방어 (기존 사이트와 동일)
assets/img/, assets/font/  검증 이미지 23장 · Pretendard 4종
favicon.ico / favicon-192x192.png / apple-touch-icon.png
og-image.jpg               OG/Twitter 카드 (1200×630)
robots.txt, sitemap.xml    새 주소 기준
.nojekyll                  GitHub Pages Jekyll 처리 비활성
```

## 실제 동작

| 기능 | 내용 |
|---|---|
| 방문예약 → 구글폼 | `POST https://docs.google.com/forms/d/e/1FAIpQLSdqUy4WBMFuWrciAhOCYx-BhXFupqbf_LggzlmqCD-ial2TWQ/formResponse` |
| 폼 필드 | 성함 `entry.1323426107` · 연락처 `entry.1738718895` · 방문일시 `entry.1263458129` · 시간대 `entry.555855829` · 동의 `entry.78958199` · 마케팅 `entry.541821447` · 유입경로 `entry.116777553` + `fvv=1&pageHistory=0` |
| 유입경로 추적 | `utm_*` 우선, `c` 파라미터 저장, 없으면 `document.referrer` 추정, 30일 localStorage 보관 |
| 폼 방어 | 허니팟 · 40초 쿨다운 · 같은 번호 10분 중복 · 기기당 하루 5회 · tel 연타 방지 |
| 스마트로그 | `hpt_info{_account:'UHPT-301854', _server:'a300'}` + `//cdn.smlog.co.kr/core/smart_renew.js` |
| 전화 | 전화 링크 17곳 모두 `tel:1800-8919` (본문·푸터·하단바·상담패널) |
| SEO | `index, follow` · canonical·OG·Twitter·JSON-LD 모두 새 주소 기준 · robots/sitemap 새 주소 |

## 배포 절차

```
git add -A && git commit -m "..." && git push origin main
```
GitHub Pages: `Deploy from a branch` / `main` / `/ (root)`.

## 배포 후 따로 할 일

- 네이버 서치어드바이저·구글 서치콘솔에 `sangokxi-official.github.io` 등록, 소유 확인 코드를 `<head>`에 추가 후 사이트맵 제출
- 스마트로그 콘솔에서 새 도메인 수집 여부 확인 (`UHPT-301854`)
- 네이버 파워링크·블로그·인스타 링크를 새 주소로 교체
