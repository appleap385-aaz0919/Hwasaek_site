# 화색 앱 소개 원페이지

Mode: Persuade. 사용자가 승인한 추천 구성: 기존 보라색 브랜딩, 실제 앱 화면, 주요 기능, 사용 순서, 기기 내 처리 안내, FAQ. 정적 HTML/CSS로 구현한다. 초기 구성 질문에 대한 실제 응답은 ‘추천 구성으로 진행’이다.

2026-11-30 사용자 수정: 제공한 manager-avatar-1024_crop.png 사진을 실제 화색 렌더러로 처리하고 공유 편집 화면을 캡처했다. 본문은 모바일 16px, 보조 안내는 14px로 키운다. 광고 FAQ와 배지 옆 출시 준비 문구는 삭제한다. 모바일 비교는 이미지 전체에서 터치 드래그되며 적용 색상은 두 열로 모두 표시한다. 눈썹·피부는 원본 유지임을 명시한다. 방패는 굵은 선과 체크, 라벤더 원 배경으로 보강한다. 기존 보라색 브랜딩과 구성은 유지한다.

THESIS: 방문자가 자신의 사진에 색을 먼저 적용하고 비교하는 화색의 동작을 이해하고, 출시 상태를 확인한다.

OWN-WORLD: 기존 화색의 보라색 로고와 한국어 문체, 실제 앱 결과와 실행 캡처를 사용한다. 별도의 카탈로그 시각 세계를 선택하지 않았으므로 QUALITY BAR 카드는 없으며, 실제 앱 화면과 기존 브랜드가 시각 기준이다.

STORY: 첫 화면에서 실제 색상 변화를 비교하고, 앱의 편집 기능과 사용 순서를 읽은 뒤 기기 내 사진 처리와 FAQ를 확인하고 Google Play 출시 상태로 마무리한다.

SEED EVIDENCE: 같은 surface/persuade roll을 재현한 `.impeccable/seed-output.txt`의 SEED REFERENCE 줄이 seed:7ff3930c516d655d와 일치한다. 원래 출력과 재현 출력 모두 dealt indices 6,2,3이다. 해당 파일은 개발 검증용이며 공개 배포 및 Git 커밋에서 제외한다. 사용자 승인 구성이 우선하며 카탈로그 이미지는 사용하지 않는다.

FORM: 기존 화색 브랜딩과 구체적으로 승인된 추천 구성이 우선한다. seed:7ff3930c516d655d의 surface 제안보다 사용자 선택을 우선한다. 실제 앱 캡처와 실제 renderer 결과를 기반으로 하는 code-led 구현.

LAYOUT: 헤더에는 브랜드·섹션 탐색·Android CTA. 첫 화면은 큰 한국어 제목과 실제 전후 비교 이미지. 다음 기능 설명에서 실제 모바일 앱 캡처를 사용하고, 사용 순서·사진 처리 설명·FAQ·출시 상태 CTA로 닫는다. 모바일에서는 단일 열로 재배치한다.

FIRST VIEWPORT: 보라색 화색 브랜드, ‘내 얼굴로 찾는, 나에게 어울리는 색.’ 제목, 한국어 Google Play 공식 배지, 명확한 출시 준비 상태, 샘플 인물의 실제 원본과 편집 결과가 슬라이더 한 장에 보인다. 결과를 말로 주장하기보다 동일한 인물의 변화를 먼저 보여준다.

SIGNATURE: 키보드와 터치로 조작 가능한 원본/적용 후 비교 슬라이더. 앱 설치 전 서비스의 핵심 동작을 이해하도록 한다. 이미지 예시는 샘플이라고 명시한다.

CONTENT / CONSTRAINTS: 기능·로컬 사진 처리·광고 저장 안내는 기존 코드와 사용자 지시에 근거한다. 스토어 링크는 공백이며 활성화 시 HTTPS Google Play 앱 상세 URL만 허용하고 새 창+noopener를 적용한다. iOS 및 웹 체험 링크와 GitHub 주소는 방문자 UI에 노출하지 않는다. 허구 후기·수치·평점·가격·출시일을 넣지 않는다. 앱 심사 및 기존 AdSense 사이트를 변경하지 않는다.

REFERENCES: 기존 assets/logo.svg와 styles.css의 보라색 #5b21b6 및 실제 Android 캡처를 브랜드 근거로 사용. https://www.perfectcorp.com/consumer/apps/ymk 에서 앱 기능·실제 시각 자료·FAQ·설치 CTA의 읽기 순서를 확인했으며 문구·이미지·사용자 평가를 복사하지 않았다. Google 공식 배지 https://partnermarketinghub.withgoogle.com/brands/google-play/google-play/lockups-icons-badges/ 에서 한국어 최신 SVG를 다운로드했다. 최소 높이 28px·주변 여백·원본 색상과 비율 유지 규칙을 확인했다. Google Search Central과 네이버 Search Advisor의 제목·본문·소유 확인·robots·sitemap 안내에 따라 SEO를 구성한다.
