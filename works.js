// 작품 데이터. 새 작품은 이 목록에 항목을 추가하고 images/ 폴더에 사진을 넣으면 됩니다.
// category: "exhibition"(개인전) | "project"(프로젝트) | "video"(영상)
window.WORKS = [
  {
    id: "path-of-danger",
    title: "위험의 길",
    year: 2024,
    category: "exhibition",
    info: "개인전, 온수공간, 서울",
    text: "",
    images: ["p03", "p04", "p05", "p06", "p07", "p08", "p09"]
  },
  {
    id: "table-for-dnd",
    title: "던전 앤 드래곤을 위한 테이블",
    year: 2023,
    category: "exhibition",
    info: "개인전, abms, 서울",
    text: "",
    images: ["p11", "p10", "p12", "p13"]
  },
  {
    id: "itda",
    title: "잇다 / 무동력 도자기 제작기기",
    year: 2021,
    category: "project",
    info: "단체전 「잇다」, 술술센터, 서울",
    text: "",
    images: ["p15"]
  },
  {
    id: "jige",
    title: "여행자를 위한 최첨단 지게",
    year: 2020,
    category: "project",
    info: "영등포 아트살롱 굿즈 펀딩 프로젝트, 서울",
    text: "",
    images: ["p17"],
    video: "ZVc2DU770WA"
  },
  {
    id: "survival-kit",
    title: "나만의 이동형 먹고사는 문제 해결키트 만들기",
    year: 2019,
    category: "project",
    info: "워크숍, 문래동 일대, 서울",
    text: "지역 작가들이 먹고사는 문제를 어떻게 해결하고 있는지 알아보고 자신만의 가지고 싶은 키트를 상상하는 워크숍을 진행하여 이를 토대로 작가 1명을 선정(DJing machine 보관 및 운반), 키트를 제작하였다.\n\n워크숍 진행을 위하여 이동형 커피바를 제작하여 커피를 마시며 워크숍을 진행할 수 있게 하였다.",
    images: ["p20", "p19", "p21", "p22"]
  },
  {
    id: "charming",
    title: "챠밍 시리즈",
    year: 2017,
    category: "project",
    info: "커피바, 테이블, 조명",
    text: "'챠밍 시리즈'는 2017년 '여과생활' 프로젝트의 경험을 기반으로 제작된 커피바를 비롯한 테이블, 조명등을 아우르는 작업물이다.\n\n우주선을 컨셉으로 한 커피바를 디자인하여 커피를 매개로 한 관객과의 커뮤니케이션을 통해 예술에 대한 이해와 관심도를 향상시키는 용도로 사용하기 위해 제작하였다.",
    images: ["p25", "p26", "p27"]
  },
  {
    id: "filtered-life",
    title: "여과생활",
    year: 2017,
    category: "project",
    info: "문래동 일대, 서울",
    text: "문래동 창작촌을 찾는 취재진들이 많아지고 그들에 의해 관광객 수가 증가하고 있다. 철공장들 틈바구니에 자리잡은 창작촌은 이색적인 풍경으로 소개되지만 막상 지역을 찾은 이들은 창작촌 자리에 서서 창작촌이 어디 있는지 찾고는 한다.\n\n지역을 이루는 엔지니어, 예술가, 거주민 등을 인터뷰하면서 문래 창작촌의 본 모습을 찾아본다. 머리에서 입을 거쳐 걸러져 나오는 말들을 텍스트로 옮기고 작가가 직접 읽어 나간다. 그리고 작가가 만들어낸 사운드 이펙터로 걸러 내거나 턴테이블을 통해서 알아 들을 수 없는 소리로 뒤바뀐다.",
    images: ["p29", "p28", "p31"]
  },
  {
    id: "site-specific-spectrum",
    title: "Site Specific Spectrum",
    year: 2016,
    category: "exhibition",
    info: "개인전, 문래예술공장 M30, 서울",
    text: "",
    review: {
      title: "<Site Specific Spectrum> – 특정성의 범주를 없앤 특정성에 대한 전시",
      author: "김훈예",
      text: "노정주 작가의 이번 전시 Site Specific Spectrum 은 소통의 기만성을 낱낱이 파헤치고 순진하게 마음 깊숙한 곳 파랑새처럼 남아있던 온전한 소통에의 희망을 갈기갈기 찢어놓는 듯한 작업이다. …\n\n작가 개인에게 매우 특정한 장소에서 매우 개인적인 특정 이야기를 담으므로서 오히려 장소를 한계짓던 \"특정성\"도, 장소의 성격을 한계짓던 \"특정성\"도, 범위를 한계짓던 \"특정성\"도 오히려 사라지게 한 매우 특정적인 장소 특정적 전시를 선보인 노정주 작가에게 박수를 보낸다."
    },
    images: ["p32", "p33", "p34"]
  },
  {
    id: "ing-ing-ing",
    title: "잉잉잉",
    year: 2014,
    category: "exhibition",
    info: "개인전, 정다방프로젝트, 서울",
    text: "잉여를 위한, 잉여에 의한, 잉여의.\n잉여; 쓰고 난 후 남은 것.\n\n작가로서의 삶, 그것이 제 역할이다. 하지만 뒷바라지 해준 부모의 시선에서는 그것이 제 역할이 아니다. 제 역할은 돈을 버는 것, 작가로서 돈을 버는 것이 나와 부모 모두를 충족시키는 제 역할이다. 그 전까지는 제 역할을 하지 못하는 '잉여인간'인 것이다.",
    images: ["p37"]
  },
  {
    id: "cheol-6334",
    title: "철이없다_6334",
    year: 2013,
    category: "exhibition",
    info: "LLRP : Live Learn Run Project_노정주, 박지훈 · 정다방프로젝트, 서울",
    text: "어른답다의 기준은 무엇이고 그것은 누가 결정하는 것인지에 대한 물음을 던지고 같이 고민해 볼 가치가 있다고 생각한다. 이번 프로젝트가 관객들에게 자신의 정체성을 찾고 나아가 개개인의 정체성을 되돌아보는 계기로써 활용되길 기대한다.",
    images: ["p39"],
    video: "l1eA9SKxIVU"
  },
  {
    id: "voelklingen",
    title: "VOELKLINGEN of ㄹ팍ㅇ갸ㅛ사ㅛ",
    year: 2014,
    category: "video",
    info: "1채널 영상, 30초",
    text: "푈클링겐에 다녀온지 몇달이 지났지만 작업에 참여했던 독일작가중에는 아무와도 연락이 되지 않는다... 작업실에서 푈클링겐을 불러본다.",
    images: ["p41"],
    video: "hAEzwa0MV6U"
  },
  {
    id: "mhfvqbak",
    title: "MHFVQBAK of 문래동",
    year: 2014,
    category: "video",
    info: "1채널 영상, 30초 · 푈클링겐 일대, 독일",
    text: "예술교류 프로젝트로 독일에 가게 되었는데 … 독일, 푈클링겐에서 문래동을 불러보았다. 아무도 대답은 없을 것이다.",
    images: ["p43"],
    video: "sT66XNlDEz8"
  },
  {
    id: "gemafum",
    title: "GEMAFUM of 사모님",
    year: 2014,
    category: "video",
    info: "1채널 영상, 32초 · 문래동 일대 옥상",
    text: "일본어로 'おくさん(옥상)'은 '사모님'이라는 뜻이다. 옥상에서 사모님을 불러보면 어떨까? 모르스 신호로 보내보면 재미있겠다. 누구와 소통하는지 전혀 모르겠는 사모님께...",
    images: ["p45"],
    video: "WJbvxU9TTyY"
  },
  {
    id: "nomadic-office",
    title: "Nomadic Office Project",
    year: 2013,
    category: "video",
    info: "LLRP_노정주, 박지훈 · 1채널 영상, 28초 · 문래동 일대",
    text: "30대의 두 남성은 직장에 다니지 않는다. 혹은 다니지 않을 것이다. 하지만 부모님은 내 아들이 정장 입은 번듯한 모습을 보고 싶어하신다. 어쩔 수 없다. 야외에서라도 오피스를 열어보자.",
    images: ["p47"],
    video: "ehmtu5IqBp4"
  }
];
