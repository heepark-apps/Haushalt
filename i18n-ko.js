/* Übersetzung der Oberfläche ins Koreanische (Standard). Deutsch: in "Mehr → Sprache" umschalten. */
(function(){
var LANG="ko";try{LANG=localStorage.getItem("haushalt.lang")||"ko"}catch(e){}
window.HH_LANG=LANG;if(LANG!=="ko")return;
document.documentElement.lang="ko";
var MON={Januar:1,Februar:2,"März":3,April:4,Mai:5,Juni:6,Juli:7,August:8,September:9,Oktober:10,November:11,Dezember:12};
var MONS={Jan:1,Feb:2,"Mär":3,Apr:4,Mai:5,Jun:6,Jul:7,Aug:8,Sep:9,Okt:10,Nov:11,Dez:12};
var WD={Mo:"월",Di:"화",Mi:"수",Do:"목",Fr:"금",Sa:"토",So:"일"};
var MRE="(Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember)";
function mk(n){return MON[n]+"월"}
var D={
// Jahresziele
"Jahresziele & Plan":"올해의 목표·계획","Ziele setzen und, wenn du magst, als Karte teilen":"목표를 세우고, 원하면 카드로 공유하기","Wochen-Check":"주간 성과 체크","Wie lief deine Woche? Eintragen, Budget und Sparen im Blick":"이번 주 기록, 예산, 저축을 목표와 비교하기","Vorherige Woche":"이전 주","Nächste Woche":"다음 주","Vorheriges Jahr":"이전 해","Nächstes Jahr":"다음 해",
// Kategorien
"Meine Kategorien":"내 카테고리","Auswählen, was du brauchst, und eigene anlegen":"필요한 항목을 고르고, 직접 만들기",
"Kita & Schule":"어린이집·학교 (Kita)","Haustier":"반려동물","Studium & Sprachkurs":"학업·어학원","Auto":"자동차","Spenden":"기부 (Spenden)","Geld an die Familie":"가족에게 송금","Arbeitsmittel & Fachliteratur":"업무 용품·전문 서적 (Arbeitsmittel)","Kindergeld":"아동 수당 (Kindergeld)","Elterngeld":"부모 수당 (Elterngeld)","BAföG & Stipendium":"BAföG·장학금","Rente":"연금 (Rente)","Mieteinnahmen":"임대 수입 (Mieteinnahmen)",
"Steuer: Kinderbetreuung kann in der Anlage Kind zählen. Rechnung und Überweisung aufheben.":"세금: 보육비는 Anlage Kind에서 공제될 수 있어요. 청구서와 이체 기록을 보관하세요.",
"Steuer: Ausbildung oder Weiterbildung kann als Sonderausgabe oder Werbungskosten zählen. Belege aufheben.":"세금: 학업·직업 교육비는 Sonderausgaben 또는 Werbungskosten이 될 수 있어요. 영수증을 보관하세요.",
"Steuer: Anlage Sonderausgaben. Spendenbescheinigung aufheben.":"세금: Anlage Sonderausgaben. 기부금 영수증(Spendenbescheinigung)을 보관하세요.",
"Kindergeld ist steuerfrei, wird aber in der Anlage Kind angegeben.":"Kindergeld는 비과세지만 Anlage Kind에 적어요.",
"Elterngeld ist steuerfrei, kann aber den Steuersatz erhöhen (Progressionsvorbehalt). Bescheinigung aufheben.":"Elterngeld는 비과세지만 세율을 높일 수 있어요 (Progressionsvorbehalt). 증명서를 보관하세요.",
"Steuer: Anlage R. Rentenbescheid aufheben.":"세금: Anlage R. 연금 통지서(Rentenbescheid)를 보관하세요.",
"Steuer: Anlage V (Vermietung und Verpachtung).":"세금: Anlage V (임대 소득).",
"Eigene Kategorie, für die Steuererklärung vorgemerkt. Belege aufheben.":"직접 만든 카테고리예요. 세금 신고용으로 표시해 두었어요. 영수증을 보관하세요.",
// Kopf, Navigation
"Haushaltsbuch":"가계부","Ausgaben diesen Monat":"이번 달 지출","Vorheriger Monat":"이전 달","Nächster Monat":"다음 달","Bereiche":"메뉴",
"Eintragen":"입력","Monat":"월별","Jahr":"연간","Mehr":"더보기","‹ Mehr":"‹ 더보기",
// Eingabe
"Ausgabe eintragen":"지출 입력","Einnahme eintragen":"수입 입력","Sparen & Investieren eintragen":"저축·투자 입력",
"Ausgabe bearbeiten":"지출 수정","Einnahme bearbeiten":"수입 수정","Sparen & Investieren bearbeiten":"저축·투자 수정",
"Ausgabe":"지출","Einnahme":"수입","Sparen & Investieren":"저축·투자","Sparen":"저축","Art":"종류",
"Gemerkt · antippen zum Eintragen":"저장해 둔 항목 · 누르면 바로 입력","Wo / wofür?":"어디서 / 무엇에?","Kategorie":"카테고리",
"Datum":"날짜","Heute":"오늘","Gestern":"어제","Zahlung":"결제 수단","Zahlungsart":"결제 수단","Karte":"카드","Bar":"현금","Überweisung":"계좌이체",
"Über PayPal, Gebühr abziehen":"PayPal로 받음, 수수료 빼기","Auf dem Konto angekommen":"실제로 들어온 금액","Oben den Bruttobetrag eintragen, hier was wirklich ankam.":"위에는 총액(Brutto)을, 여기에는 실제로 들어온 금액을 적으세요.",
"Fix · kommt jeden Monat wieder":"고정 · 매달 반복","Fix · kommt jeden Monat wieder (alle unter Mehr › Fixposten)":"Fix (고정) · 매달 반복 (모아 보기: 더보기 › 고정 항목)","Fixposten":"고정 항목 (Fix)","Miete, Versicherungen, Abos: alles, was jeden Monat kommt":"월세, 보험, 구독 등 매달 나가고 들어오는 것","Fixe Einnahmen":"고정 수입","Fixe Ausgaben":"고정 지출","Fix gespart":"고정 저축","Bleibt nach Fixposten":"고정 항목 뒤 남는 돈","In diesem Monat noch keine Fixposten.":"이번 달 고정 항목이 아직 없어요.","+ Neuer Fixposten":"+ 고정 항목 추가","Andere Einträge in diesem Monat":"이번 달 다른 항목","Tippe auf Fix, um einen Eintrag hierher zu holen.":"Fix를 누르면 고정 항목으로 옮겨져요.","Fixposten haben kein Datum und zählen nicht im Tagesdiagramm. Eintrag antippen zum Ändern.":"고정 항목은 날짜가 없고 일별 그래프에 들어가지 않아요. 항목을 누르면 고칠 수 있어요.","alle ›":"모두 보기 ›","Speichern":"저장","☆ Merken":"☆ 기억하기","Als Vorlage merken":"자주 쓰는 항목으로 저장","Abbrechen":"취소","Löschen":"삭제","Änderung speichern":"수정 저장",
"Gespeichert auf diesem Gerät.":"이 기기에 저장됨.","Betrag in Euro":"금액 (유로)","Gutschrift in Euro":"입금액 (유로)",
"z. B. Rewe, Café":"예: Rewe, 카페","z. B. Pullover-Klasse":"예: 스웨터 클래스","z. B. Parkplatz":"예: 주차장","z. B. Mietrecht":"예: 임대차 (Mietrecht)","Mietrecht":"임대차 (Mietrecht)","Arbeitsrecht":"노동법 (Arbeitsrecht)","Visum & Aufenthalt":"비자·체류","z. B. Einkommensteuer-Nachzahlung":"예: 소득세 추가 납부","z. B. Einkommensteuer":"예: 소득세","z. B. Nachteilsausgleich":"예: Nachteilsausgleich","z. B. Dividende":"예: 배당",
"Welche Designclass?":"어떤 디자인 클래스?","Was genau?":"세부 항목","Welche Steuer?":"어떤 세금? (Steuerart)","Wofür?":"무엇에 대한 비용?","Was wurde zurückgezahlt?":"무엇을 돌려줬나요?",
"Vorlage eingesetzt. Datum prüfen und Speichern tippen.":"저장해 둔 항목을 넣었어요. 날짜를 확인하고 저장을 누르세요.","Erst Betrag oder Beschreibung eingeben.":"먼저 금액이나 내용을 입력하세요.",
"Bitte einen Betrag eingeben.":"금액을 입력해 주세요.","Bitte den Betrag eintragen, der auf dem Konto ankam (nicht mehr als brutto).":"실제로 계좌에 들어온 금액을 적어 주세요 (총액보다 클 수 없어요).","Gutschrift ist größer als der Bruttobetrag.":"입금액이 총액보다 커요.",
"Speicher voll. Bitte alte Einträge exportieren und löschen.":"저장 공간이 꽉 찼어요. 예전 기록을 내보낸 뒤 지워 주세요.","Speichern fehlgeschlagen. Bitte gleich noch einmal versuchen.":"저장하지 못했어요. 잠시 후 다시 해 주세요.","Löschen fehlgeschlagen.":"삭제하지 못했어요.","Löschen abgebrochen.":"삭제를 멈췄어요.","Übernehmen fehlgeschlagen.":"가져오지 못했어요.",
"Rückgängig":"되돌리기","Wirklich löschen? Nochmal tippen":"정말 지울까요? 한 번 더 누르세요","Wirklich alle Beispieleinträge löschen? Nochmal tippen":"예시 데이터를 모두 지울까요? 한 번 더 누르세요","löschen?":"지울까요?",
// Heute
"Heute noch nichts eingetragen.":"오늘은 아직 기록이 없어요.","Eintrag antippen zum Ändern, Papierkorb zum Löschen. Einnahmen und Sparen zählen nicht zu den Ausgaben. Alles bleibt nur auf diesem Gerät. Fixposten haben kein Datum, nur einen Monat, und lassen sich jeden Monat mit einem Klick übernehmen.":"항목을 누르면 수정, 휴지통을 누르면 삭제돼요. 수입과 저축은 지출에 포함되지 않아요. 모든 기록은 이 기기에만 저장돼요. 고정 항목은 날짜 없이 월 단위이고, 매달 한 번에 가져올 수 있어요.",
"Beispiel":"예시","ohne Angabe":"미지정",
// Monat
"Dieser Monat":"이번 달","Pro Tag":"일별","Einnahmen und Ausgaben pro Tag":"일별 수입과 지출","Ohne Fixposten. Tag antippen, um die Einträge zu sehen.":"고정 항목(Fixposten)은 빼고 보여줘요. 날짜를 누르면 그날 기록을 볼 수 있어요.","Monat antippen, um die Tage zu sehen.":"월을 누르면 일별로 볼 수 있어요.","Einnahmen":"수입","Ausgaben":"지출","Gespart & investiert":"저축·투자","Gespart":"저축","Übrig":"남은 돈","davon Fixkosten":"그중 고정비 (Fixkosten)","Variable Ausgaben":"변동 지출","Ausgaben zum Vormonat":"지난달 대비 지출",
"In diesem Monat noch keine Einträge.":"이번 달 기록이 아직 없어요.","Fix diesen Monat":"이번 달 고정 항목","Eintrag antippen, um Details (Beschreibung, Kategorie, Betrag) zu ändern.":"항목을 누르면 내용, 카테고리, 금액을 고칠 수 있어요.",
"Monatsbudget":"월 예산","Monatsbudget (ohne Fixkosten)":"월 예산 (고정비 제외)",
"Moki: Alles im grünen Bereich! Weiter so.":"Moki: 아주 잘하고 있어요! 이대로만 가요.","Moki: Wir sind gut dabei. Ein bisschen achtsam, dann passt es.":"Moki: 잘 가고 있어요. 조금만 신경 쓰면 딱 맞아요.","Moki: Etwas drüber? Macht nichts! Wir finden zusammen einen Weg.":"Moki: 조금 넘었어요? 괜찮아요! 같이 방법을 찾아봐요.",
// Jahr
"Ausgaben pro Monat (Ø)":"월평균 지출","Fixkosten im Jahr":"연간 고정비","Jahresanalyse":"연간 분석","Sparquote":"저축률","Fixkosten-Anteil":"고정비 비율","Ø Ausgaben pro Monat":"월평균 지출","Teuerster Monat":"지출이 가장 많은 달","Sparsamster Monat":"지출이 가장 적은 달",
"Designclass & Ravelry: Gewinn":"Designclass & Ravelry: 순이익 (Gewinn)","Unterhalt & Ausgleich (netto)":"Unterhalt & Ausgleich (최종)","Kapitalerträge":"자본 수익 (Kapitalerträge)","Wohin das Geld ging":"돈이 어디로 갔나","Größte Einzelausgaben":"가장 큰 지출",
"Achtung: In diesem Jahr sind noch Beispieldaten dabei. Die Analyse stimmt erst mit deinen echten Einträgen.":"참고: 올해 기록에 아직 예시 데이터가 섞여 있어요. 실제 기록으로 바뀌어야 분석이 정확해져요.",
"Für die Steuererklärung":"세금 신고용 (Steuererklärung)","Noch keine steuerrelevanten Einträge.":"아직 세금 관련 기록이 없어요.",
"Selbständig: Designclass & Ravelry":"자영업: Designclass & Ravelry (Selbständig)","Betriebseinnahmen (brutto)":"사업 수입 (Betriebseinnahmen, brutto)","Betriebsausgaben":"사업 경비 (Betriebsausgaben)","Gewinn vor Steuern":"세전 이익 (Gewinn)",
"Für Anlage S und Anlage EÜR. Gezählt werden nur Kategorien, die zur Selbständigkeit gehören.":"Anlage S와 Anlage EÜR용이에요. 자영업에 속하는 카테고리만 계산해요.","In diesem Jahr noch keine Einträge zur Selbständigkeit.":"올해 자영업 기록이 아직 없어요.","Selbständig (EÜR)":"자영업 (Selbständig, EÜR)","Selbständig: Gewinn":"자영업 순이익 (Gewinn)",
"Unterhalt & Nachteilsausgleich (Jahresabrechnung)":"Unterhalt & Nachteilsausgleich 연간 정산 (Jahresabrechnung)","Nachteilsausgleich erhalten":"받은 Nachteilsausgleich","− Rückzahlung Nachteilsausgleich":"− 돌려준 Nachteilsausgleich","= Nachteilsausgleich endgültig":"= 최종 Nachteilsausgleich","Unterhalt erhalten":"받은 Unterhalt","− Rückzahlung Unterhalt":"− 돌려준 Unterhalt","= Unterhalt endgültig":"= 최종 Unterhalt","Gesamt endgültig":"최종 합계",
"Mit der Anlage U des Unterhaltszahlers abgleichen: steuerlich zählt der Betrag, der dort angegeben ist.":"상대방의 Anlage U와 맞춰 보세요. 세금은 그곳에 적힌 금액으로 계산돼요.",
"Einnahmen, Ausgaben und Sparen pro Monat":"월별 수입, 지출, 저축",
// Steuerhinweise
"Steuer: Kranken- und Pflegeversicherung, Haftpflicht, Unfall usw. gehören in die Anlage Vorsorgeaufwand.":"세금: 건강·간병 보험, 책임 보험, 상해 보험 등은 Anlage Vorsorgeaufwand에 적어요.",
"Steuer: als Selbständige Betriebsausgaben (Anlage EÜR), als Angestellte Werbungskosten (Anlage N, Arbeitsmittel). Belege aufheben.":"세금: 자영업자는 사업 경비 (Anlage EÜR), 직장인은 Werbungskosten (Anlage N, Arbeitsmittel). 영수증을 보관하세요.",
"Steuer: Anlage SO, Unterhaltsleistungen (Realsplitting). Versteuert wird nur der Betrag, den der Zahlende per Anlage U absetzt.":"세금: Anlage SO, Unterhaltsleistungen (Realsplitting). 지급한 사람이 Anlage U로 공제한 금액만 과세돼요.",
"Ausgleich der Steuer-Nachteile aus dem Realsplitting. Gilt ebenfalls als Unterhaltsleistung; steuerlich zählt nur, was in Anlage U steht (Höchstbetrag).":"Realsplitting으로 생긴 세금 불이익을 보전해 주는 돈이에요. 이것도 Unterhaltsleistung으로 보며, 세금은 Anlage U에 적힌 금액(한도 있음)만 계산돼요.",
"Steuer: Anlage N (aus der Lohnsteuerbescheinigung).":"세금: Anlage N (Lohnsteuerbescheinigung 참고).","Steuer: Anlage S bzw. G und EÜR, ggf. Umsatzsteuer.":"세금: Anlage S 또는 G와 EÜR, 경우에 따라 부가가치세 (Umsatzsteuer).",
"Steuer: Betriebsausgabe in der Anlage EÜR (Gebühren).":"세금: Anlage EÜR의 사업 경비 (수수료).","Steuer: Betriebsausgabe in der Anlage EÜR (Gebühren). Kommt beim Stripe-Import automatisch mit.":"세금: Anlage EÜR의 사업 경비 (수수료). Stripe 가져오기 때 자동으로 들어가요.","Steuer: Betriebsausgabe in der Anlage EÜR (Gebühren). Wird automatisch aus Brutto minus Gutschrift berechnet.":"세금: Anlage EÜR의 사업 경비 (수수료). 총액에서 입금액을 빼서 자동 계산돼요.",
"Steuer: Einnahmen aus Musterverkauf, Anlage EÜR (Betriebseinnahmen). Ravelry-Gebühren separat als Ausgabe eintragen.":"세금: 도안 판매 수입, Anlage EÜR (Betriebseinnahmen). Ravelry 수수료는 따로 지출로 적으세요.",
"Steuer: Einnahmen aus selbständiger Arbeit (Designclass und Musterverkauf), Anlage S und Anlage EÜR. Gutschriften über PayPal landen hier.":"세금: 자영업 수입 (Designclass와 도안 판매), Anlage S와 Anlage EÜR. PayPal 입금이 여기로 들어와요.",
"Steuer: Einnahmen aus selbständiger Arbeit, Anlage S und Anlage EÜR (Betriebseinnahmen). Bitte die Klasse angeben.":"세금: 자영업 수입, Anlage S와 Anlage EÜR (Betriebseinnahmen). 클래스 이름을 적어 주세요.",
"Steuer: Unterhalt an Kinder in Ausbildung kann ggf. über Kindergeld/Kinderfreibetrag oder Anlage Unterhalt relevant sein. Überweisungen aufheben.":"세금: 학업 중인 자녀에게 준 돈은 Kindergeld/Kinderfreibetrag 또는 Anlage Unterhalt와 관련될 수 있어요. 송금 기록을 보관하세요.",
"Zinsen und Dividenden (z. B. Trade Republic). Steuer: meist über die Bank abgegolten (Sparerpauschbetrag 1.000 €); Anlage KAP nur bei Bedarf. Jahressteuerbescheinigung der Bank aufheben.":"이자와 배당 (예: Trade Republic). 세금: 대부분 은행에서 원천징수로 끝나요 (Sparerpauschbetrag 1.000 €). Anlage KAP은 필요할 때만. 은행의 Jahressteuerbescheinigung을 보관하세요.",
"Zurückgezahlter Nachteilsausgleich bzw. Unterhalt. Wird in der Jahresübersicht vom erhaltenen Betrag abgezogen.":"돌려준 Nachteilsausgleich 또는 Unterhalt예요. 연간 정산에서 받은 금액에서 빠져요.",
"Ob und wie das steuerlich zählt, bitte mit der Steuerberatung klären. Rechnung und Überweisung aufheben.":"세금 처리 여부는 세무 상담 (Steuerberatung)으로 확인하세요. 청구서와 송금 기록을 보관하세요.",
"Gezahlte Steuern (z. B. Einkommensteuer-Nachzahlung oder Vorauszahlung) für den Überblick. Umsatzsteuer-Zahlungen gehören als Selbständige in die EÜR; Steuerberatungskosten ggf. absetzbar.":"낸 세금 (예: 소득세 추가 납부, 예납) 기록용이에요. 자영업자의 부가가치세 납부는 EÜR에 들어가고, 세무 상담 비용은 공제될 수 있어요.",
"Erstattung vom Finanzamt. Ist keine Einnahme, die versteuert wird; nur zur Übersicht (Umsatzsteuer-Erstattungen gehören als Selbständige in die EÜR).":"Finanzamt에서 받은 환급이에요. 과세 소득이 아니며 기록용이에요 (자영업자의 부가가치세 환급은 EÜR에 들어가요).",
// Kategorien
"Supermarkt":"마트","Restaurant & Café":"외식·카페","Drogerie & Haushalt":"생활용품 (Drogerie)","Freizeit & Hobby":"여가·취미","Mobilität":"교통","Wohnen":"주거 (Wohnen)","Strom":"전기 (Strom)","Versicherungen":"보험 (Versicherungen)","Gesundheit & Apotheke":"건강·약국","Kleidung":"의류","Geschenke":"선물","Steuern":"세금 (Steuern)","Unterhalt-Rückzahlung":"Unterhalt 반환","Anwalt & Rechtskosten":"변호사·법률 비용","Familie & Kinder":"가족·자녀","Handy & Internet":"휴대폰·인터넷","Abos":"구독 (Abos)","Ravelry-Gebühr":"Ravelry 수수료","Stripe-Gebühr":"Stripe 수수료","PayPal-Gebühr":"PayPal 수수료","Materialkosten":"재료비 (Materialkosten)","Reisen":"여행","Sonstiges":"기타",
"Round-Up":"Round-Up (잔돈 투자)","Sparplan / ETF":"적립식 투자 (Sparplan / ETF)","Sparkonto / Tagesgeld":"예금 (Tagesgeld)","Altersvorsorge":"노후 대비 (Altersvorsorge)","Einmal investiert":"일시 투자",
"Designclass/Ravelry":"Designclass/Ravelry","Gehalt":"급여 (Gehalt)","Honorar / Selbständig":"사례비·자영업 (Honorar)","Steuererstattung":"세금 환급 (Steuererstattung)","Erstattungen":"환급·환불","Sonstige Einnahmen":"기타 수입",
"Miete":"월세 (Miete)","Parkplatz":"주차장","Nebenkosten":"관리비 (Nebenkosten)","Nebenkosten-Nachzahlung":"관리비 추가 정산 (Nachzahlung)","Gas":"가스","Rundfunkbeitrag":"방송 수신료 (Rundfunkbeitrag)","Reparatur":"수리","Einrichtung":"가구·인테리어",
"Einkommensteuer-Nachzahlung":"소득세 추가 납부 (ESt-Nachzahlung)","Einkommensteuer-Vorauszahlung":"소득세 예납 (ESt-Vorauszahlung)","Umsatzsteuer":"부가가치세 (Umsatzsteuer)","Kirchensteuer & Soli":"교회세·연대세 (Kirchensteuer & Soli)","Steuerberatung":"세무 상담 (Steuerberatung)","Sonstige Steuer":"기타 세금","Einkommensteuer":"소득세 (Einkommensteuer)","Sonstige":"기타",
"Scheidung":"이혼 (Scheidung)","Dividende":"배당","Zinsen":"이자",
// Mehr
"Kontoauszug importieren":"은행 내역 가져오기 (Kontoauszug)","PDF oder CSV von N26, Trade Republic, PayPal, Stripe":"N26, Trade Republic, PayPal, Stripe의 PDF 또는 CSV","Budget":"예산","Monatsbudget und Budgets pro Kategorie":"월 예산과 카테고리별 예산","Begrüßung, Ton & Vibration":"인사, 소리, 진동","Konten & Zuordnungen":"계좌와 자동 분류","Eigene Konten, gemerkte Kategorien":"내 계좌, 기억한 카테고리","Erinnerungen":"알림","Täglich, wöchentlich, monatlich im Kalender":"매일, 매주, 매달 캘린더 알림","Daten & Backup":"데이터와 백업","Sichern, laden, exportieren":"백업, 불러오기, 내보내기","Sprache":"언어","Koreanisch oder Deutsch":"한국어 또는 독일어","Sprache & Design · 언어":"언어 · 디자인 · Sprache","Koreanisch oder Deutsch · Design":"한국어 또는 독일어 · 디자인","Design":"디자인","Notizbuch":"공책","Klassisch":"기존 디자인","Minimal":"미니멀","Minimal verschönern":"미니멀 꾸미기","Hintergrund":"배경색","Akzentfarbe":"포인트 색","🎲 Überrasch mich":"🎲 아무거나 골라 줘","Zurücksetzen":"처음대로","Toll":"참","gemacht!":"잘했어요","Deutsch":"Deutsch (독일어)","Die App kann sich auf dem iPhone nicht selbst melden. Darum kommen die Erinnerungen über deinen Kalender: einmal hinzufügen, dann erinnert er dich automatisch. Ein Tipp auf den Link in der Erinnerung öffnet die App.":"이 앱은 iPhone에서 스스로 알림을 보낼 수 없어요. 그래서 알림은 캘린더로 와요. 한 번만 추가하면 자동으로 알려 주고, 알림 속 링크를 누르면 앱이 열려요.","Steuerbegriffe wie Anlage KAP, EÜR oder Finanzamt bleiben immer auf Deutsch, damit du sie in Elster wiederfindest.":"Anlage KAP, EÜR, Finanzamt 같은 세금 용어는 Elster에서 바로 찾을 수 있도록 항상 독일어로 둬요.",
"Erinnerungen von Moki":"Moki의 알림","Die App kann sich auf dem iPhone nicht selbst melden. Darum kommen die Erinnerungen über deinen Kalender: einmal hinzufügen, dann erinnert er dich automatisch.":"iPhone에서는 이 앱이 직접 알림을 보낼 수 없어요. 그래서 캘린더로 알려 줘요. 한 번만 추가하면 자동으로 알려 줘요.",
"Täglich um":"매일","Wöchentlich am":"매주","Monatlich am":"매달","Montag":"월요일","Dienstag":"화요일","Mittwoch":"수요일","Donnerstag":"목요일","Freitag":"금요일","Samstag":"토요일","Sonntag":"일요일","Zum Kalender hinzufügen":"캘린더에 추가","Klappt das nicht, diese Links in Safari öffnen:":"안 되면 Safari에서 이 링크를 여세요:","täglich 20:30":"매일 20:30","sonntags 19:00":"일요일 19:00","am 3. um 19:00":"매달 3일 19:00","Bitte mindestens eine Erinnerung auswählen.":"알림을 하나 이상 골라 주세요.",
"PDF-Kontoauszug oder CSV-Datei von N26, Trade Republic, PayPal oder Stripe wählen. Die Datei wird nur auf diesem Gerät gelesen. Die App erkennt das Format, schlägt Kategorien vor und markiert Einträge, die schon da sind.":"N26, Trade Republic, PayPal, Stripe의 PDF 은행 내역이나 CSV 파일을 고르세요. 파일은 이 기기 안에서만 읽어요. 앱이 형식을 알아보고 카테고리를 추천하며, 이미 있는 항목은 표시해요.",
"PDF oder CSV wählen":"PDF 또는 CSV 고르기","PDF wird gelesen …":"PDF를 읽는 중…","Das PDF konnte nicht gelesen werden.":"PDF를 읽지 못했어요.","Im PDF wurden keine Buchungen erkannt. Die CSV-Datei derselben Bank funktioniert meist zuverlässiger.":"PDF에서 거래 내역을 찾지 못했어요. 같은 은행의 CSV 파일이 보통 더 잘 돼요.","Die Datei ist leer oder keine CSV.":"파일이 비어 있거나 CSV가 아니에요.","Spalten für Datum und Betrag nicht gefunden. Bitte die CSV-Datei direkt aus der Bank-App nehmen.":"날짜와 금액 열을 찾지 못했어요. 은행 앱에서 바로 받은 CSV 파일을 써 주세요.",
"Übernehmen":"가져오기","Umbuchung (zählt nicht)":"내 계좌 간 이체 (Umbuchung, 계산 안 함)","Umbuchung, zählt nicht":"내 계좌 간 이체, 계산 안 함","Umbuchung?":"계좌 간 이체?","schon vorhanden":"이미 있음","gemerkt":"기억함","Wertpapierverkauf":"주식 매도","Geldmarktfonds, zählt nicht":"머니마켓펀드, 계산 안 함","Auszahlung aufs Konto":"계좌로 출금","nicht bezahlt":"결제 안 됨","Erstattung":"환불","andere Währung":"다른 통화","Nichts übernommen. Umbuchungen wurden gemerkt.":"가져온 항목은 없어요. 계좌 간 이체는 기억해 뒀어요.","Dein angefangener Import ist noch da.":"하던 가져오기가 그대로 남아 있어요.",
"Moki zeigt dir, wie es mit dem Budget läuft, und feuert dich an. Leer lassen heißt: kein Budget.":"Moki가 예산 상황을 보여 주고 응원해 줘요. 비워 두면 예산 없음이에요.","Monatsbudget für Ausgaben":"한 달 지출 예산","Monatsbudget in Euro":"월 예산 (유로)","Fixkosten mitzählen (Miete, Versicherungen …)":"고정비도 포함 (월세, 보험 …)","Pro Kategorie":"카테고리별","Gespeichert. Moki behält das im Blick.":"저장했어요. Moki가 잘 지켜볼게요.",
"Ton bei Lob und Feiern":"칭찬하고 축하할 때 소리","Vibration (wenn das Handy es kann)":"진동 (폰이 지원하면)","Moki spielt in der Ecke, während du einträgst":"입력하는 동안 Moki가 구석에서 놀기","Moki begrüßt dich groß beim ersten Öffnen am Tag und feiert am Monatsanfang den letzten Monat mit dir.":"Moki는 하루 처음 열 때 크게 인사하고, 새 달이 시작되면 지난달을 같이 축하해요.",
"Meine eigenen Konten (für Umbuchungen)":"내 계좌 (계좌 간 이체 구분용)","z. B. dein Name, IBAN-Ende 1234":"예: 내 이름, IBAN 끝자리 1234",
"Geld zwischen deinen eigenen Konten (z. B. N26 → Trade Republic) ist keine Einnahme und keine Ausgabe. Solche Buchungen werden als „Umbuchung“ erkannt und nicht gezählt. Mehrere Angaben mit Komma trennen. Bleibt nur auf diesem Gerät.":"내 계좌끼리 옮긴 돈 (예: N26 → Trade Republic)은 수입도 지출도 아니에요. 이런 거래는 „Umbuchung“으로 알아보고 계산하지 않아요. 여러 개는 쉼표로 구분하세요. 이 기기에만 저장돼요.",
"Wenn du beim Import eine Kategorie änderst, merkt sich die App das für diesen Namen und ordnet ihn beim nächsten Mal genauso zu.":"가져오기 때 카테고리를 바꾸면, 앱이 그 이름을 기억해서 다음부터 똑같이 분류해요.",
"Alle Einträge liegen nur auf diesem Handy. Speichere ab und zu ein Backup, z. B. in iCloud Drive.":"모든 기록은 이 폰에만 있어요. 가끔 iCloud Drive 같은 곳에 백업해 두세요.","Backup speichern":"백업 저장","Backup laden":"백업 불러오기","Als CSV exportieren":"CSV로 내보내기","Backup gespeichert. Am besten in iCloud Drive oder Dateien ablegen.":"백업을 저장했어요. iCloud Drive나 파일 앱에 두면 좋아요.","Diese Datei ist kein gültiges Backup.":"올바른 백업 파일이 아니에요.",
"Neue Version da.":"새 버전이 있어요.","Aktualisieren":"업데이트","Später":"나중에",
// Moki
"Deine eigenen Einträge, Woche für Woche. Sie bleiben nur auf diesem Handy und kommen mit ins Backup.":"내가 쓴 기록을 한 주씩 모아 봐요. 이 휴대폰에만 저장되고 백업에도 함께 들어가요.","Deine Einträge als Wochenkalender":"주간 달력으로 보는 내 기록","Begrüßung, Bewegung, Ton & Vibration":"인사, 움직임, 소리·진동","Tagebuch":"일기","Deine Antworten an Moki":"모키에게 한 답장 모아 보기","Deine Antworten an Moki. Sie bleiben nur auf diesem Handy und kommen mit ins Backup.":"모키에게 한 답장이 일기처럼 쌓여요. 이 휴대폰에만 저장되고 백업에도 함께 들어가요.","Bewegung":"움직임","Wie viel sich Moki zwischendurch bewegt.":"쉬는 동안 모키가 얼마나 움직일지 골라요.","Ruhig":"차분하게","Normal":"보통","Lebhaft":"활발하게",
"Moki":"Moki","Moki streicheln":"Moki 쓰다듬기","Fortschritt zur nächsten Stufe":"다음 단계까지","Moki anziehen":"Moki 꾸미기","höchste Stufe!":"최고 단계!",
"Schleife":"리본","Blume":"꽃","Brille":"안경","Schal":"목도리","Mütze":"모자","Krone":"왕관","Sternchen":"별",
"Hallo, ich bin Moki! Schon eingetragen?":"안녕, 나 Moki야! 오늘 기록했어?","Für heute sehe ich noch nichts. Hast du nichts ausgegeben? Dann tipp einfach unten.":"오늘은 아직 아무것도 없네. 돈을 안 썼으면 아래를 눌러 줘.","Heute nichts ausgegeben":"오늘은 지출 없음",
"Leg den Kontoauszug neben die App und trag nach, was fehlt. Ich warte hier!":"은행 내역을 옆에 두고 빠진 걸 채워 줘. 여기서 기다릴게!","Importieren":"가져오기","Abgeglichen":"확인 완료","Wochenrückblick mit Moki":"Moki와 한 주 돌아보기","Erledigt":"완료",
"Hmm, lecker! Danke fürs Eintragen!":"음, 맛있다! 기록해 줘서 고마워!","Du bist großartig! Moki ist ganz stolz auf dich.":"정말 멋져! Moki는 네가 너무 자랑스러워.","Yay! Wieder ein Stückchen Überblick. Toll gemacht!":"야호! 또 한 걸음 더 알게 됐어. 잘했어!","Du kümmerst dich so gut um uns beide!":"우리 둘 다 이렇게 잘 챙기다니!","Mmmh, das hat geschmeckt! Du bist die Beste!":"음~ 맛있었어! 네가 최고야!","Jeder Eintrag zählt, und du machst das wunderbar!":"기록 하나하나가 소중해. 정말 잘하고 있어!",
"Schön, dass du da bist! Magst du mich heute füttern? Einfach eine Ausgabe eintragen.":"와 줘서 기뻐! 오늘 밥 줄래? 지출 하나만 적어 주면 돼.","Hallo! Ich hab mich auf dich gefreut. Was gab es heute?":"안녕! 기다리고 있었어. 오늘은 뭐가 있었어?","Da bist du ja! Ein kleiner Eintrag und ich hüpfe vor Freude.":"왔구나! 하나만 적어 주면 기뻐서 폴짝 뛸 거야.",
"Heute schon satt und glücklich. Danke dir!":"오늘은 배부르고 행복해. 고마워!","Ich bin so zufrieden heute. Du bist toll!":"오늘 너무 만족스러워. 넌 최고야!","Bauch voll, Herz voll. Danke!":"배도 마음도 꽉 찼어. 고마워!",
"Juhuu! Ich bin gewachsen, und das nur dank dir!":"야호! 나 자랐어. 다 네 덕분이야!",
"Ein Tag ohne Ausgaben, super gespart! Aber beim Essen bitte nie sparen. Gönn dir was Leckeres!":"지출 없는 하루, 정말 잘 아꼈어! 그래도 먹는 건 절대 아끼지 마. 맛있는 거 먹어!","Wow, heute nichts ausgegeben! Ich bin stolz auf dich. Und denk dran: Gutes Essen ist kein Luxus, das hast du verdient.":"와, 오늘 한 푼도 안 썼네! 자랑스러워. 그리고 기억해, 좋은 음식은 사치가 아니야. 넌 그럴 자격이 있어.","Spartag geschafft! Aber versprich mir, dass du dir trotzdem etwas Feines kochst oder kaufst.":"절약하는 날 성공! 그래도 맛있는 걸 만들어 먹거나 사 먹겠다고 약속해 줘.","Klasse gespart! Nur beim Essen nicht knausern, ja? Dein Bauch und ich wollen, dass es dir gut geht.":"아주 잘 아꼈어! 먹는 것만은 아끼지 마, 알았지? 네 배도 나도 네가 잘 지내길 바라.","Null Ausgaben heute, du Sparheldin! Aber für Obst, Gemüse und etwas Süßes darf immer Geld da sein.":"오늘 지출 0원, 절약 영웅! 그래도 과일, 채소, 달콤한 간식에 쓸 돈은 늘 있어도 돼.",
"Hihi, das kitzelt!":"히히, 간지러워!","Ich hab dich lieb!":"사랑해!","Du machst das so gut mit deinen Finanzen!":"돈 관리 정말 잘하고 있어!","Kuschel! 💜":"꼭 안아 줄게! 💜","Zusammen schaffen wir das!":"우리 같이 하면 할 수 있어!",
"Lecker, danke!":"맛있다, 고마워!","Notiert! Du machst das super.":"적었어! 정말 잘하고 있어.","Mmh, eingetragen!":"음, 기록 완료!","Danke fürs Füttern!":"밥 줘서 고마워!","Juhu, Geld ist reingekommen!":"야호, 돈이 들어왔어!","Yay, Einnahme! Toll!":"와, 수입이다! 멋져!","Wie schön, Geld auf dem Konto!":"통장에 돈이 들어오니 좋다!","Gespart! Du bist toll.":"저축 완료! 멋져.","Für dein Zukunfts-Ich! Super!":"미래의 너를 위해! 최고야!","Sparschwein freut sich!":"돼지 저금통이 좋아해!","Danke!":"고마워!",
"Los geht's":"시작하자","Guten Morgen!":"좋은 아침!","Hallo!":"안녕!","Guten Abend!":"좋은 저녁!","Noch wach?":"아직 안 잤어?","Schön, dich zu sehen!":"만나서 반가워!","Da bist du ja!":"왔구나!",
"Schön, dass du da bist. Ich hab schon gestrickt und auf dich gewartet.":"와 줘서 기뻐. 뜨개질하면서 기다리고 있었어.","Ich freu mich so, dich zu sehen! Was steht heute an?":"만나서 너무 좋아! 오늘은 뭐 할 거야?","Da ist ja mein Lieblingsmensch! Lass uns zusammen den Überblick behalten.":"내가 제일 좋아하는 사람이 왔다! 같이 잘 챙겨 보자.",
"Ich hab dich vermisst und freu mich riesig, dass du wieder da bist. Verpasste Tage kannst du ganz entspannt mit dem Kontoauszug nachholen.":"보고 싶었어. 다시 와 줘서 정말 기뻐! 빠진 날은 은행 내역으로 천천히 채우면 돼.",
"Dein Budget sieht super aus. Weiter so!":"예산 아주 좋아. 이대로만 가자!","Beim Budget sind wir gut unterwegs. Ein bisschen achtsam, dann passt es.":"예산은 잘 가고 있어. 조금만 신경 쓰면 딱 맞아.","Beim Budget wird es knapp, aber kein Stress: Wir schaffen das zusammen!":"예산이 조금 빠듯하지만 걱정 마. 같이 하면 할 수 있어!",
"Du hast den ganzen Monat im Blick behalten. Toll!":"한 달 내내 잘 챙겼어. 멋져!","Beim Budget war es knapp, aber jeder Monat ist ein neuer Anfang. Ich glaub an dich!":"예산이 빠듯했지만, 매달은 새로운 시작이야. 난 너를 믿어!","Eingetragen":"기록한 날",
// CSV/Export
"Datum;Art;Beschreibung;Kategorie;Betrag EUR;Zahlungsart":"Datum;Art;Beschreibung;Kategorie;Betrag EUR;Zahlungsart"
};
var P=[
[new RegExp("^(\\d+)\\. "+MRE+": Einnahmen (.+), Ausgaben (.+)$"),function(m){return mk(m[2])+" "+m[1]+"일: 수입 "+m[3]+", 지출 "+m[4]}],
[/^(Mo|Di|Mi|Do|Fr|Sa|So), (\d+)\. (\S+): keine Einträge\.$/,function(m){return MON[m[3]]+"월 "+m[2]+"일 ("+WD[m[1]]+"): 기록 없음"}],
[/^(Mo|Di|Mi|Do|Fr|Sa|So), (\d+)\. (\S+)$/,function(m){return MON[m[3]]+"월 "+m[2]+"일 ("+WD[m[1]]+")"}],
[new RegExp("^"+MRE+" (\\d{4})$"),function(m){return m[2]+"년 "+mk(m[1])}],
[new RegExp("^"+MRE+"$"),function(m){return mk(m[1])}],
[/^(Jan|Feb|Mär|Apr|Mai|Jun|Jul|Aug|Sep|Okt|Nov|Dez)$/,function(m){return MONS[m[1]]+"월"}],
[new RegExp("^Ausgaben im "+MRE+"$"),function(m){return mk(m[1])+" 지출"}],
[/^Jahr (\d{4})$/,function(m){return m[1]+"년"}],
[/^(\d+) Einträge?$/,function(m){return m[1]+"건"}],
[/^(\d+) Einträgen$/,function(m){return m[1]+"건"}],
[/^(.+): (\d+) Buchungen, (\d+) schon vorhanden(?:, (\d+) Umbuchungen)?$/,function(m){return m[1]+": 거래 "+m[2]+"건, 이미 있음 "+m[3]+"건"+(m[4]?", 계좌 간 이체 "+m[4]+"건":"")}],
[/^(\d+) Einträge übernehmen$/,function(m){return m[1]+"건 가져오기"}],
[/^(\d+) Einträge übernommen\. .*$/,function(m){return m[1]+"건을 가져왔어요. 되돌리려면 하나씩 지우거나 \"백업 불러오기\"를 쓰세요."}],
[/^(\d+) Einträge aus dem Backup geladen\.$/,function(m){return "백업에서 "+m[1]+"건을 불러왔어요."}],
[/^Beispieldaten für (.+) werden durch die echten Einträge ersetzt\.$/,function(m){return m[1].split(", ").map(function(x){return MON[x]?mk(x):x}).join(", ")+"의 예시 데이터가 실제 기록으로 바뀌어요."}],
[/^Stufe (\d+)$/,function(m){return m[1]+"단계"}],
[/^💜 (\d+) Pflegetage$/,function(m){return "💜 돌본 날 "+m[1]+"일"}],
[/^✨ (\d+) Tage am Stück$/,function(m){return "✨ "+m[1]+"일 연속"}],
[/^noch (\d+) bis Stufe (\d+)$/,function(m){return m[2]+"단계까지 "+m[1]+"일"}],
[/^🔒 (.+) · Stufe (\d+)$/,function(m){return "🔒 "+(D[m[1]]||m[1])+" · "+m[2]+"단계"}],
[/^(.*?) ?(\d+) Tage am Stück!$/,function(m){return (m[1]?(tr(m[1])||m[1])+" ":"")+m[2]+"일 연속!"}],
[/^🎉 (\d+) Tage in Folge! Du bist unglaublich!(.*)$/,function(m){return "🎉 "+m[1]+"일 연속! 정말 대단해!"+(m[2]?" "+(tr(m[2].trim())||m[2]):"")}],
[/^🎉 Moki ist jetzt Stufe (\d+)!(?: Neu: (.+) zum Anziehen!)?$/,function(m){return "🎉 Moki가 "+m[1]+"단계가 됐어요!"+(m[2]?" 새 아이템: "+(D[m[2]]||m[2])+"!":"")}],
[/^Juhuu! Ich bin gewachsen, und das nur dank dir! (.+)$/,function(m){return "야호! 나 자랐어. 다 네 덕분이야! "+(tr(m[1])||m[1])}],
[/^Kontoauszug (\S+) abgleichen$/,function(m){return mk(m[1])+" 은행 내역 맞춰 보기"}],
[/^(\d+) Fixposten vom Vormonat übernehmen \((.+)\)$/,function(m){return "지난달 고정 항목 "+m[1]+"건 가져오기 ("+m[2]+")"}],
[/^(\d+) Einträge als Fix markieren \((.*)\)$/,function(m){return m[1]+"건을 고정(Fix)으로 표시 ("+m[2]+")"}],
[/^(\d+) Einträge sind jetzt Fix\.$/,function(m){return m[1]+"건이 이제 고정(Fix) 항목이에요."}],
[/^(\d+) Fixposten übernommen\. .*$/,function(m){return "고정 항목 "+m[1]+"건을 가져왔어요. 필요하면 금액을 고치세요."}],
[/^Beispieldaten löschen \((\d+)\)$/,function(m){return "예시 데이터 지우기 ("+m[1]+")"}],
[/^Gemerkte Zuordnungen löschen \((\d+)\)$/,function(m){return "기억한 분류 지우기 ("+m[1]+")"}],
[/^von (.+)$/,function(m){return "/ "+m[1]}],
[/^noch (.+) übrig$/,function(m){return m[1]+" 남음"}],
[/^(.+) drüber – kein Stress, wir schaffen das zusammen\.$/,function(m){return m[1]+" 넘었어요. 괜찮아요, 같이 하면 돼요."}],
[/^(.+) drüber – kein Problem, nächster Monat ist ein neuer Anfang\.$/,function(m){return m[1]+" 넘었어요. 괜찮아요, 다음 달은 새로운 시작이에요."}],
[/^Bisher (\d+) Monate mit Einträgen\. .*$/,function(m){return "지금까지 "+m[1]+"개월 기록했어요. 1년이 다 채워질수록 분석이 정확해져요."}],
[/^Super! Du hast (.+) deiner Einnahmen gespart oder investiert\.$/,function(m){return "최고! 수입의 "+m[1]+"를 저축하거나 투자했어요."}],
[/^Deine Sparquote liegt bei (.+)\. Schon ein kleiner fester Sparplan am Monatsanfang hilft\.$/,function(m){return "저축률은 "+m[1]+"예요. 월초에 작은 금액이라도 자동 저축을 걸어 두면 도움이 돼요."}],
[/^Deine Sparquote liegt bei (.+)\. Gut dabei!$/,function(m){return "저축률은 "+m[1]+"예요. 잘하고 있어요!"}],
[/^In (\d+) Monat(?:en)? war am Ende weniger da als vorher \((.+)\)\. Schau dir dort die größten Posten an\.$/,function(m){return m[1]+"개월은 쓴 돈이 들어온 돈보다 많았어요 ("+m[2].split(", ").map(function(x){return MON[x]?mk(x):x}).join(", ")+"). 그달의 큰 지출을 한번 살펴보세요."}],
[/^(.+) deiner Ausgaben sind Fixkosten\. .*$/,function(m){return "지출의 "+m[1]+"가 고정비예요. 보험, 전기, 휴대폰 계약은 1년에 한 번 점검하면 좋아요."}],
[/^Größter veränderbarer Posten: (.+) mit (.+) \(Ø (.+) pro Monat\)\.$/,function(m){return "줄일 수 있는 가장 큰 항목: "+(D[m[1]]||m[1])+" "+m[2]+" (월평균 "+m[3]+")."}],
[/^Abos kosten dich (.+) im Jahr\. Nutzt du alle noch\?$/,function(m){return "구독료가 1년에 "+m[1]+"예요. 다 쓰고 있나요?"}],
[/^(.+) ist zuletzt gestiegen: Ø (.+) pro Monat statt vorher (.+)\.$/,function(m){return (D[m[1]]||m[1])+" 지출이 최근 늘었어요: 전에는 월평균 "+m[3]+", 요즘은 "+m[2]+"."}],
[/^(\d+ %) · Ø (.+)\/Monat$/,function(m){return m[1]+" · 월평균 "+m[2]}],
[new RegExp("^"+MRE+" · (.+)$"),function(m){return mk(m[1])+" · "+m[2]}],
[new RegExp("^"+MRE+": Einnahmen (.+), Ausgaben (.+), Gespart (.+)$"),function(m){return mk(m[1])+": 수입 "+m[2]+", 지출 "+m[3]+", 저축 "+m[4]}],
[new RegExp("^"+MRE+" geschafft!$"),function(m){return mk(m[1])+" 해냈어요!"}],
[/^Für (\d{4}) gibt es noch keine Einträge\.$/,function(m){return m[1]+"년 기록이 아직 없어요."}],
[/^Du hast (.+) gespart und investiert\. Wahnsinn!$/,function(m){return m[1]+"를 저축하고 투자했어요. 대단해요!"}],
[/^Du hast an (\d+) Tagen eingetragen\. Ich bin so stolz!$/,function(m){return m[1]+"일이나 기록했어요. 정말 자랑스러워요!"}],
[/^(\d+) Tage$/,function(m){return m[1]+"일"}],
[/^Budget eingehalten, noch (.+) übrig! 🎉$/,function(m){return "예산을 지켰어요! "+m[1]+" 남았어요! 🎉"}],
[/^Letzte 7 Tage: (.+) in (\d+) Einträgen\. Fehlt etwas\?$/,function(m){return "지난 7일: "+m[2]+"건, "+m[1]+". 빠진 건 없나요?"}],
[/^Gespeichert: (.+)$/,function(m){return "저장했어요: "+tr1(m[1])}],
[/^Geändert: (.+)$/,function(m){return "수정했어요: "+tr1(m[1])}],
[/^Gelöscht: (.+)$/,function(m){return "삭제했어요: "+tr1(m[1])}],
[/^Löschen: (.+)$/,function(m){return "삭제: "+m[1]}],
[/^Löschen fehlgeschlagen\.$/,function(){return "삭제하지 못했어요."}],
[/^Gemerkt: (.+) → (.+?)\. .*$/,function(m){return "기억했어요: "+tr1(m[1])+" → "+tr1(m[2])+". 위의 버튼을 누르면 바로 입력돼요. 은행 내역 가져오기 때도 이렇게 분류해요."}],
[/^(Ausgabe|Einnahme|Sparen): (.+)$/,function(m){return D[m[1]]+": "+tr1(m[2])}],
[/^− (.+)$/,function(m){return "− "+tr1(m[1])}],
[/^· Gebühr (.+)$/,function(m){return "· 수수료 "+m[1]}],
[/^Gebühr (.+)$/,function(m){return "수수료 "+m[1]}],
[/^netto (.+)$/,function(m){return "실수령 "+m[1]}],
[/^(PayPal|Stripe)-Gutschrift$/,function(m){return m[1]+" 입금"}],
[/^(.+) \(PayPal\)$/,function(m){return m[1]+" (PayPal)"}],
[/^(Ravelry|PayPal|Stripe)-Gebühr: (.+)$/,function(m){return m[1]+" 수수료: "+m[2]}],
[/^Budget (.+)$/,function(m){return "예산 "+tr1(m[1])}],
[/^Vorlage löschen: (.+)$/,function(m){return "저장한 항목 지우기: "+m[1]}],
[/^Übernehmen$/,function(){return "가져오기"}],
[/^Kategorie$/,function(){return "카테고리"}]
];
function tr(t){if(Object.prototype.hasOwnProperty.call(D,t))return D[t];for(var i=0;i<P.length;i++){var m=t.match(P[i][0]);if(m)return P[i][1](m)}
  if(t.indexOf(" · ")>0){var parts=t.split(" · "),ch=false,out=parts.map(function(x){var r=tr(x);if(r!==null&&r!==x){ch=true;return r}return x});if(ch)return out.join(" · ")}
  return null}
function tr1(t){var r=tr(t);return r===null?t:r}
window.HH_T=tr1;
function doText(n){var v=n.nodeValue;if(!v||!/[A-Za-zÄÖÜäöüß]/.test(v))return;var m=v.match(/^(\s*)([\s\S]*?)(\s*)$/);var r=tr(m[2]);if(r!==null&&r!==m[2])n.nodeValue=m[1]+r+m[3]}
var ATTR=["placeholder","aria-label","title"];
function doEl(e){for(var i=0;i<ATTR.length;i++){var a=e.getAttribute&&e.getAttribute(ATTR[i]);if(a){var r=tr(a);if(r!==null&&r!==a)e.setAttribute(ATTR[i],r)}}}
function walk(root){if(root.nodeType===3){var p=root.parentNode;if(p&&p.nodeName!=="SCRIPT"&&p.nodeName!=="STYLE"&&p.nodeName!=="TEXTAREA")doText(root);return}
  if(root.nodeType!==1||root.nodeName==="SCRIPT"||root.nodeName==="STYLE"||root.nodeName==="TEXTAREA")return;if(root.namespaceURI==="http://www.w3.org/2000/svg"&&root.nodeName!=="svg")return;doEl(root);
  var w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.nodeType===3?n.parentNode:n;if(!p)return 2;var nn=p.nodeName;if(nn==="SCRIPT"||nn==="STYLE"||nn==="TEXTAREA")return 2;if(p.closest&&p.closest("svg"))return 2;return 1}});var n;while(n=w.nextNode()){if(n.nodeType===3)doText(n);else doEl(n)}}
document.title=tr1(document.title);
walk(document.body);
new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==="characterData")walk(m.target);else if(m.type==="attributes")doEl(m.target);else for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j])}}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR});
})();
