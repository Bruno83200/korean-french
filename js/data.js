/* =========================================================
   프랑스어 첫걸음 — 단어 데이터
   한국어(대한민국 표준어)를 모국어로 하는 학습자를 위한
   프랑스어 기초 단어장입니다.

   단어 객체 필드:
     fr    : 프랑스어 단어 (관사 제외)
     art   : 관사 ("le", "la", "les", "l'") — 없으면 빈 문자열
     g     : 성 ("m" 남성, "f" 여성, "p" 복수) — 없으면 빈 문자열
     ko    : 한국어 뜻
     ipa   : 국제 음성 기호
     exFr  : 프랑스어 예문
     exKo  : 예문의 한국어 번역
   ========================================================= */
window.APP_DATA = {
  title: "프랑스어 첫걸음",
  subtitle: "한국어로 배우는 프랑스어 기초 단어",
  themes: [
    {
      id: "greetings",
      icon: "👋",
      ko: "인사와 표현",
      fr: "Salutations et politesse",
      tip: "프랑스에서는 가게에 들어가거나 누군가에게 말을 걸기 전에 반드시 'Bonjour'로 먼저 인사하는 것이 예의입니다.",
      words: [
        { fr: "Bonjour", art: "", g: "", ko: "안녕하세요 (낮 인사)", ipa: "[bɔ̃ʒuʁ]", exFr: "Bonjour, Madame !", exKo: "안녕하세요, 부인!" },
        { fr: "Bonsoir", art: "", g: "", ko: "안녕하세요 (저녁 인사)", ipa: "[bɔ̃swaʁ]", exFr: "Bonsoir, je suis en retard.", exKo: "안녕하세요, 저 늦었어요." },
        { fr: "Salut", art: "", g: "", ko: "안녕 (친한 사이)", ipa: "[saly]", exFr: "Salut, ça va ?", exKo: "안녕, 잘 지내?" },
        { fr: "Au revoir", art: "", g: "", ko: "안녕히 가세요", ipa: "[o ʁəvwaʁ]", exFr: "Au revoir, à demain !", exKo: "안녕히 가세요, 내일 봐요!" },
        { fr: "Merci", art: "", g: "", ko: "감사합니다", ipa: "[mɛʁsi]", exFr: "Merci beaucoup !", exKo: "정말 감사합니다!" },
        { fr: "S'il vous plaît", art: "", g: "", ko: "~ 주세요 (부탁)", ipa: "[sil vu plɛ]", exFr: "Un café, s'il vous plaît.", exKo: "커피 한 잔 주세요." },
        { fr: "Oui", art: "", g: "", ko: "네", ipa: "[wi]", exFr: "Oui, bien sûr.", exKo: "네, 물론이죠." },
        { fr: "Non", art: "", g: "", ko: "아니요", ipa: "[nɔ̃]", exFr: "Non, merci.", exKo: "아니요, 괜찮아요." },
        { fr: "Excusez-moi", art: "", g: "", ko: "실례합니다", ipa: "[ɛkskyze mwa]", exFr: "Excusez-moi, où est la gare ?", exKo: "실례합니다, 기차역이 어디예요?" },
        { fr: "Pardon", art: "", g: "", ko: "미안합니다 · 실례합니다", ipa: "[paʁdɔ̃]", exFr: "Pardon, je ne comprends pas.", exKo: "미안하지만 이해하지 못했어요." },
        { fr: "De rien", art: "", g: "", ko: "천만에요", ipa: "[də ʁjɛ̃]", exFr: "De rien, avec plaisir.", exKo: "천만에요, 기꺼이요." },
        { fr: "Bonne nuit", art: "", g: "", ko: "안녕히 주무세요", ipa: "[bɔn nɥi]", exFr: "Bonne nuit, faites de beaux rêves !", exKo: "안녕히 주무세요, 좋은 꿈 꾸세요!" },
        { fr: "Enchanté", art: "", g: "", ko: "만나서 반갑습니다", ipa: "[ɑ̃ʃɑ̃te]", exFr: "Enchanté, je m'appelle Minho.", exKo: "만나서 반갑습니다, 저는 민호라고 합니다." },
        { fr: "Ça va ?", art: "", g: "", ko: "잘 지내요? · 어때요?", ipa: "[sa va]", exFr: "Ça va ? — Oui, ça va.", exKo: "잘 지내요? — 네, 잘 지내요." },
        { fr: "Bienvenue", art: "", g: "", ko: "환영합니다", ipa: "[bjɛ̃vny]", exFr: "Bienvenue à Paris !", exKo: "파리에 오신 것을 환영합니다!" },
        { fr: "Comment allez-vous ?", art: "", g: "", ko: "어떻게 지내세요?", ipa: "[kɔmɑ̃ tale vu]", exFr: "Bonjour, comment allez-vous ?", exKo: "안녕하세요, 어떻게 지내세요?" }
      ]
    },
    {
      id: "numbers",
      icon: "🔢",
      ko: "숫자",
      fr: "Les nombres",
      tip: "프랑스어의 70, 80, 90은 덧셈과 곱셈으로 만듭니다. 70 = soixante-dix, 80 = quatre-vingts, 90 = quatre-vingt-dix, 99 = quatre-vingt-dix-neuf.",
      words: [
        { fr: "zéro", art: "", g: "", ko: "0 (영)", ipa: "[zeʁo]", exFr: "Il fait zéro degré aujourd'hui.", exKo: "오늘은 영도예요." },
        { fr: "un", art: "", g: "", ko: "1 (하나)", ipa: "[œ̃]", exFr: "J'ai un frère.", exKo: "저는 남자 형제가 한 명 있어요." },
        { fr: "deux", art: "", g: "", ko: "2 (둘)", ipa: "[dø]", exFr: "Deux cafés, s'il vous plaît.", exKo: "커피 두 잔 주세요." },
        { fr: "trois", art: "", g: "", ko: "3 (셋)", ipa: "[tʁwa]", exFr: "Il est trois heures.", exKo: "세 시입니다." },
        { fr: "quatre", art: "", g: "", ko: "4 (넷)", ipa: "[katʁ]", exFr: "Nous sommes quatre.", exKo: "우리는 네 명이에요." },
        { fr: "cinq", art: "", g: "", ko: "5 (다섯)", ipa: "[sɛ̃k]", exFr: "Cinq minutes, s'il vous plaît.", exKo: "5분만요." },
        { fr: "six", art: "", g: "", ko: "6 (여섯)", ipa: "[sis]", exFr: "Il a six ans.", exKo: "그는 여섯 살이에요." },
        { fr: "sept", art: "", g: "", ko: "7 (일곱)", ipa: "[sɛt]", exFr: "Sept jours dans une semaine.", exKo: "일주일은 칠 일입니다." },
        { fr: "huit", art: "", g: "", ko: "8 (여덟)", ipa: "[ɥit]", exFr: "Huit heures du matin.", exKo: "아침 여덟 시." },
        { fr: "neuf", art: "", g: "", ko: "9 (아홉)", ipa: "[nœf]", exFr: "Le train part à neuf heures.", exKo: "기차는 아홉 시에 출발해요." },
        { fr: "dix", art: "", g: "", ko: "10 (열)", ipa: "[dis]", exFr: "Ça fait dix euros.", exKo: "10유로입니다." },
        { fr: "onze", art: "", g: "", ko: "11 (열하나)", ipa: "[ɔ̃z]", exFr: "Onze joueurs.", exKo: "11명의 선수." },
        { fr: "douze", art: "", g: "", ko: "12 (열둘)", ipa: "[duz]", exFr: "Douze mois dans une année.", exKo: "일 년은 열두 달입니다." },
        { fr: "vingt", art: "", g: "", ko: "20 (스물)", ipa: "[vɛ̃]", exFr: "J'ai vingt ans.", exKo: "저는 스무 살이에요." },
        { fr: "cent", art: "", g: "", ko: "100 (백)", ipa: "[sɑ̃]", exFr: "Cent personnes.", exKo: "백 명." },
        { fr: "mille", art: "", g: "", ko: "1 000 (천)", ipa: "[mil]", exFr: "Mille mercis !", exKo: "정말 감사합니다!" }
      ]
    },
    {
      id: "family",
      icon: "👨‍👩‍👧",
      ko: "가족",
      fr: "La famille",
      tip: "프랑스어의 frère(형제)와 sœur(자매)는 나이와 성별을 구분하지 않습니다. '형', '오빠', '남동생' 모두 frère로 표현해요.",
      words: [
        { fr: "famille", art: "la", g: "f", ko: "가족", ipa: "[famij]", exFr: "Ma famille est en Corée.", exKo: "우리 가족은 한국에 있어요." },
        { fr: "mère", art: "la", g: "f", ko: "어머니", ipa: "[mɛʁ]", exFr: "Ma mère est médecin.", exKo: "우리 어머니는 의사예요." },
        { fr: "père", art: "le", g: "m", ko: "아버지", ipa: "[pɛʁ]", exFr: "Mon père travaille à Séoul.", exKo: "우리 아버지는 서울에서 일하세요." },
        { fr: "parents", art: "les", g: "p", ko: "부모님", ipa: "[paʁɑ̃]", exFr: "Mes parents habitent à Busan.", exKo: "우리 부모님은 부산에 사세요." },
        { fr: "frère", art: "le", g: "m", ko: "형제 (남자)", ipa: "[fʁɛʁ]", exFr: "J'ai un frère et une sœur.", exKo: "저는 남자 형제와 여자 형제가 있어요." },
        { fr: "sœur", art: "la", g: "f", ko: "자매 (여자)", ipa: "[sœʁ]", exFr: "Ma sœur est étudiante.", exKo: "우리 여동생은 학생이에요." },
        { fr: "fils", art: "le", g: "m", ko: "아들", ipa: "[fis]", exFr: "Son fils a dix ans.", exKo: "그녀의 아들은 열 살이에요." },
        { fr: "fille", art: "la", g: "f", ko: "딸", ipa: "[fij]", exFr: "Leur fille s'appelle Léa.", exKo: "그들의 딸은 레아라고 해요." },
        { fr: "grand-père", art: "le", g: "m", ko: "할아버지 · 외할아버지", ipa: "[gʁɑ̃pɛʁ]", exFr: "Mon grand-père a quatre-vingts ans.", exKo: "우리 할아버지는 여든 살이세요." },
        { fr: "grand-mère", art: "la", g: "f", ko: "할머니 · 외할머니", ipa: "[gʁɑ̃mɛʁ]", exFr: "Ma grand-mère cuisine très bien.", exKo: "우리 할머니는 요리를 정말 잘하세요." },
        { fr: "enfant", art: "l'", g: "m", ko: "아이", ipa: "[ɑ̃fɑ̃]", exFr: "L'enfant joue dans le jardin.", exKo: "아이가 정원에서 놀아요." },
        { fr: "mari", art: "le", g: "m", ko: "남편", ipa: "[maʁi]", exFr: "Son mari est français.", exKo: "그녀의 남편은 프랑스인이에요." },
        { fr: "femme", art: "la", g: "f", ko: "아내 · 여자", ipa: "[fam]", exFr: "Sa femme est coréenne.", exKo: "그의 아내는 한국인이에요." },
        { fr: "oncle", art: "l'", g: "m", ko: "삼촌 · 외삼촌", ipa: "[ɔ̃kl]", exFr: "Mon oncle est professeur.", exKo: "우리 삼촌은 선생님이세요." },
        { fr: "tante", art: "la", g: "f", ko: "숙모 · 이모", ipa: "[tɑ̃t]", exFr: "Ma tante habite à Marseille.", exKo: "우리 이모는 마르세유에 사세요." },
        { fr: "bébé", art: "le", g: "m", ko: "아기", ipa: "[bebe]", exFr: "Le bébé dort.", exKo: "아기가 자고 있어요." }
      ]
    },
    {
      id: "food",
      icon: "🥐",
      ko: "음식과 식사",
      fr: "La nourriture",
      tip: "프랑스의 하루 식사 이름은 petit-déjeuner(아침), déjeuner(점심), dîner(저녁)입니다. 식사 전에 'Bon appétit !'(맛있게 드세요)이라고 인사해 보세요.",
      words: [
        { fr: "pain", art: "le", g: "m", ko: "빵", ipa: "[pɛ̃]", exFr: "Je mange du pain le matin.", exKo: "저는 아침에 빵을 먹어요." },
        { fr: "fromage", art: "le", g: "m", ko: "치즈", ipa: "[fʁɔmaʒ]", exFr: "J'aime le fromage français.", exKo: "저는 프랑스 치즈를 좋아해요." },
        { fr: "café", art: "le", g: "m", ko: "커피", ipa: "[kafe]", exFr: "Un café, s'il vous plaît.", exKo: "커피 한 잔 주세요." },
        { fr: "eau", art: "l'", g: "f", ko: "물", ipa: "[o]", exFr: "Je voudrais un verre d'eau.", exKo: "물 한 잔 주세요." },
        { fr: "vin", art: "le", g: "m", ko: "와인", ipa: "[vɛ̃]", exFr: "Le vin rouge est délicieux.", exKo: "레드 와인이 맛있어요." },
        { fr: "riz", art: "le", g: "m", ko: "쌀 · 밥", ipa: "[ʁi]", exFr: "Je mange du riz tous les jours.", exKo: "저는 매일 밥을 먹어요." },
        { fr: "viande", art: "la", g: "f", ko: "고기", ipa: "[vjɑ̃d]", exFr: "Je ne mange pas de viande.", exKo: "저는 고기를 먹지 않아요." },
        { fr: "poisson", art: "le", g: "m", ko: "생선", ipa: "[pwasɔ̃]", exFr: "Le poisson est frais.", exKo: "생선이 신선해요." },
        { fr: "légumes", art: "les", g: "p", ko: "채소", ipa: "[legym]", exFr: "Les légumes sont bons pour la santé.", exKo: "채소는 건강에 좋아요." },
        { fr: "fruit", art: "le", g: "m", ko: "과일", ipa: "[fʁɥi]", exFr: "Je mange un fruit après le dîner.", exKo: "저녁 식사 후에 과일을 먹어요." },
        { fr: "pomme", art: "la", g: "f", ko: "사과", ipa: "[pɔm]", exFr: "La pomme est rouge.", exKo: "사과가 빨간색이에요." },
        { fr: "lait", art: "le", g: "m", ko: "우유", ipa: "[lɛ]", exFr: "Je bois du lait au petit-déjeuner.", exKo: "아침 식사 때 우유를 마셔요." },
        { fr: "sucre", art: "le", g: "m", ko: "설탕", ipa: "[sykʁ]", exFr: "Pas de sucre, merci.", exKo: "설탕은 넣지 말아 주세요, 감사합니다." },
        { fr: "sel", art: "le", g: "m", ko: "소금", ipa: "[sɛl]", exFr: "Un peu de sel, s'il vous plaît.", exKo: "소금 조금만 주세요." },
        { fr: "petit-déjeuner", art: "le", g: "m", ko: "아침 식사", ipa: "[pəti deʒøne]", exFr: "Le petit-déjeuner est à huit heures.", exKo: "아침 식사는 여덟 시입니다." },
        { fr: "dîner", art: "le", g: "m", ko: "저녁 식사", ipa: "[dine]", exFr: "Le dîner est prêt !", exKo: "저녁밥 준비됐어요!" }
      ]
    },
    {
      id: "travel",
      icon: "✈️",
      ko: "여행과 교통",
      fr: "Voyages et transports",
      tip: "표를 살 때는 'Un billet pour Paris, s'il vous plaît.'(파리행 표 한 장 주세요)처럼 말합니다. 'aller simple'은 편도, 'aller-retour'는 왕복이에요.",
      words: [
        { fr: "aéroport", art: "l'", g: "m", ko: "공항", ipa: "[aeʁɔpɔʁ]", exFr: "L'aéroport est loin.", exKo: "공항은 멀어요." },
        { fr: "train", art: "le", g: "m", ko: "기차", ipa: "[tʁɛ̃]", exFr: "Le train part à neuf heures.", exKo: "기차는 아홉 시에 출발해요." },
        { fr: "gare", art: "la", g: "f", ko: "기차역", ipa: "[gaʁ]", exFr: "Où est la gare ?", exKo: "기차역이 어디예요?" },
        { fr: "métro", art: "le", g: "m", ko: "지하철", ipa: "[metʁo]", exFr: "Je prends le métro.", exKo: "저는 지하철을 타요." },
        { fr: "bus", art: "le", g: "m", ko: "버스", ipa: "[bys]", exFr: "Le bus est en retard.", exKo: "버스가 지연되고 있어요." },
        { fr: "voiture", art: "la", g: "f", ko: "자동차", ipa: "[vwatyʁ]", exFr: "La voiture est rouge.", exKo: "그 자동차는 빨간색이에요." },
        { fr: "billet", art: "le", g: "m", ko: "표 · 승차권", ipa: "[bijɛ]", exFr: "Deux billets pour Lyon.", exKo: "리옹행 표 두 장 주세요." },
        { fr: "passeport", art: "le", g: "m", ko: "여권", ipa: "[paspɔʁ]", exFr: "Montrez votre passeport.", exKo: "여권을 보여 주세요." },
        { fr: "hôtel", art: "l'", g: "m", ko: "호텔", ipa: "[ɔtɛl]", exFr: "L'hôtel est près de la gare.", exKo: "호텔은 기차역 근처에 있어요." },
        { fr: "valise", art: "la", g: "f", ko: "여행 가방", ipa: "[valiz]", exFr: "Ma valise est lourde.", exKo: "제 여행 가방은 무거워요." },
        { fr: "carte", art: "la", g: "f", ko: "지도 · 카드", ipa: "[kaʁt]", exFr: "Regardez la carte.", exKo: "지도를 보세요." },
        { fr: "vol", art: "le", g: "m", ko: "(비행기)편 · 비행", ipa: "[vɔl]", exFr: "Le vol pour Paris est à dix heures.", exKo: "파리행 비행기는 열 시입니다." },
        { fr: "taxi", art: "le", g: "m", ko: "택시", ipa: "[taksi]", exFr: "Je prends un taxi.", exKo: "저는 택시를 타요." },
        { fr: "vélo", art: "le", g: "m", ko: "자전거", ipa: "[velo]", exFr: "Il va au travail à vélo.", exKo: "그는 자전거로 출근해요." },
        { fr: "bateau", art: "le", g: "m", ko: "배", ipa: "[bato]", exFr: "Le bateau est sur la mer.", exKo: "배가 바다에 있어요." },
        { fr: "ambassade", art: "l'", g: "f", ko: "대사관", ipa: "[ɑ̃basad]", exFr: "L'ambassade de Corée est à Paris.", exKo: "한국 대사관은 파리에 있어요." }
      ]
    },
    {
      id: "time",
      icon: "🕐",
      ko: "시간과 요일",
      fr: "Le temps",
      tip: "프랑스어로 시각을 말할 때는 'Il est trois heures.'(세 시입니다)처럼 무인칭 표현을 씁니다. 공식적인 자리에서는 24시간제를 많이 사용해요.",
      words: [
        { fr: "aujourd'hui", art: "", g: "", ko: "오늘", ipa: "[oʒuʁdɥi]", exFr: "Aujourd'hui, il fait beau.", exKo: "오늘 날씨가 좋아요." },
        { fr: "demain", art: "", g: "", ko: "내일", ipa: "[dəmɛ̃]", exFr: "Demain, je travaille.", exKo: "내일은 일해요." },
        { fr: "hier", art: "", g: "", ko: "어제", ipa: "[jɛʁ]", exFr: "Hier, j'étais à la mer.", exKo: "어제는 바다에 있었어요." },
        { fr: "maintenant", art: "", g: "", ko: "지금", ipa: "[mɛ̃tnɑ̃]", exFr: "Je suis occupé maintenant.", exKo: "지금은 바빠요." },
        { fr: "matin", art: "le", g: "m", ko: "아침", ipa: "[matɛ̃]", exFr: "Le matin, je bois un café.", exKo: "아침에 커피를 마셔요." },
        { fr: "soir", art: "le", g: "m", ko: "저녁", ipa: "[swaʁ]", exFr: "Le soir, je lis.", exKo: "저녁에는 책을 읽어요." },
        { fr: "nuit", art: "la", g: "f", ko: "밤", ipa: "[nɥi]", exFr: "La nuit, il fait frais.", exKo: "밤에는 선선해요." },
        { fr: "semaine", art: "la", g: "f", ko: "주 · 일주일", ipa: "[səmɛn]", exFr: "La semaine prochaine, je pars.", exKo: "다음 주에 출발해요." },
        { fr: "mois", art: "le", g: "m", ko: "달 · 월", ipa: "[mwa]", exFr: "Ce mois-ci, il y a un festival.", exKo: "이번 달에는 축제가 있어요." },
        { fr: "année", art: "l'", g: "f", ko: "년 · 해", ipa: "[ane]", exFr: "Bonne année !", exKo: "새해 복 많이 받으세요!" },
        { fr: "heure", art: "l'", g: "f", ko: "시간 · 시", ipa: "[œʁ]", exFr: "Quelle heure est-il ?", exKo: "몇 시예요?" },
        { fr: "lundi", art: "", g: "m", ko: "월요일", ipa: "[lœ̃di]", exFr: "Lundi, j'ai cours.", exKo: "월요일에 수업이 있어요." },
        { fr: "mardi", art: "", g: "m", ko: "화요일", ipa: "[maʁdi]", exFr: "Mardi, je suis libre.", exKo: "화요일에는 시간이 있어요." },
        { fr: "mercredi", art: "", g: "m", ko: "수요일", ipa: "[mɛʁkʁədi]", exFr: "Mercredi, on va au cinéma.", exKo: "수요일에 영화를 보러 가요." },
        { fr: "jeudi", art: "", g: "m", ko: "목요일", ipa: "[ʒədi]", exFr: "Jeudi, je travaille.", exKo: "목요일에는 일해요." },
        { fr: "vendredi", art: "", g: "m", ko: "금요일", ipa: "[vɑ̃dʁədi]", exFr: "Vendredi soir, on mange ensemble.", exKo: "금요일 저녁에 같이 밥 먹어요." },
        { fr: "samedi", art: "", g: "m", ko: "토요일", ipa: "[samdi]", exFr: "Samedi, je dors tard.", exKo: "토요일에는 늦잠을 자요." },
        { fr: "dimanche", art: "", g: "m", ko: "일요일", ipa: "[dimɑ̃ʃ]", exFr: "Dimanche, c'est le repos.", exKo: "일요일은 쉬는 날이에요." }
      ]
    },
    {
      id: "daily",
      icon: "🛍️",
      ko: "일상과 쇼핑",
      fr: "Quotidien et achats",
      tip: "가격을 물을 때는 'C'est combien ?'(얼마예요?)을 씁니다. 지불할 때는 'Je paie.'(제가 낼게요), 카드로 할 때는 'Par carte.'(카드로요)라고 말할 수 있어요.",
      words: [
        { fr: "maison", art: "la", g: "f", ko: "집", ipa: "[mɛzɔ̃]", exFr: "La maison est grande.", exKo: "그 집은 커요." },
        { fr: "rue", art: "la", g: "f", ko: "거리", ipa: "[ʁy]", exFr: "La rue est calme.", exKo: "그 거리는 조용해요." },
        { fr: "ville", art: "la", g: "f", ko: "도시", ipa: "[vil]", exFr: "Paris est une belle ville.", exKo: "파리는 아름다운 도시예요." },
        { fr: "magasin", art: "le", g: "m", ko: "가게", ipa: "[maɡazɛ̃]", exFr: "Le magasin est ouvert.", exKo: "가게가 문을 열었어요." },
        { fr: "marché", art: "le", g: "m", ko: "시장", ipa: "[maʁʃe]", exFr: "Je vais au marché.", exKo: "저는 시장에 가요." },
        { fr: "prix", art: "le", g: "m", ko: "가격", ipa: "[pʁi]", exFr: "Le prix est raisonnable.", exKo: "가격이 적당해요." },
        { fr: "cher", art: "", g: "", ko: "비싼", ipa: "[ʃɛʁ]", exFr: "C'est trop cher.", exKo: "너무 비싸요." },
        { fr: "bon marché", art: "", g: "", ko: "값싼", ipa: "[bɔ̃ maʁʃe]", exFr: "Ce sac est bon marché.", exKo: "이 가방은 싸요." },
        { fr: "payer", art: "", g: "", ko: "지불하다", ipa: "[peje]", exFr: "Je paie par carte.", exKo: "카드로 계산할게요." },
        { fr: "acheter", art: "", g: "", ko: "사다", ipa: "[aʃte]", exFr: "J'achète du pain.", exKo: "빵을 사요." },
        { fr: "vendre", art: "", g: "", ko: "팔다", ipa: "[vɑ̃dʁ]", exFr: "Il vend des fleurs.", exKo: "그는 꽃을 팔아요." },
        { fr: "argent", art: "l'", g: "m", ko: "돈", ipa: "[aʁʒɑ̃]", exFr: "Je n'ai pas d'argent.", exKo: "저는 돈이 없어요." },
        { fr: "monnaie", art: "la", g: "f", ko: "잔돈 · 화폐", ipa: "[mɔnɛ]", exFr: "Gardez la monnaie.", exKo: "잔돈은 가지세요." },
        { fr: "ouvert", art: "", g: "", ko: "영업 중인 · 열린", ipa: "[uvɛʁ]", exFr: "Le musée est ouvert.", exKo: "박물관이 문을 열었어요." },
        { fr: "fermé", art: "", g: "", ko: "닫힌 · 휴업 중인", ipa: "[fɛʁme]", exFr: "Le magasin est fermé le dimanche.", exKo: "그 가게는 일요일에 문을 닫아요." },
        { fr: "combien ?", art: "", g: "", ko: "얼마예요?", ipa: "[kɔ̃bjɛ̃]", exFr: "C'est combien ?", exKo: "얼마예요?" }
      ]
    },
    {
      id: "adjectives",
      icon: "💛",
      ko: "형용사와 감정",
      fr: "Adjectifs et sentiments",
      tip: "프랑스어 형용사는 명사의 성(남성/여성)과 수에 맞춰 형태가 바뀝니다. 예: un grand jardin(큰 정원) / une grande maison(큰 집).",
      words: [
        { fr: "grand", art: "", g: "", ko: "큰", ipa: "[gʁɑ̃]", exFr: "La ville est grande.", exKo: "그 도시는 커요." },
        { fr: "petit", art: "", g: "", ko: "작은", ipa: "[pəti]", exFr: "Un petit café.", exKo: "작은 카페." },
        { fr: "bon", art: "", g: "", ko: "좋은 · 맛있는", ipa: "[bɔ̃]", exFr: "Le repas est bon.", exKo: "그 식사는 맛있어요." },
        { fr: "mauvais", art: "", g: "", ko: "나쁜", ipa: "[movɛ]", exFr: "Le film est mauvais.", exKo: "그 영화는 별로예요." },
        { fr: "beau", art: "", g: "", ko: "아름다운 · 멋진", ipa: "[bo]", exFr: "Il fait beau.", exKo: "날씨가 좋아요." },
        { fr: "joli", art: "", g: "", ko: "예쁜", ipa: "[ʒoli]", exFr: "Une jolie robe.", exKo: "예쁜 드레스." },
        { fr: "chaud", art: "", g: "", ko: "더운 · 뜨거운", ipa: "[ʃo]", exFr: "Il fait chaud.", exKo: "날씨가 더워요." },
        { fr: "froid", art: "", g: "", ko: "추운 · 차가운", ipa: "[fʁwa]", exFr: "Il fait froid.", exKo: "날씨가 추워요." },
        { fr: "content", art: "", g: "", ko: "기쁜 · 만족한", ipa: "[kɔ̃tɑ̃]", exFr: "Je suis content.", exKo: "저는 기뻐요." },
        { fr: "triste", art: "", g: "", ko: "슬픈", ipa: "[tʁist]", exFr: "Le film est triste.", exKo: "그 영화는 슬퍼요." },
        { fr: "fatigué", art: "", g: "", ko: "피곤한", ipa: "[fatige]", exFr: "Je suis fatigué.", exKo: "저는 피곤해요." },
        { fr: "heureux", art: "", g: "", ko: "행복한", ipa: "[œʁø]", exFr: "Ils sont heureux.", exKo: "그들은 행복해요." },
        { fr: "difficile", art: "", g: "", ko: "어려운", ipa: "[difisil]", exFr: "Cet exercice est difficile.", exKo: "이 연습은 어려워요." },
        { fr: "facile", art: "", g: "", ko: "쉬운", ipa: "[fasil]", exFr: "C'est facile !", exKo: "쉬워요!" },
        { fr: "nouveau", art: "", g: "", ko: "새로운", ipa: "[nuvo]", exFr: "Un nouveau livre.", exKo: "새 책." }
      ]
    },
    {
      id: "health",
      icon: "🩺",
      ko: "몸과 건강",
      fr: "Corps et santé",
      tip: "'~이 아파요'는 'J'ai mal à la tête.'(머리가 아파요)처럼 말합니다. 프랑스 약국은 초록색 십자가 간판으로 쉽게 찾을 수 있어요.",
      words: [
        { fr: "tête", art: "la", g: "f", ko: "머리", ipa: "[tɛt]", exFr: "J'ai mal à la tête.", exKo: "머리가 아파요." },
        { fr: "main", art: "la", g: "f", ko: "손", ipa: "[mɛ̃]", exFr: "Donnez-moi la main.", exKo: "손을 주세요." },
        { fr: "œil", art: "l'", g: "m", ko: "눈", ipa: "[œj]", exFr: "L'œil gauche est rouge.", exKo: "왼쪽 눈이 빨개요." },
        { fr: "nez", art: "le", g: "m", ko: "코", ipa: "[ne]", exFr: "Le nez est rouge.", exKo: "코가 빨개요." },
        { fr: "bouche", art: "la", g: "f", ko: "입", ipa: "[buʃ]", exFr: "Ouvrez la bouche.", exKo: "입을 벌리세요." },
        { fr: "pied", art: "le", g: "m", ko: "발", ipa: "[pje]", exFr: "J'ai mal au pied.", exKo: "발이 아파요." },
        { fr: "bras", art: "le", g: "m", ko: "팔", ipa: "[bʁa]", exFr: "Il a mal au bras.", exKo: "그는 팔이 아파요." },
        { fr: "jambe", art: "la", g: "f", ko: "다리", ipa: "[ʒɑ̃b]", exFr: "Ma jambe est cassée.", exKo: "제 다리가 부러졌어요." },
        { fr: "corps", art: "le", g: "m", ko: "몸", ipa: "[kɔʁ]", exFr: "Le corps a besoin de repos.", exKo: "몸은 휴식이 필요해요." },
        { fr: "médecin", art: "le", g: "m", ko: "의사", ipa: "[medsɛ̃]", exFr: "Je vais chez le médecin.", exKo: "의사에게 가요." },
        { fr: "hôpital", art: "l'", g: "m", ko: "병원", ipa: "[ɔpital]", exFr: "L'hôpital est près d'ici.", exKo: "병원은 이 근처에 있어요." },
        { fr: "pharmacie", art: "la", g: "f", ko: "약국", ipa: "[faʁmasi]", exFr: "La pharmacie est ouverte.", exKo: "약국이 문을 열었어요." },
        { fr: "malade", art: "", g: "", ko: "아픈", ipa: "[malad]", exFr: "Je suis malade.", exKo: "저는 아파요." },
        { fr: "douleur", art: "la", g: "f", ko: "통증", ipa: "[dulœʁ]", exFr: "J'ai une douleur au dos.", exKo: "등이 아파요." },
        { fr: "médicament", art: "le", g: "m", ko: "약", ipa: "[medikamɑ̃]", exFr: "Prenez le médicament.", exKo: "약을 드세요." }
      ]
    },
    {
      id: "intro",
      icon: "🙋",
      ko: "자기소개",
      fr: "Se présenter",
      tip: "프랑스어로 이름을 말할 때는 'Je m'appelle ~.'(~라고 합니다)를 씁니다. 나이는 avoir(~을 가지다) 동사로 말해요: 'J'ai vingt ans.'(스무 살이에요).",
      words: [
        { fr: "je m'appelle", art: "", g: "", ko: "저는 ~라고 합니다", ipa: "[ʒə mapɛl]", exFr: "Je m'appelle Minho.", exKo: "저는 민호라고 합니다." },
        { fr: "je suis", art: "", g: "", ko: "저는 ~입니다", ipa: "[ʒə sɥi]", exFr: "Je suis coréen.", exKo: "저는 한국인이에요." },
        { fr: "j'ai … ans", art: "", g: "", ko: "저는 ~살입니다", ipa: "[ʒe ɑ̃]", exFr: "J'ai vingt ans.", exKo: "저는 스무 살이에요." },
        { fr: "nationalité", art: "la", g: "f", ko: "국적", ipa: "[nasjɔnalite]", exFr: "Quelle est votre nationalité ?", exKo: "국적이 어떻게 되세요?" },
        { fr: "Corée", art: "la", g: "f", ko: "한국", ipa: "[kɔʁe]", exFr: "Je viens de Corée.", exKo: "저는 한국에서 왔어요." },
        { fr: "France", art: "la", g: "f", ko: "프랑스", ipa: "[fʁɑ̃s]", exFr: "J'habite en France.", exKo: "저는 프랑스에 살아요." },
        { fr: "français", art: "", g: "m", ko: "프랑스의 · 프랑스인 · 프랑스어", ipa: "[fʁɑ̃sɛ]", exFr: "Je parle français.", exKo: "저는 프랑스어를 말해요." },
        { fr: "coréen", art: "", g: "m", ko: "한국의 · 한국인 · 한국어", ipa: "[kɔʁeɛ̃]", exFr: "Je suis coréen.", exKo: "저는 한국인이에요." },
        { fr: "habiter", art: "", g: "", ko: "살다", ipa: "[abite]", exFr: "J'habite à Séoul.", exKo: "저는 서울에 살아요." },
        { fr: "travailler", art: "", g: "", ko: "일하다", ipa: "[tʁavaje]", exFr: "Il travaille à Paris.", exKo: "그는 파리에서 일해요." },
        { fr: "étudier", art: "", g: "", ko: "공부하다", ipa: "[etydje]", exFr: "J'étudie le français.", exKo: "저는 프랑스어를 공부해요." },
        { fr: "parler", art: "", g: "", ko: "말하다", ipa: "[paʁle]", exFr: "Vous parlez anglais ?", exKo: "영어를 하세요?" },
        { fr: "comprendre", art: "", g: "", ko: "이해하다", ipa: "[kɔ̃pʁɑ̃dʁ]", exFr: "Je ne comprends pas.", exKo: "이해하지 못했어요." },
        { fr: "aimer", art: "", g: "", ko: "좋아하다 · 사랑하다", ipa: "[ɛme]", exFr: "J'aime la musique française.", exKo: "저는 프랑스 음악을 좋아해요." }
      ]
    }
  ]
};
