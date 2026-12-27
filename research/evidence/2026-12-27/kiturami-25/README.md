# 귀뚜라미 가스보일러 자가진단 25개 제품군 코드 대조
- 수집: 2026-12-27 21:10 KST 전후, https://krb.co.kr 고객센터 자가진단매뉴얼(category=185) 1~2쪽에 있는 가스보일러 25개 제품군 전부를 HTTP GET.
- 분석 단위: 제품군 페이지 1개. 값: 코드 → 설명문 첫 줄. `codes-by-product.json`에 URL과 함께 있다.
- 한계: 자동 파싱이다. 글에 쓰는 셀은 원문 페이지를 다시 열어 확인한다. 페이지에 없는 코드를 "표시되지 않는다"로 해석하지 않는다. 앞선 기록(2026-10-29)은 23개 제품군이라고 적었고 이번 목록은 25개다(차이 원인 불명).

## 확인한 원문
- [거꾸로 IN AD 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/192)
- [거꾸로 저녹스 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/348)
- [거꾸로 NEW콘덴싱 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/349)
- [저녹스 AST 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/350)
- [거꾸로 콘덴싱 보일러 자가진단매뉴얼](https://krb.co.kr/self/351)
- [4번 타는 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/352)
- [4번타는 가스보일러 ECO 자가진단매뉴얼](https://krb.co.kr/self/354)
- [트윈알파 N 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/355)
- [트윈알파 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/356)
- [거꾸로 하이핀 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/358)
- [거꾸로IN 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/359)
- [거꾸로IIHi 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/360)
- [바닥형 거꾸로타는 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/361)
- [가스보일러 고급빌라형 자가진단매뉴얼](https://krb.co.kr/self/362)
- [AST 콘덴싱 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/10759)
- [거꾸로 IoT 콘덴싱 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/10762)
- [거꾸로 IN L10 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/26588)
- [트윈알파 eco L11 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/26589)
- [빌라형 거꾸로 콘덴싱 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/26590)
- [거꾸로 콘덴싱 프리미엄 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/26591)
- [거꾸로 NEW 콘덴싱 P10 보일러 자가진단매뉴얼](https://krb.co.kr/self/26605)
- [거꾸로 NEW 콘덴싱 L10 보일러 자가진단매뉴얼](https://krb.co.kr/self/26609)
- [거꾸로 ECO 콘덴싱 L20 보일러 자가진단매뉴얼](https://krb.co.kr/self/26612)
- [거꾸로 ECO 콘덴싱 S20보일러 자가진단매뉴얼](https://krb.co.kr/self/26614)
- [거꾸로 ECO 콘덴싱 보일러 자가진단매뉴얼](https://krb.co.kr/self/26615)

## 검색용 전체 행 (`rows-by-product.json`)
- 같은 25개 페이지를 2026-12-27에 다시 받아 표의 행 전체를 번호 묶음과 본문으로 옮겼다. `codes-by-product.json`에는 01~03·E001~E003과 AST 콘덴싱의 E294·E297·E491·E495·E508·E621·E743이 빠져 있다(자동 파싱 누락).
- 26588 원문의 `E3999`는 앞뒤 제품군과 대조해 `E399`의 오기로 보고 `codes`에만 고쳐 적었다. `label`은 원문 그대로다.
- `src/lib/data/error-codes/kiturami-lines.ts`가 이 파일을 근거로 삼고, `kiturami-lines.test.ts`가 25개 제품군과 번호의 모든 짝을 대조한다.
