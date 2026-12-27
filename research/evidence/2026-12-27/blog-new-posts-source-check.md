# 새 블로그 글 3편 출처 확인 — 2026-12-27

- 대상: `restart-after-error-code`, `kiturami-codes-by-product`, `dishwasher-codes-cuckoo-skmagic`
- 확인일: 아래 주소 모두 2026-12-27
- 단위: 글에 실은 출처 주소 1건. 같은 주소는 처음 나온 글에만 적는다.
- 인용 「」은 원문 문장이다. 나머지는 확인 메모다.

## restart-after-error-code

| 문서 | 확인 방법 | 핵심 인용 |
| --- | --- | --- |
| [쿠쿠 식기세척기 CDW-CS0620T 설명서 26쪽 에러코드 발생시 대처방법](https://cdn.cuckoo.co.kr/upload_cuckoo/_bo_rep/manual/file_42564d7e-2cf0-4afa-a733-16ec86be146a.pdf) | PDF 26쪽을 렌더해 눈으로 확인 | E2 「히터 저온 점검」, E3 「히터 고온 점검」, E4 「누수 점검」 |
| [거꾸로 IN AD 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/192) | curl로 받은 HTML 표의 행 | 10 행 「보일러내 센서부에 이상이 생긴 경우 입니다. 보일러 가동을 중단하고 반드시 지역 대리점 또는 A/S센터에 연락하여 조치를 받으세요.」 |
| [AST 콘덴싱 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/10759) | curl로 받은 HTML 표의 행 | E294 행 「수위봉 이상 보일러 내에 물이 부족할 경우 표시되는 기능입니다. 보일러내의 물이 부족한 경우 자동으로 물이 보충되며 보충이 완료되면 보일러가 정상 가동됩니다.(직수 배관 밸브가 닫혀있는지 확인) 에러코드 현상이 지속되고, 물이 보충되지 않으면 ☎158…」 |
| [［가스보일러］ Er03, E3, E003이 표시돼요](https://www.navienhouse.com/support/guide/306) | curl로 받은 페이지 본문 | 「보일러 본체에 연결된 전기코드(220V)를 뽑았다 재연결하여 보일러가 정상작동 되는지 확인해 주세요」 |
| [［가스보일러］ E594, E615가 표시돼요](https://www.navienhouse.com/support/guide/981) | curl로 받은 페이지 본문 | 「보일러 내부 콘트롤러(제어장치)에 이상이 감지된 경우 발생되는 현상입니다」 |
| [［식기세척기］ 작동이 갑자기 멈추고 ［E2］ 표시가 떠요](https://www.skintellixservice.com/web/easy/easyMain.do?tabIndex=0&subIndex=0&selectedPrdCd=04&selectedSubPrdCd=DWA&inputFaqId=FAQ210104033072) | `getFaqList.do` 응답 JSON의 제목·본문. 화면 주소는 HTTP 200 확인 | 「물공급이 되지 않아 발생되는 급수에러 표시입니다」 (갱신 20261019) |
| [［식기세척기］ ［AU］ 표시가 뜨고 도어가 안 열려요](https://www.skintellixservice.com/web/easy/easyMain.do?tabIndex=0&subIndex=0&selectedPrdCd=04&selectedSubPrdCd=DWA&inputFaqId=FAQ210104033100) | `getFaqList.do` 응답 JSON의 제목·본문. 화면 주소는 HTTP 200 확인 | 「전원 콘센트 분리 후 10초정도 이후 재연결하여 확인해 주세요」 (갱신 20261020) |
| [［식기세척기］ ［F1, F2, F4, F6, F7, F8, F9］ 표시가 떠요](https://www.skintellixservice.com/web/easy/easyMain.do?tabIndex=0&subIndex=0&selectedPrdCd=04&selectedSubPrdCd=DWA&inputFaqId=FAQ210104033083) | `getFaqList.do` 응답 JSON의 제목·본문. 화면 주소는 HTTP 200 확인 | 「전원 코드선을 분리한 뒤 30초 후 다시 연결해도 동일하다면, 중간밸브를 잠근 뒤 서비스 접수를 진행해 주세요」 (갱신 20261019) |
| [［식기세척기］ ［E4］ 표시가 떠요 (DWA2900/2910/2920/2930)](https://www.skintellixservice.com/web/easy/easyMain.do?tabIndex=0&subIndex=0&selectedPrdCd=04&selectedSubPrdCd=DWA&inputFaqId=FAQ210104033077) | `getFaqList.do` 응답 JSON의 제목·본문. 화면 주소는 HTTP 200 확인 | 「전원 코드를 콘센트에서 분리한 뒤 1~2일 지나고 다시 연결하여 사용해 주세요」 (갱신 20261028) |
| [［식기세척기］ ［E4］ 표시가 떠요 (DWA19R)](https://www.skintellixservice.com/web/easy/easyMain.do?tabIndex=0&subIndex=0&selectedPrdCd=04&selectedSubPrdCd=DWA&inputFaqId=FAQ261028039822) | `getFaqList.do` 응답 JSON의 제목·본문. 화면 주소는 HTTP 200 확인 | 「전원코드를 분리한 뒤 하루 지나서 전원 재인가후 가동해 주세요」 (갱신 20261028) |
| [터치온 식기세척기 DWA-81 계열 설명서 자가 진단하기](https://m.manual.skmagic.com/2019/model/DWA/DWA81R0D00SL/Manual.htm) | HTML 본문과 표시 그림 4장(E2, E3, F1~F9, tS·tO)을 눈으로 확인 | F1~F9 「기능 이상입니다. 전원을 끄고 전원 플러그를 콘센트에서 빼주세요」. E4 그림은 찾지 못했다 |
| [삼성 건조기 DV17A9720·DV17A9740 설명서 81쪽](https://downloadcenter.samsung.com/content/UM/202504/20250401094234705/WM0013_IB_DV8700TK_DV19A9740_KO_250313.pdf) | PDF 81쪽 텍스트 추출 | TC5 「압축기 온도 센서 문제」 「2 ~ 3 분간 기다려 주세요」 「전원을 켜고 다시 시작하세요」 |
| [하이얼 에어컨 HSU06·CTH06 계열 설명서 28쪽](https://www.haier.co.kr/include/download.asp?file_name=HSU06_Series__CTH06_Series_%EC%82%AC%EC%9A%A9%EC%84%A4%EB%AA%85%EC%84%9C_20240221.pdf&file_full_name=00000002312024000262_file1.pdf&folder=0000000231) | 이미지 PDF의 인쇄 28쪽(PDF 15쪽)을 렌더해 눈으로 확인 | 「외부 온도가 0℃ 미만일 경우 Display 창에 "F25"가 표시될 수 있습니다. 장치를 10초간 껐다가 다시 시작해 주세요」 |
| [LG 냉장고 T873MEE111 설명서 15쪽 고장 감지 기능](https://gscs-b2c.lge.com/open/downloadFile?fileId=a8sdGu0vrerKMqWmu5nkQ) | PDF 15쪽 텍스트 추출 | 「전원을 끄지 말고 바로 LG전자 서비스 센터(1544-7777)로 연락하여 수리 기사와 통화하세요」 |
| [LG 냉장고 S834MWW1D 설명서 15쪽 고장 감지 기능](https://gscs-b2c.lge.com/open/downloadFile?fileId=pYFpi7CzmmgetzthPkurQ) | PDF 15쪽 텍스트 추출 | 「전원을 끄지 말고 바로 LG전자 서비스 센터(1544-7777)로 연락하여 수리 기사와 통화하세요」 |
| [LG 냉장고의 오류 코드 해결 방법 (2026.10.19)](https://www.lge.co.kr/support/solutions-20155399741079) | curl로 받은 페이지 본문 | 「냉장고의 전원 플러그를 벽면 콘센트에서 뽑으세요. 5분 정도 기다려 주세요」, FAQ 「문을 최소 12시간 동안 열어 두십시오」 |
| [［LG 냉장고］ 에러코드 유형 (2026.01.06)](https://www.lge.co.kr/support/solutions-20153810464793) | curl로 받은 페이지 본문 | 「최소 8시간 이상을 기다리면 얼음(성에)이 녹게 됩니다」 |
| [LG 냉장고 ER FF, ER rF 에러코드 원인과 해결 방법 (2026.07.08)](https://www.lge.co.kr/support/solutions-20153004152841) | curl로 받은 페이지 본문 | 「최소 24시간 이상 기다려 얼음(성에)을 녹여주세요」 |

## kiturami-codes-by-product

| 문서 | 확인 방법 | 핵심 인용 |
| --- | --- | --- |
| [거꾸로 저녹스 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/348) | curl로 받은 HTML 표의 행 | 04 / 05 / 14 / 34 행 「보일러내 센서부에 이상이 생긴 경우 입니다. 보일러 가동을 중단하고 반드시 지역 대리점 또는 A/S센터에 연락하여 조치를 받으세요. 04 수온센서 이상 05 과열센서 이상 14 출탕센서 이상 34 환수센서 이상」 |
| [거꾸로 NEW콘덴싱 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/349) | curl로 받은 HTML 표의 행 | 98 행 「배기과열안전장치 또는 지진감지센서가 작동된 상태입니다.」 |
| [저녹스 AST 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/350) | curl로 받은 HTML 표의 행 | 96 / 99 행 「온도센서 또는 과열 안전장치가 작동된 경우로 보일러 난방수 온도가 너무 높아 안전을 위하여 보일러 가동을 정지시킨 상태입니다. 이때는 순환펌프가 가동되면서 보일러 난방수 온도를 낮춰줍니다. (난방필터의 이물질 확인을 부탁드립니다.) 선택사양중 지진감지…」 |
| [거꾸로 콘덴싱 보일러 자가진단매뉴얼](https://krb.co.kr/self/351) | curl로 받은 HTML 표의 행 | 98 행 「버너및 배기과열안전장치 또는 지진감지센서가 작동된 상태입니다.」 |
| [4번 타는 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/352) | curl로 받은 HTML 표의 행 | 34 행 「보일러내 직수 센서부에 이상이 생긴 경우 입니다. "06", "07" 차단이 동시에 일어난 경우 입니다. 보일러 가동을 중단하고 반드시 지역 대리점 또는 A/S센터에 연락하여 조치를 받으세요 응축 수 트랩 내부가 이물질에 의해 막히거나, 응축 수 배출…」 |
| [4번타는 가스보일러 ECO 자가진단매뉴얼](https://krb.co.kr/self/354) | curl로 받은 HTML 표의 행 | 96 행 「과열안전장치가 작동된 경우로 보일러 난방수 온도가 너무 높아 안전을 위하여 보일러 가동을 정지시킨 상태 입니다. 이때는 순환펌프가 가동되면서 보일러 난방수 온도를 낮춰 줍니다. 지진 감지 센서가 작동된 상태입니다. (지진 발생 시 작동) 계속 해제가 …」 |
| [트윈알파 N 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/355) | curl로 받은 HTML 표의 행 | 04 / 14 / 24 / 34 행 「보일러내 수온 센서부에 이상이 생긴 경우 입니다. 보일러 가동을 중단하고 반드시 지역 대리점 또는 A/S센터에 연락하여 조치를 받으세요.」 |
| [트윈알파 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/356) | curl로 받은 HTML 표의 행 | 96 행 「과열안전장치가 작동된 경우로 보일러 난방수 온도가 너무 높아 안전을 위하여 보일러 가동을 정지시킨 상태 입니다. 이때는 순환펌프가 가동되면서 보일러 난방수 온도를 낮춰 줍니다. 지진감지센서가 작동된 상태입니다. (지진발생시 작동) 계속 해제가 안되면 …」 |
| [거꾸로 하이핀 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/358) | curl로 받은 HTML 표의 행 | 98 행 「버너과열안전장치 또는 지진감지센서가 작동된 상태 입니다.」 |
| [거꾸로IN 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/359) | curl로 받은 HTML 표의 행 | 95 / 98 행 「보일러 내에 물이 부족할 경우 표시되는 기능입니다. 물이 부족할시 자동으로 급수가 되며 보충이 완료되면 보일러가 정상 가동 됩니다. (직수배관 밸브가 닫혀 있는지 확인) 계속 해제가 안되고 물이 보충되지 않으면 지역 대리점 또는 A/S 센터에 연락하여…」 |
| [거꾸로IIHi 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/360) | curl로 받은 HTML 표의 행 | 95 / 98 행 「보일러 내에 물이 부족할 경우 표시되는 기능입니다. 물이 부족할시 자동으로 급수가 되며 보충이 완료되면 보일러가 정상 가동 됩니다. (직수배관 밸브가 닫혀 있는지 확인) 계속 해제가 안되고 물이 보충되지 않으면 지역 대리점 또는 A/S 센터에 연락하여…」 |
| [바닥형 거꾸로타는 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/361) | curl로 받은 HTML 표의 행 | 05 행 「과열 센서가 단선 되었을 때 또는 지진감지 센서가 작동된 상태입니다. (지진발생시 작동) 풍압 S/W가 작동되는 경우입니다. 연통에 풍압증가시 발생될 수 있습니다. 계속 해제가 안되면 지역 대리점 또는 A/S센터에 여낙하여 조치를 받으세요 (1588-9000)」 |
| [가스보일러 고급빌라형 자가진단매뉴얼](https://krb.co.kr/self/362) | curl로 받은 HTML 표의 행 | 05 행 「과열 센서가 단선 되었을 때 또는 지진감지 센서가 작동된 상태입니다. (지진발생시 작동) 풍압 S/W가 작동되는 경우입니다. 연통에 풍압증가시 발생될 수 있습니다. 계속 해제가 안되면 지역 대리점 또는 A/S센터에 여낙하여 조치를 받으세요 (1588-9000)」 |
| [거꾸로 IoT 콘덴싱 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/10762) | curl로 받은 HTML 표의 행 | 98 행 「과열 안전장치가 작동된 경우입니다. 에러코드 현상이 지속되면, 보일러 가동을 중단하고 반드시 ☎ 1588-9000으로 연락하여 서비스를 받으시기 바랍니다.」 |
| [거꾸로 IN L10 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/26588) | curl로 받은 HTML 표의 행 | E294 행 「보일러 내의 난방수가 부족할 경우 보일러를 정지시키고 실내온도조절기에 에러코드를 표시합니다. 전원코드를 뺐다가 다시 작동시키세요. 에러코드 현상이 지속되고 난방수 물보충이 되지 않으면 1588-9000으로 연락하여 서비스를 받으세요.」 |
| [트윈알파 eco L11 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/26589) | curl로 받은 HTML 표의 행 | E294 행 「보일러 내의 난방수가 부족할 경우 보일러를 정지시키고 실내 온도 조절기에 에러코드를 표시합니다. 보일러 전원코드를 뺐다가 다시 작동시키세요. 에러코드 현상이 지속되고 난방수 물보충이 되지 않으면 1588-9000으로 연락하여 서비스를 받으세요.」 |
| [빌라형 거꾸로 콘덴싱 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/26590) | curl로 받은 HTML 표의 행 | 94 행 「저수위 가연속 5분이상시 일어날수 있는 에러코드입니다. 단수가 되었는지 확인해 주세요. 단수가 해제되어 있는데도 에러코드 현상이 지속되면 1588-9000으로 연락하여 서비스를 받으세요.」 |
| [거꾸로 콘덴싱 프리미엄 가스보일러 자가진단매뉴얼](https://krb.co.kr/self/26591) | curl로 받은 HTML 표의 행 | 05 행 「과열 센서가 단선 또는 단락되었을 때 일어나는 에러코드입니다. 계속 해제가 안된다면 반드시 1588-9000으로 연락하여 서비스를 받으세요.」 |
| [거꾸로 NEW 콘덴싱 P10 보일러 자가진단매뉴얼](https://krb.co.kr/self/26605) | curl로 받은 HTML 표의 행 | E622 행 「응축수트랩 내부가 이물질에 의하여 막히거나, 응축수 배출이 원활히 이루어지지 않을때 발생합니다 응축수가원활하게 배출되는지 응축수 배출구를 확인하세요. 자가조치 후에도 에러코드 현상이 지속되면 보일러 가동을 중단하고 1588-9000으로 연락하여 서비스를 받으세요.」 |
| [거꾸로 NEW 콘덴싱 L10 보일러 자가진단매뉴얼](https://krb.co.kr/self/26609) | curl로 받은 HTML 표의 행 | E107 / E622 행 「연통이 막히거나 응축수트랩의 이물질등으로 배출이 원활히 이루어지지 않을때 발생합니다. 급배기통 설치 상태 이상유무(찌그러짐,막힘)를 확인하세요. 응축수가 원활하게 배출되는지 응축수 배출구를 확인하세요. 에러코드 현상이 지속되면 1588-9000으로 연…」 |
| [거꾸로 ECO 콘덴싱 L20 보일러 자가진단매뉴얼](https://krb.co.kr/self/26612) | curl로 받은 HTML 표의 행 | E107 / E622 행 「보일러 내송풍기 회전수 이상일 때 일어나는 에러코드입니다. 보일러 가동을 중단하여 주세요. 응축수가 원활하게 배출되는지 응축수 배출구를 확인하세요. 에러코드 현상이 지속되면 1588-9000으로 연락하여 서비스를 받으세요.」 |
| [거꾸로 ECO 콘덴싱 S20 보일러 자가진단매뉴얼](https://krb.co.kr/self/26614) | curl로 받은 HTML 표의 행 | E107 / E622 행 「보일러 내송풍기 회전수 이상일 때 일어나는 에러코드입니다. 보일러 가동을 중단하여 주세요. 에러코드 현상이 지속되면 1588-9000으로 연락하여 서비스를 받으세요.」 |
| [거꾸로 ECO 콘덴싱 보일러 자가진단매뉴얼](https://krb.co.kr/self/26615) | curl로 받은 HTML 표의 행 | E622 행 「응축수 트랩내부가 이물질에 의하여 막히거나,응축수배출이 원활히 이루어지지 않을때 발생합니다. 응축수가 원활하게 배출되는지 응축수 배출구를 확인하세요. 자가조치 후에도 에러코드 현상이 지속되면 보일러 가동을 중단하고 1588-9000으로 연락하여 서비스를 받으세요.」 |

## dishwasher-codes-cuckoo-skmagic

| 문서 | 확인 방법 | 핵심 인용 |
| --- | --- | --- |
| [쿠쿠 식기세척기 CDW-A0611T 설명서 25쪽 에러코드 발생시 대처방법](https://cdn.cuckoo.co.kr/upload_cuckoo/_bo_rep/manual/200424%3Dz0383-0082a0%20rev.1_cdw-a0611t.pdf) | PDF 25쪽을 렌더해 눈으로 확인 | E3 히터점검 「전원을 껐다 켜서 다시 시작해 보십시오」, E4 「누수 및 기능점검」. E2 행은 찾지 못했다 |
| [쿠쿠 식기세척기 CDW-CS0610T 설명서 26쪽 에러코드 발생시 대처방법](https://cdn.cuckoo.co.kr/upload_cuckoo/_bo_rep/manual/file_81c59aac-9db5-4986-99d1-bb7727c8bacd.pdf) | PDF 26쪽을 렌더해 눈으로 확인 | E2 「히터 저온 점검」, E4 「누수 점검」 |
| [쿠쿠 식기세척기 CDW-BD0610T·BD0620T 설명서 25쪽 에러코드 발생시 대처방법](https://cdn.cuckoo.co.kr/upload_cuckoo/_bo_rep/manual/file_510811c7-6e60-4e0a-a8a8-a02cc66427cd.pdf) | PDF 25쪽을 렌더해 눈으로 확인 | E2 「히터 저온 점검」, E4 「누수 점검」 |
| [쿠쿠 식기세척기 CDW-BS0310T 설명서 26쪽 에러코드 발생시 대처방법](https://cdn.cuckoo.co.kr/upload_cuckoo/_bo_rep/manual/file_1485a9e8-af7f-4595-9393-99e30f350a22.pdf) | PDF 26쪽을 렌더해 눈으로 확인 | 「E2, E3 히터 점검」, E4 「작동음이 끝나면 전원을 끄고 전원플러그를 콘센트에서 빼 주십시오」, E14 「세제 오사용」 |
| [［식기세척기］ ［E4］ 표시가 떠요 (DWA16 클림 계열, DWA12인용)](https://www.skintellixservice.com/web/easy/easyMain.do?tabIndex=0&subIndex=0&selectedPrdCd=04&selectedSubPrdCd=DWA&inputFaqId=FAQ261028039824) | `getFaqList.do` 응답 JSON의 제목·본문. 화면 주소는 HTTP 200 확인 | 「급수시 60℃ 이상의 높은 온도의 온수를 사용 했을 경우 발생됩니다」 (갱신 20261028) |
| [［식기세척기］ ［E1］ ［E4］ 표시가 떠요 (DWA2820, DWA2810, DWA2800)](https://www.skintellixservice.com/web/easy/easyMain.do?tabIndex=0&subIndex=0&selectedPrdCd=04&selectedSubPrdCd=DWA&inputFaqId=FAQ261028039815) | `getFaqList.do` 응답 JSON의 제목·본문. 화면 주소는 HTTP 200 확인 | 「이때 추가로 물을 부었을때 물이 넘치거나 E4에러 발생과 동시 작동이 되지 않습니다」 (갱신 20261028) |
| [［식기세척기］ ［E1］ 표시가 떠요](https://www.skintellixservice.com/web/easy/easyMain.do?tabIndex=0&subIndex=0&selectedPrdCd=04&selectedSubPrdCd=DWA&inputFaqId=FAQ210104033067) | `getFaqList.do` 응답 JSON의 제목·본문. 화면 주소는 HTTP 200 확인 | 「급수 이상으로 발생되는 에러 표시입니다」 (갱신 20261028) |
| [［식기세척기］ 배수가 안돼요](https://www.skintellixservice.com/web/easy/easyMain.do?tabIndex=0&subIndex=0&selectedPrdCd=04&selectedSubPrdCd=DWA&inputFaqId=FAQ210104033016) | `getFaqList.do` 응답 JSON의 제목·본문. 화면 주소는 HTTP 200 확인 | 「거름망이 음식물로 막혀 배수가 어려울수 있으므로」 (갱신 20261019) |
| [［식기세척기］ ［E6］ 표시가 떠요 (DWA2900/2910/2920/2930)](https://www.skintellixservice.com/web/easy/easyMain.do?tabIndex=0&subIndex=0&selectedPrdCd=04&selectedSubPrdCd=DWA&inputFaqId=FAQ220420036662) | `getFaqList.do` 응답 JSON의 제목·본문. 화면 주소는 HTTP 200 확인 | 「[E3], [E7] 문구로 표시되기도 합니다」 (갱신 20261019) |
| [［식기세척기］ ［E7］ 표시가 떠요 (DWA2900/2910/2920/2930)](https://www.skintellixservice.com/web/easy/easyMain.do?tabIndex=0&subIndex=0&selectedPrdCd=04&selectedSubPrdCd=DWA&inputFaqId=FAQ220420036663) | `getFaqList.do` 응답 JSON의 제목·본문. 화면 주소는 HTTP 200 확인 | 「[E3], [E6] 문구로 표시되기도 합니다」 (갱신 20261019) |
| [［식기세척기］ ［F3, F5］ 표시가 떠요](https://www.skintellixservice.com/web/easy/easyMain.do?tabIndex=0&subIndex=0&selectedPrdCd=04&selectedSubPrdCd=DWA&inputFaqId=FAQ210104033078) | `getFaqList.do` 응답 JSON의 제목·본문. 화면 주소는 HTTP 200 확인 | 「제품 내부의 많은 거품으로 인해 발생되는 거품과다 에러 표시입니다」 (갱신 20261019) |

## 열었지만 글의 출처로 쓰지 않은 문서

- [［식기세척기］ ［EN］ 표시가 떠요](https://www.skintellixservice.com/web/easy/easyMain.do?tabIndex=0&subIndex=0&selectedPrdCd=04&selectedSubPrdCd=DWA&inputFaqId=FAQ210104033074): 「표시창에 [EN]이 뜨는경우는 작동완료를 나타나는 표시 입니다」
- [［식기세척기］ ［E5］ 표시가 떠요](https://www.skintellixservice.com/web/easy/easyMain.do?tabIndex=0&subIndex=0&selectedPrdCd=04&selectedSubPrdCd=DWA&inputFaqId=FAQ220216036502): 「제품 하부에서 누수가 감지된 경우 발생하는 표시입니다」
- [［식기세척기］ ［ts］ , ［to］ 표시가 떠요](https://www.skintellixservice.com/web/easy/easyMain.do?tabIndex=0&subIndex=0&selectedPrdCd=04&selectedSubPrdCd=DWA&inputFaqId=FAQ210104033089): 「온도 감지 이상으로 발생되는 에러 표시입니다」
- [［정수기］ 정수기 에러 종류와 조치 방법 (FLS, oPn, FLO, F01, F11, F41)](https://www.skintellixservice.com/web/easy/easyMain.do?tabIndex=0&subIndex=0&selectedPrdCd=01&selectedSubPrdCd=WPU&inputFaqId=FAQ260907039642): 「WPUIAC425, WPUIAC506, WPUIAC606 모델에서만 표시된 에러가 발생합니다」. 표 이미지는 오늘 다시 열지 않았다.
- [［LG 냉장고 에러코드］ 표시창에 ［ER(E) CF］ 문구가 떠요](https://www.lge.co.kr/support/solutions-20153004125968): 「기계실 팬 모터이상 에러코드로 전문 서비스매니저의 제품 점검이 필요합니다」
- [LG 냉장고 F dH, r dH 에러코드 원인과 해결 방법](https://www.lge.co.kr/support/solutions-20153004158622): 「최소 24시간 이상 기다려 얼음(성에)을 녹여주세요」

## 열지 못한 문서

- 삼성전자서비스 solution/39779, 1482712, 1481874: 502 「홈페이지 시스템 점검 안내」. 그래서 삼성 에어컨 코드를 글에서 뺐다.
- 쿠쿠 A0611T 설명서의 www.cuckoo.co.kr 주소: curl에 403. 같은 파일명의 cdn.cuckoo.co.kr 주소로 받았다.

## 기존 글 6편 교차 검수 (2026-12-27)

- 대상: `fridge-monthly-kwh-measurement`, `dehumidifier-liters-measurement`, `air-purifier-area-numbers`, `robot-vacuum-suction-numbers`, `dishwasher-water-per-person`, `samsung-washer-check-codes`
- 다시 열어 값을 대조한 원문: 한국에너지공단 상세 페이지 9건(냉장고 4, 제습기 1, 공기청정기 4), 삼성전자·LG전자 냉장고 사양 4건, LG R5, 로보락 2건, 삼성 제트봇 국내·스페인 페이지와 국내 설명서, 위닉스 DN2 설명서, SK매직·쿠쿠 식기세척기 설명서, WF24·WD25·DV17 설명서, 소비자24 2건, 운용규정 별표 1 PDF, 샤오미 한국어 제품 페이지와 사양 탭.
- 삼성전자서비스 solution/1571074, 1489265, 1489272, 1488876, 1490485, 1491447, 1491460, 1491469, 1491476: 9건 모두 502. 재확인하지 못했으므로 공통 코드표, 급수·배수·쏠림·문열림·누수감지 안내는 글 상단의 2026-09-02·10-08 확인 기록과 [HC·FC 발췌](../../content-value-2026-10-08/pass3/sources/laundry-svc-hc-fc.txt)로만 대조했다. 점검이 끝나면 다시 열어야 한다.
- 다나와 pcode=7039534: 403. 제습기 물통 6.0L와 21평은 2026-10-08 확인값이다.
- 냉장고 등급지표 R 네 값은 상세 페이지에 없다. 신고확인서 [2026-10-08 발췌](../../content-value-2026-10-08/pass3/sources/fridge-kea-certificates.txt)로 대조했다.
- 공기청정기 등급 경계(2등급 R 0.67 이하)는 현행 고시 기준이다. 2021년에 시험을 마친 3등급 신고 세 건에 당시 적용된 경계는 확인하지 못했다.

## 교차 검수 반영 (2026-12-27)

검수문 `docs/adsense-2026-12-27/debate/review-new-posts.md`의 지적을 원문과 다시 대조하면서 새로 확인한 근거다. 귀뚜라미 설명서는 다운로드센터에서 PDF를 받아 쪽을 이미지로 렌더해 읽었다.

| 문서 | 확인 방법 | 원문 |
|---|---|---|
| [귀뚜라미 제품 설명서 목록](https://krb.co.kr/index.php?mid=download&category=7164&page=2) 거꾸로 IN AD(file_srl 14141) | 28쪽 렌더 | 「E1 10 배풍기 회전수 낮은 경우」, 「E2 05 과열센서 이상」. 자가진단 192의 10은 센서부 이상이라 서로 다르다 |
| 같은 목록, 4번 타는(file_srl 14107) | 29쪽 렌더 | 96 「지진감지센서가 작동된 상태입니다. (지진발생시 작동)」 |
| 같은 목록, AST 콘덴싱(file_srl 19621) | 25쪽 렌더 | E294 「전원코드를 뺐다가 다시 작동시키세요」 |
| LG T873MEE111·S834MWW1D 설명서(위와 같은 PDF) | 6쪽 텍스트 | 「이상한 소리나 냄새 또는 연기가 나면 즉시 전원 플러그를 빼거나 차단기를 내린 후」 연락 |
| 삼성 DV17A9720·DV17A9740 설명서(위와 같은 PDF) | 6쪽 텍스트 | 이상한 소리·냄새·연기가 나면 즉시 전원 차단 후 연락 |
| 쿠쿠 CDW-CS0620T 설명서(위와 같은 PDF) | 4·5쪽 렌더 | 4쪽 플러그를 꽂거나 뺄 때 「손의 물기를 반드시 제거한 후」, 5쪽 이상한 소리·냄새·연기가 나면 「즉시 전원 플러그를 뽑고」 문의 |
| 하이얼 HSU06·CTH06 설명서(위와 같은 PDF) | 표지 렌더 | 「HSU06 series/HSU08 series, CTH06 series/CTH08 series」 |
| 나비엔 guide/306 | 페이지 본문 | 가스레인지 사용 여부로 확인 순서를 나눔, 봉인된 계량기 밸브는 가스공급업체를 통해 조치 |

살림랩 기준으로 표시한 문장: 손과 전원 주변이 말랐을 때만 플러그·차단기를 만질 것, 97·E297에서 바로 연락할 것, 재시작은 한 번만 할 것, 하이얼 F25가 0℃ 이상이면 문의할 것, DWA2800 계열을 직접 기울이지 말 것.

## SK매직 FAQ 번호 전수 확인

- 모집단: `src/`에서 `FAQ[0-9]{12}`로 찾은 번호 12개(교체 전 기준, 새 글과 주석 포함). 교체로 들어온 033016과 새 글에 추가한 036662·036663도 확인했다.
- 틀린 번호는 1개였다. `actions/skmagic.ts` E3의 FAQ210104033074가 2026-10-29에 「［EN］ 표시가 떠요」로 바뀌어 FAQ210104033016 「배수가 안돼요」로 교체했다. 이 FAQ는 E3와 거름망 청소를 함께 적고, 연결 제품코드에 DWA81R0D00~02가 있다.
- 남은 문제: `appliances/skmagic.ts:65`는 FAQ가 DWA2800·2810·2820의 E3도 온도 감지 이상으로 안내한다고 적는다. 현재 식기세척기 FAQ 157건에서 확인한 것은 DWA2900 계열(036662·036663)뿐이고, DWA2800 계열은 찾지 못했다. 고치지 않았다.
