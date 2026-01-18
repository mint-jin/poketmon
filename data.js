const pokemonData = [
    // --- Gen 1 & Classics ---
    {
        id: 1, name: "이상해씨", desc: "태어날 때부터 등에 이상한 씨앗이 심어져 있다.",
        evolution: [{ name: "이상해씨", id: 1 }, { name: "이상해풀", id: 2 }, { name: "이상해꽃", id: 3 }]
    },
    {
        id: 4, name: "파이리", desc: "태어날 때부터 꼬리의 불꽃이 타오르고 있다.",
        evolution: [{ name: "파이리", id: 4 }, { name: "리자드", id: 5 }, { name: "리자몽", id: 6 }]
    },
    {
        id: 6, name: "리자몽", desc: "지상 1400미터까지 날개를 사용하여 날 수 있다.",
        evolution: [{ name: "파이리", id: 4 }, { name: "리자드", id: 5 }, { name: "리자몽", id: 6 }]
    },
    {
        id: 7, name: "꼬부기", desc: "긴 목을 등껍질 안에 움츠릴 때 강한 물대포를 발사한다.",
        evolution: [{ name: "꼬부기", id: 7 }, { name: "어니부기", id: 8 }, { name: "거북왕", id: 9 }]
    },
    {
        id: 25, name: "피카츄", desc: "지우의 영원한 파트너. 볼에 전기 주머니가 있다.",
        evolution: [{ name: "피츄", id: 172 }, { name: "피카츄", id: 25 }, { name: "라이츄", id: 26 }]
    },
    {
        id: 52, name: "나옹", desc: "반짝이는 동전을 매우 좋아한다. 로켓단의 마스코트.",
        evolution: [{ name: "나옹", id: 52 }, { name: "페르시온", id: 53 }]
    },
    {
        id: 54, name: "고라파덕", desc: "항상 두통에 시달리며, 통증이 심해지면 염력을 쓴다.",
        evolution: [{ name: "고라파덕", id: 54 }, { name: "골덕", id: 55 }]
    },
    {
        id: 68, name: "괴력몬", desc: "4개의 팔을 사용하여 어떤 상대라도 던져버린다.",
        evolution: [{ name: "알통몬", id: 66 }, { name: "근육몬", id: 67 }, { name: "괴력몬", id: 68 }]
    },
    {
        id: 79, name: "야돈", desc: "꼬리를 강에 넣고 멍하니 있다. 꼬리에 맛이 느껴지지 않는다.",
        evolution: [{ name: "야돈", id: 79 }, { name: "야도란", id: 80 }, { name: "야도킹", id: 199 }]
    },
    {
        id: 94, name: "팬텀", desc: "그림자에 숨어들어서 먹이를 노리는 고스트 포켓몬.",
        evolution: [{ name: "고오스", id: 92 }, { name: "고우스트", id: 93 }, { name: "팬텀", id: 94 }]
    },
    {
        id: 95, name: "롱스톤", desc: "땅속을 시속 80km로 파고들며 먹이를 찾는다.",
        evolution: [{ name: "롱스톤", id: 95 }, { name: "강철톤", id: 208 }]
    },
    {
        id: 129, name: "잉어킹", desc: "세상에서 제일 약하고 한심한 포켓몬으로 알려져 있다.",
        evolution: [{ name: "잉어킹", id: 129 }, { name: "갸라도스", id: 130 }]
    },
    {
        id: 130, name: "갸라도스", desc: "엄청난 파괴 본능을 가지고 있는 흉폭한 포켓몬.",
        evolution: [{ name: "잉어킹", id: 129 }, { name: "갸라도스", id: 130 }]
    },
    {
        id: 131, name: "라프라스", desc: "사람을 태우고 바다를 건너는 것을 좋아한다.",
        evolution: [{ name: "라프라스", id: 131 }]
    },
    {
        id: 132, name: "메타몽", desc: "몸의 세포를 재구성하여 무엇으로도 변신할 수 있다.",
        evolution: [{ name: "메타몽", id: 132 }]
    },
    {
        id: 133, name: "이브이", desc: "진화의 가능성이 무궁무진한 포켓몬.",
        evolution: [{ name: "이브이", id: 133 }, { name: "다양한 진화형", id: 134 }]
    },
    {
        id: 134, name: "샤미드", desc: "물가에 살며, 물에 녹아들어 모습을 감출 수 있다.",
        evolution: [{ name: "이브이", id: 133 }, { name: "샤미드", id: 134 }]
    },
    {
        id: 143, name: "잠만보", desc: "하루에 400kg의 먹이를 먹지 않으면 배가 차지 않는다.",
        evolution: [{ name: "먹고자", id: 446 }, { name: "잠만보", id: 143 }]
    },
    {
        id: 149, name: "망나뇽", desc: "넓은 바다를 자유롭게 날아다니는 바다의 화신.",
        evolution: [{ name: "미뇽", id: 147 }, { name: "신뇽", id: 148 }, { name: "망나뇽", id: 149 }]
    },
    {
        id: 150, name: "뮤츠", desc: "뮤의 유전자를 재구성하여 만들어진 포켓몬.",
        evolution: [{ name: "뮤츠", id: 150 }]
    },
    {
        id: 151, name: "뮤", desc: "모든 포켓몬의 유전자를 가지고 있다고 전해진다.",
        evolution: [{ name: "뮤", id: 151 }]
    },

    // --- Gen 2~7 Highlights ---
    {
        id: 172, name: "피츄", desc: "아직 전기를 능숙하게 다루지 못해 가끔 실수로 방전한다.",
        evolution: [{ name: "피츄", id: 172 }, { name: "피카츄", id: 25 }, { name: "라이츄", id: 26 }]
    },
    {
        id: 175, name: "토게피", desc: "껍질 안에 행복이 가득 차 있다고 전해진다.",
        evolution: [{ name: "토게피", id: 175 }, { name: "토게틱", id: 176 }, { name: "토게키스", id: 468 }]
    },
    {
        id: 202, name: "마자용", desc: "참기 포켓몬. 공격을 받으면 부풀어 올라 반격한다.",
        evolution: [{ name: "마자", id: 360 }, { name: "마자용", id: 202 }]
    },
    {
        id: 212, name: "핫삼", desc: "강철의 몸을 가지고 있으며 집게로 무엇이든 부순다.",
        evolution: [{ name: "스라크", id: 123 }, { name: "핫삼", id: 212 }]
    },
    {
        id: 248, name: "마기라스", desc: "산 하나를 붕괴시킬 정도의 힘을 가지고 있다.",
        evolution: [{ name: "애버라스", id: 246 }, { name: "데기라스", id: 247 }, { name: "마기라스", id: 248 }]
    },
    {
        id: 249, name: "루기아", desc: "바다의 신이라 전해진다. 강한 힘을 억제하기 위해 깊은 바다에서 지낸다.",
        evolution: [{ name: "루기아", id: 249 }]
    },
    {
        id: 250, name: "칠색조", desc: "무지개색 날개를 가지고 있으며, 보는 사람에게 행복을 줘요.",
        evolution: [{ name: "칠색조", id: 250 }]
    },
    {
        id: 282, name: "가디안", desc: "트레이너를 지키기 위해서라면 사이코패워를 모두 사용한다.",
        evolution: [{ name: "랄토스", id: 280 }, { name: "킬리아", id: 281 }, { name: "가디안", id: 282 }]
    },
    {
        id: 384, name: "레쿠쟈", desc: "오존층을 날아다니며 지상의 모습을 지켜보고 있다.",
        evolution: [{ name: "레쿠쟈", id: 384 }]
    },
    {
        id: 393, name: "팽도리", desc: "자존심이 강해서 트레이너의 지시를 잘 듣지 않기도 한다.",
        evolution: [{ name: "팽도리", id: 393 }, { name: "팽태자", id: 394 }, { name: "엠페르트", id: 395 }]
    },
    {
        id: 445, name: "한카리아스", desc: "음속으로 하늘을 날 수 있다. 난천의 에이스 포켓몬.",
        evolution: [{ name: "딥상어동", id: 443 }, { name: "한바이트", id: 444 }, { name: "한카리아스", id: 445 }]
    },
    {
        id: 448, name: "루카리오", desc: "파동을 느껴서 보이지 않는 상대의 움직임도 알 수 있다.",
        evolution: [{ name: "리오르", id: 447 }, { name: "루카리오", id: 448 }]
    },
    {
        id: 479, name: "로토무", desc: "전자기기에 들어가서 장난치는 것을 좋아한다.",
        evolution: [{ name: "로토무", id: 479 }]
    },
    {
        id: 658, name: "개굴닌자", desc: "닌자처럼 신출귀몰하다. 물을 압축해 만든수리검을 날린다.",
        evolution: [{ name: "개구마르", id: 656 }, { name: "개굴반장", id: 657 }, { name: "개굴닌자", id: 658 }]
    },
    {
        id: 700, name: "님피아", desc: "리본 모양의 더듬이로 상대의 적의를 없앤다.",
        evolution: [{ name: "이브이", id: 133 }, { name: "님피아", id: 700 }]
    },
    {
        id: 778, name: "따라큐", desc: "무서운 모습을 낡은 천으로 가리고 있다.",
        evolution: [{ name: "따라큐", id: 778 }]
    },

    // --- Gen 8 (Journeys) ---
    {
        id: 809, name: "멜메탈", desc: "철을 만들어내는 능력을 가졌다. 지우의 포켓몬.",
        evolution: [{ name: "멜탄", id: 808 }, { name: "멜메탈", id: 809 }]
    },
    {
        id: 810, name: "흥나숭", desc: "스틱으로 리듬을 타면 초목이 생기를 되찾는다.",
        evolution: [{ name: "흥나숭", id: 810 }, { name: "채키몽", id: 811 }, { name: "고릴타", id: 812 }]
    },
    {
        id: 813, name: "염버니", desc: "다리 힘이 뛰어나서 뛰어다니며 불꽃을 일으킨다.",
        evolution: [{ name: "염버니", id: 813 }, { name: "래비풋", id: 814 }, { name: "에이스번", id: 815 }]
    },
    {
        id: 815, name: "에이스번", desc: "고우의 파트너! 화염의 축구공을 리프팅해서 공격한다.",
        evolution: [{ name: "염버니", id: 813 }, { name: "래비풋", id: 814 }, { name: "에이스번", id: 815 }]
    },
    {
        id: 816, name: "울머기", desc: "겁이 많아서 물에 닿으면 투명해져서 숨어버린다.",
        evolution: [{ name: "울머기", id: 816 }, { name: "누겔레온", id: 817 }, { name: "인텔리레온", id: 818 }]
    },
    {
        id: 818, name: "인텔리레온", desc: "손가락에서 물을 분사하여 마하 3의 속도로 저격한다.",
        evolution: [{ name: "울머기", id: 816 }, { name: "누겔레온", id: 817 }, { name: "인텔리레온", id: 818 }]
    },
    {
        id: 823, name: "아머까오", desc: "가라르의 하늘을 지배하는 까마귀 포켓몬.",
        evolution: [{ name: "파라꼬", id: 821 }, { name: "파크로우", id: 822 }, { name: "아머까오", id: 823 }]
    },
    {
        id: 835, name: "멍파치", desc: "움직이는 것을 보면 쫓아가고 싶어하는 강아지 포켓몬.",
        evolution: [{ name: "멍파치", id: 835 }, { name: "펄스멍", id: 836 }]
    },
    {
        id: 865, name: "창파나이트", desc: "파가 시들면 은퇴한다. 기사도 정신을 중요하게 여긴다.",
        evolution: [{ name: "파오리(가라르)", id: null, image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/83.png" }, { name: "창파나이트", id: 865 }]
    },
    {
        id: 877, name: "모르페코", desc: "배가 고프면 모습이 바뀌고 성격이 난폭해진다.",
        evolution: [{ name: "모르페코", id: 877 }]
    },
    {
        id: 882, name: "어래곤", desc: "고대 포켓몬. 턱의 힘이 엄청나서 무엇이든 물어뜯는다.",
        evolution: [{ name: "어래곤", id: 882 }]
    },
    {
        id: 887, name: "드래펄트", desc: "뿔의 구멍에 드런치를 넣고 마하의 속도로 날린다.",
        evolution: [{ name: "드라꼰", id: 885 }, { name: "드런치", id: 886 }, { name: "드래펄트", id: 887 }]
    },
    {
        id: 888, name: "자시안", desc: "전설의 영웅. 낡은 검을 물고 무장한다.",
        evolution: [{ name: "자시안", id: 888 }]
    },
    {
        id: 889, name: "자마젠타", desc: "전설의 영웅. 몸이 방패처럼 단단하다.",
        evolution: [{ name: "자마젠타", id: 889 }]
    },
    {
        id: 890, name: "무한다이노", desc: "가라르 지방의 에너지를 흡수하는 거대한 전설의 포켓몬.",
        evolution: [{ name: "무한다이노", id: 890 }]
    }
];

function getPokemonImage(id) {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}
