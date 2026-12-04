# 화색 앱 소개 웹사이트

화색 Android 앱 홍보를 위한 한국어 원페이지 정적 웹사이트입니다. 기존 체험 서비스와 Android 앱은 이 저장소에서 변경하지 않습니다.

- 대표 주소: https://hwasaek-site.vercel.app/
- GitHub Pages: https://appleap385-aaz0919.github.io/Hwasaek_site/
- 문의: appleap385@gmail.com

## 토스 공개 링크 및 검색 공개 일정 · 2026-12-04

- 사용자가 토스 미니앱 출시 완료를 확인했다. 공개 공유 링크는 https://tossminiapp.com/s/1es53ljg 이다.
- HTTP 200과 최종 연결 주소 https://tossminiapp.com/d/hwasaek/launch?referrer=ext.appsintoss.public_web_detail_share_url 를 확인했다. 페이지 제목은 '화색 - 토스 미니앱', 앱 ID는 hwasaek, 제작자 소개는 '화색 운영팀'이다. 실제 iPhone/Android에서 링크를 눌러 전환하는 검증은 별도다.
- 홈페이지의 검색 제외는 유지한다. Android 앱의 Google Play 정식 출시 후에만 noindex를 해제하고 Google Search Console 및 네이버 서치어드바이저의 소유 확인·사이트맵 제출을 진행한다. 토스 출시를 이유로 검색 허용으로 바꾸지 않는다.
- 이후 사용자가 홈페이지 적용을 요청하여 첫 화면과 하단에 ‘토스에서 화색 사용하기’ 버튼을 추가했다. 두 버튼은 위 공개 링크를 새 창으로 열며 iPhone·Android 이용 안내와 FAQ를 함께 수정했다. Google Play 주소와 검색 제외 설정은 유지했다. 검색엔진 제출은 진행하지 않았다.
- Chrome 320·375·440·768·1440px에서 버튼 크기·줄바꿈·가로 넘침, 새 창 열기, 비교 슬라이더의 터치·키보드 조작, FAQ 및 Google Play 대기 안내를 확인한다. 실제 단말에서 토스 앱으로 전환되는 동작은 별도 확인이 필요하다.
- 설치 링크는 아직 비어 있습니다. 앱 검수가 끝나기 전에는 출시 준비 안내만 표시하며 새 창을 열지 않습니다.

`main`에 푸시하면 연결된 Vercel 프로젝트 `hwasaek-site`와 GitHub Actions의 Pages 워크플로가 정적 사이트를 배포합니다. 기존 체험 서비스 `hwasaek.vercel.app`과 별도의 저장소·프로젝트입니다.

## 개발과 검증

Node.js 22 이상을 사용합니다. 설치할 런타임 패키지는 없습니다.

```powershell
npm.cmd start
npm.cmd run check
npm.cmd run build
npm.cmd run verify
```

미리보기 주소는 `http://127.0.0.1:4174/`입니다. 공개 사이트는 GitHub Pages와 Vercel에서 호스팅되므로 로컬 서버나 개인 PC가 필요하지 않습니다. 빌드 결과는 `dist/`이며 디자인 문서, 개발 스크립트, 원본 PNG 입력과 인증 파일은 공개 배포에 포함하지 않습니다.

브라우저 검사는 로컬 Chrome과 CDP 9231을 사용합니다. 320·375·440·768·1440px에서 가로 넘침, 이미지/폰트 로드, 키보드 전후 비교, FAQ, 빈 스토어 링크의 안내, 추후 유효한 Google Play 링크 활성화, 임의 외부 주소 거부 및 정적 SEO를 검사합니다. 캡처와 결과는 `.impeccable/review/`에 저장하며 테스트 Chrome은 종료합니다. 원본 샘플 이미지·앱 결과·캡처를 WebP로 재인코딩하는 스크립트는 `scripts/prepare-assets.mjs`입니다. 사람의 외모를 생성하거나 광고용 가상 결과를 합성하지 않고 기존 앱 결과를 사용합니다. 이를 다시 실행하면 이미지 출처 메타데이터도 다시 기록해야 합니다.

## Google Play 링크 연결

출시 후 `site-config.js`의 `playStoreUrl`에 실제 승인된 URL을 입력하고 커밋·푸시합니다.

```js
window.HWASAEK_CONFIG={
  playStoreUrl:'https://play.google.com/store/apps/details?id=app.hwasaek.android'
};
```

위 주소는 패키지 기반 예시이며 아직 스토어 공개 여부를 보장하지 않습니다. 실제 페이지를 확인하고 입력해야 합니다. HTTPS `play.google.com/store/apps/details?id=…`만 활성화됩니다. 버튼에는 `target="_blank" rel="noopener noreferrer"`를 적용합니다. 출시 시에는 HTML·Open Graph·SoftwareApplication 설명에 남아 있는 출시 준비 문구도 실제 상태에 맞게 수정합니다. 가격·다운로드 수·평점·후기는 확인된 사실이 없으므로 기입하지 않았습니다.

## SEO와 검색 등록

현재 홍보 사이트는 출시 전 검토용으로 `noindex,follow`를 적용했습니다. 홈·개인정보 처리방침·이용약관 HTML에 robots 메타 태그를 넣고, Vercel의 모든 응답에는 X-Robots-Tag 헤더도 적용합니다. GitHub Pages는 HTML 메타 태그로 검색을 제외합니다. 주소로는 계속 접속할 수 있습니다. robots.txt는 크롤링을 허용해 검색엔진이 noindex 지시를 읽도록 유지합니다. 기존 체험 서비스의 광고 승인 설정은 변경하지 않습니다.

앱 공개 후에는 설치 URL 연결 → 세 HTML의 robots를 `index,follow,max-image-preview:large`로 변경 → vercel.json의 X-Robots-Tag 삭제 → 커밋·푸시 및 두 배포 확인 → Google Search Console·네이버 소유 확인과 사이트맵 제출 순서로 전환합니다. 이미 수집된 검색 결과가 있다면 제외 반영에는 재수집 시간이 필요합니다.

핵심 설명과 FAQ는 정적 HTML이므로 JavaScript 없이도 크롤링할 수 있습니다. 한국어 제목·설명, 하나의 H1과 섹션별 제목, 이미지 대체 텍스트, canonical, Open Graph/Twitter 공유 이미지, WebSite/SoftwareApplication JSON-LD, robots.txt 및 sitemap.xml을 제공합니다. 앱 가격·평가를 꾸며 넣지 않았으므로 앱 리치 결과 노출을 보장하지 않습니다. FAQ 리치 결과를 약속하지 않습니다.

대표 검색 주소는 Vercel이며 GitHub Pages는 같은 Vercel canonical을 사용하는 보조 주소입니다. 도메인을 바꾸면 HTML·정책 페이지·사이트맵·robots.txt·JSON-LD·공유 이미지 URL을 함께 바꿉니다. 소유 확인용 실제 토큰이 없으므로 임의의 Google/Naver 확인 태그는 넣지 않았습니다.

배포 후 운영자 계정으로 다음을 수행합니다.

1. Google Search Console에서 `https://hwasaek-site.vercel.app/` URL 접두어 속성을 추가하고 HTML 태그 또는 HTML 파일로 소유 확인합니다.
2. `https://hwasaek-site.vercel.app/sitemap.xml`을 제출하고 홈 URL 검사를 통해 색인 생성을 요청합니다.
3. 네이버 서치어드바이저에서 같은 호스트를 등록하고 제공된 HTML 태그 또는 파일로 소유 확인합니다.
4. 사이트맵을 제출하고 수집·색인 상태를 확인합니다. 검색 반영 시간과 순위는 검색엔진이 결정합니다.

사이트맵을 제출하는 것은 검색 순위나 즉시 색인 생성을 보장하지 않습니다. 개인정보나 얼굴 사진을 검색엔진에 제출하지 않습니다. 소개 사이트는 광고·분석 SDK를 사용하지 않습니다.

## 검증 기록 · 2026-11-30

샘플 교체 후 320·375·440·768·1440px에서 다시 검사했습니다. 모바일에서는 CDP의 실제 touchStart/touchMove/touchEnd로 전후 비교선을 이동했고, 적용 색상 항목의 화면 내 배치와 16px 본문을 확인했습니다. 사용자가 제공한 사진을 실제 렌더러로 처리했으며 눈썹과 피부색은 원본 그대로입니다. 광고 FAQ 및 배지 옆 출시 준비 문구를 제거하고, 설명 글자·방패를 보강했습니다. 독립 검토의 디자인 문서 수정 항목도 해결 판정을 받았습니다.

문법 검사와 정적 빌드가 통과했으며 로컬과 Vercel 실제 배포 주소 모두에서 위 5개 너비의 Chrome 브라우저 검사가 통과했습니다. 실제 Play 주소는 공백으로 유지합니다. 새 창 동작은 출시 후 URL을 넣었을 때 생성되는 링크 속성과 스크립트 초기화를 검사한 것이며, 미공개 스토어에 실제 설치를 진행한 검사는 아닙니다. 키보드 전후 비교·FAQ·출시 안내·잘못된 외부 주소 거부·이미지/폰트 로드·canonical/JSON-LD/robots/sitemap을 검사했습니다. 독립 화면 검토의 자간 및 근거 문서 수정 사항 2개는 재검토에서 모두 해결 판정을 받았습니다. 실제 iPhone/Safari·Galaxy/Samsung Internet 및 스크린리더 검사는 이번 범위에 포함하지 않았습니다. 검색엔진 계정의 소유 확인·사이트맵 제출·색인 반영은 아직 수행하지 않았습니다.

## 이미지·폰트 출처

- `logo.svg`: 기존 화색 프로젝트의 서비스 로고.
- `before.webp`: 사용자가 제공한 홍보용 인물 사진 `manager-avatar-1024_crop.png`.
- `after.webp`: 제공된 사진을 기존 화색 얼굴 분석·메이크업 렌더러로 처리한 실제 결과.
- `app-screen.webp`: 제공된 사진을 적용한 실제 웹 편집 화면. Android 앱과 편집 기능을 공유하며, 네이티브 Android 캡처는 아닙니다.
- `social.png`: 위 실제 결과와 브랜드를 사용한 HTML 화면을 Chrome에서 1200×630으로 캡처한 공유 이미지.
- `heading.ttf`: Google Fonts Gowun Batang 700, 필요한 한국어 제목 글자만 포함. SIL Open Font License는 `assets/OFL-GowunBatang.txt`에 동봉.
- `google-play-ko.svg`: Google Partner Marketing Hub의 최신 한국어 공식 배지 `Badge_GetItOnGP_kokr_Digital_Fullcolor_GooglePlay`, 2026-11-30 다운로드. 원본 비율과 색상 유지. Google Play 및 로고는 Google LLC의 상표.
- `google-play-button.svg`: 사용자 요청에 따라 다운로드 문구를 제외하고 Google Play 로고·영문 경로를 재배치한 맞춤 버튼. 위 공식 한국어 배지 원본은 별도로 보존합니다.

샘플 적용 후 이미지에는 실제 렌더러의 허니 브라운 렌즈(강도 48%, 테두리 18%)를 추가했습니다. 원본 이미지에는 적용하지 않았습니다. 모바일 방패 아이콘은 flex 중앙 정렬로 고정하고 모든 검증 너비에서 배경 원 중심과 아이콘 중심이 일치하는지 검사합니다.

공식 기준: [Google Play 배지](https://partnermarketinghub.withgoogle.com/brands/google-play/google-play/lockups-icons-badges/), [Google SEO 시작 가이드](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [네이버 검색 최적화 안내](https://searchadvisor.naver.com/guide/seo-basic-intro).


사용자의 최종 요청에 따라 샘플에 추가한 점과 관련 안내를 제거했습니다. 렌즈와 메이크업은 유지합니다.
