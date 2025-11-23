// data.js - 精灵宝钻人物及事件数据
const silmarillionData = {
  // 主要人物数据
  characters: {
    iluvatar: {
      id: "iluvatar",
      name: "伊露维塔",
      title: "一如·造物主",
      overview: "伊露维塔是一切存在的创造者，至高的神灵，创造了埃努（天使般的存在）并引导他们创造了一亚（宇宙）。",
      bio: "伊露维塔创造了所有埃努，并向他们展示了音乐主题。当米尔寇试图篡改主题时，伊露维塔创造了第二个和第三个主题来克服混乱。最终伊露维塔独自创造了精灵和人类，这令米尔寇嫉妒不已。",
      timeline: [
        { year: "创世之初", event: "创造埃努（天使）" },
        { year: "创世之初", event: "展示音乐主题，创造一亚（宇宙）" },
        { year: "创世之初", event: "独自创造精灵和人类" }
      ]
    },
    melkor: {
      id: "melkor",
      name: "米尔寇",
      title: "魔苟斯·黑暗大敌",
      overview: "曾经最强大的埃努，后来堕落成为中洲世界的黑暗大敌。他嫉妒伊露维塔的创造，试图破坏和控制一切。",
      bio: "米尔寇是第一个堕落的埃努，他嫉妒伊露维塔的创造，试图篡改伟大的音乐。进入一亚后，他不断破坏精灵和人类的觉醒，最终窃取精灵宝钻并引发了诺多族的大叛乱。",
      timeline: [
        { year: "创世之初", event: "篡改音乐主题，首次表现出叛逆" },
        { year: "双树纪元", event: "破坏精灵在奎维耶能的觉醒" },
        { year: "双树纪元", event: "杀死芬威，窃取精灵宝钻" },
        { year: "第一纪元终", event: "被维拉击败，逐出阿尔达" }
      ]
    },
    finwe: {
      id: "finwe",
      name: "芬威",
      title: "诺多族初代至高王",
      overview: "芬威是诺多族精灵的初代至高王，带领族人从奎维耶能西迁至阿门洲。他是费艾诺、芬国昐和菲纳芬的父亲。",
      bio: "芬威深深爱着光明双圣树的光芒，在维林诺的埃尔达玛建立了诺多族的主城提力安。他在米尔寇（魔苟斯）杀害双圣树后被杀害，他的死亡直接导致了诺多族的叛乱和离开阿门洲。",
      timeline: [
        { year: "双树纪元", event: "成为诺多族精灵的领袖" },
        { year: "双树纪元", event: "带领诺多族西迁至阿门洲" },
        { year: "双树纪元", event: "在提力安建立诺多族王国" },
        { year: "双树纪元", event: "第一任妻子弥瑞尔逝去" },
        { year: "双树纪元", event: "与茵迪斯再婚，生下芬国昐和菲纳芬" },
        { year: "双树纪元1495年", event: "被魔苟斯杀害于佛米诺斯" }
      ],
      children: ["feanor", "fingolfin", "finarfin"]
    },
    feanor: {
      id: "feanor",
      name: "费艾诺",
      title: "精灵宝钻创造者",
      overview: "费艾诺是芬威与弥瑞尔的长子，被誉为有史以来最伟大的诺多族精灵。他创造了蕴含双圣树光芒的精灵宝钻。",
      bio: "费艾诺才华横溢但性格骄傲偏激。在父亲被杀、宝钻被夺后，他发下可怕的誓言，率领大部分诺多族离开阿门洲，并犯下了第一次亲族残杀。他在与魔苟斯的第一次战争中阵亡。",
      timeline: [
        { year: "双树纪元1169年", event: "出生于提力安" },
        { year: "双树纪元", event: "创造腾格瓦文字" },
        { year: "双树纪元1450年", event: "铸造精灵宝钻" },
        { year: "双树纪元1495年", event: "发下费艾诺誓言" },
        { year: "双树纪元1495年", event: "领导阿尔达玛叛乱" },
        { year: "双树纪元1495年", event: "在澳阔泷迪犯下第一次亲族残杀" },
        { year: "第一纪元1年", event: "在魔苟斯袭击中于多尔露明阵亡" }
      ],
      children: ["maedhros", "maglor", "celegorm", "caranthir", "curufin", "amrod", "amras"]
    },
    fingolfin: {
      id: "fingolfin",
      name: "芬国昐",
      title: "诺多族至高王",
      overview: "芬国昐是芬威与茵迪斯的长子，费艾诺的同父异母弟弟。他在中洲成为诺多族的至高王。",
      bio: "芬国昐性格坚毅公正，虽与费艾诺有矛盾，但仍带领自己的子民跨越赫尔卡拉克斯冰峡前往中洲。他在中洲建立了王国，最终在与魔苟斯的单独决斗中英勇战死。",
      timeline: [
        { year: "双树纪元1190年", event: "出生于提力安" },
        { year: "双树纪元1495年", event: "带领族人穿越赫尔卡拉克斯冰峡" },
        { year: "第一纪元1年", event: "抵达中洲" },
        { year: "第一纪元20年", event: "成为中洲诺多族至高王" },
        { year: "第一纪元455年", event: "在骤火之战后单挑魔苟斯" },
        { year: "第一纪元455年", event: "与魔苟斯决斗中英勇战死" }
      ],
      children: ["fingon", "turgon", "aragon"]
    },
    finarfin: {
      id: "finarfin",
      name: "菲纳芬",
      title: "阿门洲诺多族王",
      overview: "菲纳芬是芬威与茵迪斯的次子，在诸子叛乱后选择留在阿门洲，成为那里的诺多族统治者。",
      bio: "菲纳芬性格温和，他的子民多与凡雅族和泰勒瑞族交好。在澳阔泷迪的亲族残杀后，他带领一部分诺多族返回维林诺，获得了维拉的宽恕。",
      timeline: [
        { year: "双树纪元1230年", event: "出生于提力安" },
        { year: "双树纪元", event: "与欧尔威的女儿埃雅玟结婚" },
        { year: "双树纪元1495年", event: "在澳阔泷迪后返回维林诺" },
        { year: "双树纪元之后", event: "成为阿门洲诺多族的统治者" }
      ],
      children: ["finrod", "angrod", "aegnor", "galadriel"]
    },
    maedhros: {
      id: "maedhros",
      name: "梅斯罗斯",
      title: "费艾诺长子",
      overview: "梅斯罗斯是费艾诺的长子，在父亲死后成为费艾诺众子的领袖。",
      bio: "梅斯罗斯曾一度被魔苟斯俘虏，后被芬巩救出。他建立了联盟对抗魔苟斯，但在泪雨之战中惨败。最终因费艾诺誓言的束缚，他与弟弟们抢夺精灵宝钻，导致其沉入大地，他自己也投火自尽。",
      timeline: [
        { year: "双树纪元", event: "出生于提力安" },
        { year: "第一纪元1年", event: "被魔苟斯俘虏" },
        { year: "第一纪元5年", event: "被芬巩救出，但失去右手" },
        { year: "第一纪元7年", event: "放弃诺多族至高王位给芬国昐" },
        { year: "第一纪元472年", event: "领导泪雨之战" },
        { year: "第一纪元587年", event: "抢夺精灵宝钻后投火自尽" }
      ]
    },
    turgon: {
      id: "turgon",
      name: "图尔巩",
      title: "刚多林之王",
      overview: "图尔巩是芬国昐的次子，建立了隐藏的精灵之城刚多林。",
      bio: "图尔巩受乌欧牟启示建立了隐秘城市刚多林，使其成为对抗魔苟斯最久的精灵王国。他的女儿伊缀尔嫁给了人类英雄图奥，他们的儿子埃雅仁迪尔成为了希望之星。",
      timeline: [
        { year: "双树纪元", event: "出生于提力安" },
        { year: "第一纪元50年", event: "发现图姆拉登山谷" },
        { year: "第一纪元116年", event: "刚多林建成" },
        { year: "第一纪元495年", event: "接待人类英雄胡奥与胡林" },
        { year: "第一纪元510年", event: "刚多林陷落，战死" }
      ],
      children: ["idor"]
    },
    galadriel: {
      id: "galadriel",
      name: "加拉德瑞尔",
      title: "罗斯洛立安夫人",
      overview: "加拉德瑞尔是菲纳芬的女儿，诺多族中最强大的女精灵之一，也是中洲历史的关键人物。",
      bio: "加拉德瑞尔是诺多族反叛中唯一幸存的领导者，她经历了整个第一、第二和第三纪元。她拥有能洞察人心的南雅之戒，在对抗索伦中发挥了关键作用。最终在第四纪元初离开中洲返回阿门洲。",
      timeline: [
        { year: "双树纪元", event: "出生于提力安" },
        { year: "第一纪元", event: "在多瑞亚斯向美丽安学习" },
        { year: "第二纪元", event: "与凯勒博恩结婚" },
        { year: "第二纪元750年", event: "建立埃region瑞吉安" },
        { year: "第三纪元1981年", event: "成为罗斯洛立安夫人" },
        { year: "第三纪元3019年", event: "在魔戒圣战中帮助魔戒远征队" },
        { year: "第四纪元120年", event: "离开中洲返回阿门洲" }
      ]
    },
    beren: {
      id: "beren",
      name: "贝伦",
      title: "人类英雄",
      overview: "贝伦是伊甸人中的英雄，与露西恩的爱情故事是中洲历史上最著名的人类与精灵的结合。",
      bio: "贝伦是巴拉希尔之子，属于伊甸人的贝奥家族。他与多瑞亚斯的精灵公主露西恩相爱，为了赢得她的手，完成了从魔苟斯王冠上取下一颗精灵宝钻的几乎不可能的任务。",
      timeline: [
        { year: "第一纪元374年", event: "出生在伊斯托拉德" },
        { year: "第一纪元460年", event: "遇见露西恩并相爱" },
        { year: "第一纪元464年", event: "从安格班逃脱并与露西恩重逢" },
        { year: "第一纪元466年", event: "从魔苟斯王冠上取下精灵宝钻" },
        { year: "第一纪元466年", event: "与露西恩结婚" },
        { year: "第一纪元503年", event: "去世" }
      ]
    },
    luthien: {
      id: "luthien",
      name: "露西恩",
      title: "多瑞亚斯公主",
      overview: "露西恩是辛葛与美丽安之女，被誉为中洲历史上最美的精灵女子，与人类贝伦的爱情故事传颂千古。",
      bio: "露西恩是多瑞亚斯王国的公主，拥有迈雅母亲美丽安赋予的特殊能力。她与人类英雄贝伦相爱，并帮助他完成了从魔苟斯那里夺取精灵宝钻的任务。",
      timeline: [
        { year: "双树纪元末期", event: "出生于多瑞亚斯" },
        { year: "第一纪元460年", event: "遇见贝伦并相爱" },
        { year: "第一纪元465年", event: "帮助贝伦潜入安格班" },
        { year: "第一纪元466年", event: "与贝伦一起从魔苟斯王冠上取下精灵宝钻" },
        { year: "第一纪元503年", event: "选择与贝伦一同死去，后被曼督斯复活" }
      ]
    },
    earendil: {
      id: "earendil",
      name: "埃雅仁迪尔",
      title: "希望之星",
      overview: "埃雅仁迪尔是图尔巩之女伊缀尔与人类英雄图奥之子，是连接精灵与人类两个种族的重要桥梁。",
      bio: "埃雅仁迪尔继承了父母双方的血统，既有精灵的永生特质又有伊甸人的勇气。他带着精灵宝钻航行至阿门洲，为中洲的精灵与人类祈求维拉的帮助。",
      timeline: [
        { year: "第一纪元503年", event: "出生于刚多林" },
        { year: "第一纪元510年", event: "刚多林陷落时逃离" },
        { year: "第一纪元538年", event: "与埃尔汶结婚" },
        { year: "第一纪元543年", event: "航海至阿门洲寻求维拉帮助" },
        { year: "第一纪元末", event: "被维拉选为天空中的星辰，携带精灵宝钻航行" }
      ],
      children: ["elrond", "elros"]
    },
    thingol: {
      id: "thingol",
      name: "辛葛",
      title: "多瑞亚斯之王",
      overview: "辛葛是帖勒瑞族精灵，多瑞亚斯王国的建立者和统治者，露西恩的父亲。",
      bio: "辛葛在伟大旅程中留在中洲，成为辛达族精灵的王。他在多瑞亚斯建立了强大的王国，并与迈雅美丽安结为夫妻。他禁止诺多族精灵在贝烈瑞安德使用昆雅语，并最终因精灵宝钻而被矮人杀害。",
      timeline: [
        { year: "双树纪元", event: "留在中洲，成为辛达族之王" },
        { year: "双树纪元", event: "与迈雅美丽安相遇并结婚" },
        { year: "双树纪元末期", event: "建立多瑞亚斯王国" },
        { year: "第一纪元502年", event: "被矮人为精灵宝钻所杀" }
      ]
    },
    hurin: {
      id: "hurin",
      name: "胡林",
      title: "多尔露明的领主",
      overview: "胡林是伊甸人中最坚韧的人类英雄之一，因在泪雨之战中被魔苟斯俘虏而闻名。",
      bio: "胡林是哈多家族的领袖，在泪雨之战中被魔苟斯俘虏。魔苟斯诅咒了他和他的家族，导致了图林·图伦拔的悲剧。尽管受到诅咒，胡林依然保持着对魔苟斯的反抗精神。",
      timeline: [
        { year: "第一纪元462年", event: "成为多尔露明的领主" },
        { year: "第一纪元472年", event: "在泪雨之战中被魔苟斯俘虏" },
        { year: "第一纪元500年左右", event: "被魔苟斯释放" },
        { year: "第一纪元502年", event: "将精灵宝钻带给辛葛" }
      ],
      children: ["túrin", "nienor"]
    }
  },

  // 主要事件时间线
  majorEvents: [
    {
      id: "creation",
      title: "伊露维塔创世",
      description: "伊露维塔创造埃努并展示音乐主题，米尔寇试图篡改但失败",
      year: "创世之初",
      relatedCharacters: ["iluvatar", "melkor"]
    },
    {
      id: "melkor-corruption",
      title: "米尔寇堕落",
      description: "米尔寇因嫉妒伊露维塔的创造而堕落，成为魔苟斯",
      year: "创世之初",
      relatedCharacters: ["melkor"]
    },
    {
      id: "elves-awakening",
      title: "精灵苏醒",
      description: "精灵在奎维耶能湖畔苏醒，成为首生儿女",
      year: "双树纪元1050年",
      relatedCharacters: []
    },
    {
      id: "great-journey",
      title: "伟大旅程",
      description: "精灵响应维拉召唤，开始前往阿门洲的伟大旅程",
      year: "双树纪元1102年-1152年",
      relatedCharacters: []
    },
    {
      id: "silmarils-creation",
      title: "精灵宝钻创造",
      description: "费艾诺创造出三颗蕴含双圣树光芒的精灵宝钻",
      year: "双树纪元1450年",
      relatedCharacters: ["feanor"]
    },
    {
      id: "stealing-silmarils",
      title: "魔苟斯窃取宝钻",
      description: "米尔寇杀死芬威并窃取精灵宝钻，双圣树被毁",
      year: "双树纪元1495年",
      relatedCharacters: ["melkor", "finwe", "feanor"]
    },
    {
      id: "feanor-oath",
      title: "费艾诺誓言",
      description: "费艾诺与其七子发下夺取精灵宝钻的可怕誓言",
      year: "双树纪元1495年",
      relatedCharacters: ["feanor"]
    },
    {
      id: "no-time-rebellion",
      title: "诺多族背叛",
      description: "费艾诺领导诺多族违背维拉意志离开阿门洲",
      year: "双树纪元1495年",
      relatedCharacters: ["feanor", "finwe", "fingolfin", "finarfin"]
    },
    {
      id: "first-kinslaying",
      title: "第一次亲族残杀",
      description: "费艾诺在澳阔泷迪港口攻击帖勒瑞族夺取船只",
      year: "双树纪元1495年",
      relatedCharacters: ["feanor"]
    },
    {
      id: "landing-middle-earth",
      title: "登陆中洲",
      description: "诺多族分别通过不同路线抵达中洲大陆",
      year: "第一纪元1年",
      relatedCharacters: ["feanor", "fingolfin", "finarfin"]
    },
    {
      id: "men-awakening",
      title: "人类苏醒",
      description: "人类在希尔多瑞恩苏醒，成为伊露维塔的次生儿女",
      year: "第一纪元300年左右",
      relatedCharacters: []
    },
    {
      id: "beren-luthien",
      title: "贝伦与露西恩的传说",
      description: "人类贝伦与精灵露西恩的爱情故事，成功从魔苟斯王冠上取下精灵宝钻",
      year: "第一纪元466年",
      relatedCharacters: ["beren", "luthien", "melkor"]
    },
    {
      id: "dagor-bragollach",
      title: "骤火之战",
      description: "魔苟斯发动突然袭击，打破了安格班之围",
      year: "第一纪元455年",
      relatedCharacters: ["melkor", "fingolfin"]
    },
    {
      id: "nirnaeth-arnoediad",
      title: "泪雨之战",
      description: "人类与精灵联盟对抗魔苟斯的决定性战役，以惨败告终",
      year: "第一纪元472年",
      relatedCharacters: ["maedhros", "hurin"]
    },
    {
      id: "fall-of-gondolin",
      title: "刚多林陷落",
      description: "魔苟斯军队攻破隐秘城市刚多林",
      year: "第一纪元510年",
      relatedCharacters: ["turgon"]
    },
    {
      id: "war-of-wrath",
      title: "愤怒之战",
      description: "维拉大军降临中洲，最终击败魔苟斯",
      year: "第一纪元末期",
      relatedCharacters: ["melkor"]
    }
  ],

  // 故事地图地点
  storyMapLocations: [
    {
      id: "valinor",
      name: "维林诺",
      description: "维拉居住之地，位于阿门洲西部，是精灵最初的家园",
      x: 85,
      y: 20,
      era: "双树纪元",
      significance: "精灵最初的家园，诺多族在此生活直到叛乱",
      events: [
        "精灵在此生活了数千载",
        "费艾诺在此创造精灵宝钻",
        "诺多族从此地出发返回中洲"
      ],
      type: "realm"
    },
    {
      id: "middle-earth",
      name: "中洲",
      description: "精灵与人类在阿尔达的主要居住地，包括贝烈瑞安德、刚多林等地",
      x: 50,
      y: 50,
      era: "第一纪元",
      significance: "精灵与人类的主要战场，对抗魔苟斯的主要地区",
      events: [
        "诺多族精灵返回此地对抗魔苟斯",
        "人类在此苏醒并与精灵相遇",
        "贝烈瑞安德诸次大战在此发生"
      ],
      type: "continent"
    },
    {
      id: "beleriand",
      name: "贝烈瑞安德",
      description: "中洲西部地区，第一纪元时期精灵王国的主要所在地",
      x: 40,
      y: 60,
      era: "第一纪元",
      significance: "精灵王国所在地，多次与魔苟斯的战争发生在这里",
      events: [
        "多个精灵王国在此建立",
        "安格班之围在此维持了四百多年",
        "最终在愤怒之战后沉入大海"
      ],
      type: "region"
    },
    {
      id: "gondolin",
      name: "刚多林",
      description: "图尔巩建立的隐秘城市，被称为“隐匿之城”",
      x: 45,
      y: 55,
      era: "第一纪元",
      significance: "最长久抵抗魔苟斯的精灵城市，最终陷落",
      events: [
        "图尔巩在乌欧牟指引下建立",
        "成为精灵抵抗魔苟斯的重要据点",
        "最终被背叛，城市陷落"
      ],
      type: "city"
    },
    {
      id: "doriath",
      name: "多瑞亚斯",
      description: "辛葛与美丽安统治的精灵王国，被美丽安环带保护",
      x: 35,
      y: 65,
      era: "第一纪元",
      significance: "强大的精灵王国，露西恩的家乡",
      events: [
        "辛葛与美丽安在此建立王国",
        "拒绝参与诺多族的誓言",
        "最终因精灵宝钻而陷落"
      ],
      type: "realm"
    },
    {
      id: "angband",
      name: "安格班",
      description: "魔苟斯在铁山脉中的要塞，是黑暗势力的中心",
      x: 55,
      y: 40,
      era: "第一纪元",
      significance: "魔苟斯的要塞，精灵宝钻被藏于此处",
      events: [
        "魔苟斯在此建造要塞",
        "费艾诺在此战死",
        "安格班之围持续了四百多年"
      ],
      type: "fortress"
    },
    {
      id: "menegroth",
      name: "明霓国斯",
      description: "多瑞亚斯的地下宫殿，辛葛与美丽安的王庭",
      x: 33,
      y: 67,
      era: "第一纪元",
      significance: "被誉为中洲最美丽的宫殿",
      events: [
        "辛葛的王座所在地",
        "贝伦在此首次遇见露西恩",
        "最终被矮人洗劫"
      ],
      type: "city"
    },
    {
      id: "tolkien",
      name: "托尔金",
      description: "连接贝烈瑞安德与东方的通道",
      x: 45,
      y: 70,
      era: "第一纪元",
      significance: "重要的地理通道",
      events: [
        "多次战役在此发生",
        "图林·图伦拔的传说与此地相关"
      ],
      type: "region"
    },
    {
      id: "nargothrond",
      name: "纳国斯隆德",
      description: "芬罗德·费拉贡德建立的地下要塞",
      x: 30,
      y: 60,
      era: "第一纪元",
      significance: "重要的精灵据点，后被格劳龙摧毁",
      events: [
        "芬罗德在此建立王国",
        "图林曾在此生活",
        "被格劳龙攻陷"
      ],
      type: "city"
    },
    {
      id: "numenor",
      name: "努门诺尔",
      description: "维拉为伊甸人建立的岛屿王国",
      x: 20,
      y: 30,
      era: "第二纪元",
      significance: "人类的巅峰文明，后因傲慢而沉没",
      events: [
        "伊甸人因帮助维拉而获赠此岛",
        "发展出高度文明",
        "最终因亚尔-法拉宗的傲慢而沉没"
      ],
      type: "realm"
    },
    {
      id: "edoras",
      name: "埃多拉斯",
      description: "洛汗国的首都，坐落于伊多拉斯平原",
      x: 60,
      y: 75,
      era: "第三纪元",
      significance: "洛汗国王的居所，拥有金色的大厅",
      events: [
        "洛汗国王在此统治",
        "希优顿王在此被甘道夫解救",
        "阿拉贡在此展示埃兰迪尔之光"
      ],
      type: "city"
    },
    {
      id: "rivendell",
      name: "幽谷",
      description: "埃尔隆德的居所，精灵的庇护所",
      x: 55,
      y: 60,
      era: "第三纪元",
      significance: "精灵的庇护所，最后同盟会议的召开地",
      events: [
        "埃尔隆德在此建立庇护所",
        "最后同盟会议在此召开",
        "魔戒远征队在此组建"
      ],
      type: "city"
    },
    {
      id: "rohan",
      name: "洛汗",
      description: "以养马闻名的人类王国",
      x: 60,
      y: 70,
      era: "第三纪元",
      significance: "刚铎的盟友，以骑兵闻名",
      events: [
        "伊奥梅尔率领洛汗骑兵参战",
        "希优顿王在佩兰诺平野之战中牺牲",
        "洛汗在魔戒圣战中发挥重要作用"
      ],
      type: "realm"
    },
    {
      id: "gondor",
      name: "刚铎",
      description: "努门诺尔人的流亡王国",
      x: 65,
      y: 70,
      era: "第三纪元",
      significance: "中洲南方的主要人类王国",
      events: [
        "刚铎建立并繁荣发展",
        "米那斯提力斯保卫战",
        "阿拉贡加冕为刚铎与阿尔诺的国王"
      ],
      type: "realm"
    }
  ],

  // 地理要素（山脉、河流、森林等）
  geographicFeatures: [
    {
      id: "mountains-iron",
      name: "铁山脉",
      description: "安格班所在的山脉，魔苟斯的要塞就建在这里",
      x1: 50,
      y1: 35,
      x2: 60,
      y2: 45,
      type: "mountain",
      significance: "魔苟斯的要塞所在地，是中洲北部的重要地理屏障"
    },
    {
      id: "mountains-erebor",
      name: "埃瑞博山",
      description: "孤山，矮人的王国所在地",
      x1: 75,
      y1: 55,
      x2: 77,
      y2: 57,
      type: "mountain",
      significance: "矮人王国所在地，史矛革的巢穴"
    },
    {
      id: "mountains-misty",
      name: "迷雾山脉",
      description: "横贯中洲的庞大山脉，是重要的地理分界线",
      x1: 50,
      y1: 40,
      x2: 70,
      y2: 80,
      type: "mountain",
      significance: "分隔中洲东西部的重要地理屏障，许多重要事件在此发生"
    },
    {
      id: "mountains-blue",
      name: "蓝色山脉",
      description: "位于中洲西部的山脉，矮人的家园之一",
      x1: 25,
      y1: 55,
      x2: 35,
      y2: 75,
      type: "mountain",
      significance: "矮人的家园，精灵三戒之一维雅的所在地"
    },
    {
      id: "forest-mirkwood",
      name: "黑森林",
      description: "大绿林，后被称为黑森林，瑟兰杜伊的王国",
      x1: 70,
      y1: 50,
      x2: 75,
      y2: 60,
      type: "forest",
      significance: "精灵王国所在地，曾被黑暗笼罩"
    },
    {
      id: "forest-fangorn",
      name: "范贡森林",
      description: "树须和恩特的家园",
      x1: 60,
      y1: 65,
      x2: 65,
      y2: 68,
      type: "forest",
      significance: "最古老的森林之一，恩特的家园"
    },
    {
      id: "forest-old-forest",
      name: "老林子",
      description: "位于夏尔边境的古老森林",
      x1: 55,
      y1: 75,
      x2: 60,
      y2: 78,
      type: "forest",
      significance: "充满神秘和危险的古老森林"
    },
    {
      id: "forest-tolien",
      name: "托尔金森林",
      description: "位于贝烈瑞安德的森林地带",
      x1: 35,
      y1: 68,
      x2: 40,
      y2: 72,
      type: "forest",
      significance: "贝烈瑞安德的重要森林区域"
    },
    {
      id: "river-anduin",
      name: "安都因河",
      description: "中洲最长的河流，被称为大河",
      x1: 65,
      y1: 40,
      x2: 65,
      y2: 80,
      type: "river",
      significance: "中洲最重要的河流，沿岸建立了许多重要城市"
    },
    {
      id: "river-sirion",
      name: "西瑞安河",
      description: "贝烈瑞安德的主要河流",
      x1: 35,
      y1: 60,
      x2: 45,
      y2: 75,
      type: "river",
      significance: "贝烈瑞安德的主要河流，多次战争的发生地"
    },
    {
      id: "river-barrow",
      name: "巴兰都因河",
      description: "夏尔和布理地区的边界河流",
      x1: 55,
      y1: 72,
      x2: 62,
      y2: 75,
      type: "river",
      significance: "夏尔的边界河流，霍比特人的家园附近"
    }
  ],

  // 家族关系图谱
  familyTree: {
    generations: [
      {
        id: "gen1",
        name: "创世与堕落",
        characters: ["iluvatar", "melkor"]
      },
      {
        id: "gen2",
        name: "精灵觉醒与西迁",
        characters: ["finwe"]
      },
      {
        id: "gen3",
        name: "诺多族王子",
        characters: ["feanor", "fingolfin", "finarfin"]
      },
      {
        id: "gen4",
        name: "费艾诺众子",
        characters: ["maedhros", "maglor", "celegorm", "caranthir", "curufin", "amrod", "amras"]
      },
      {
        id: "gen5",
        name: "芬国昐后代",
        characters: ["fingon", "turgon", "aragon"]
      },
      {
        id: "gen6",
        name: "菲纳芬后代",
        characters: ["finrod", "angrod", "aegnor", "galadriel"]
      },
      {
        id: "gen7",
        name: "人类与精灵的交汇",
        characters: ["beren", "luthien", "earendil", "hurin"]
      },
      {
        id: "gen8",
        name: "半精灵的选择",
        characters: ["elrond", "elros"]
      }
    ]
  },

  // 精灵与人类的故事线
  storylines: {
    elves: {
      name: "精灵故事线",
      description: "精灵作为伊露维塔的首生儿女，在中洲的历史中扮演了重要角色",
      keyEvents: [
        { year: "双树纪元1050年", event: "精灵在奎维耶能苏醒" },
        { year: "双树纪元1102年", event: "开始伟大旅程前往阿门洲" },
        { year: "双树纪元1495年", event: "诺多族大叛乱，离开维林诺" },
        { year: "第一纪元1年", event: "抵达中洲，建立王国" },
        { year: "第一纪元455年", event: "骤火之战，芬国昐战死" },
        { year: "第一纪元472年", event: "泪雨之战" },
        { year: "第一纪元510年", event: "刚多林陷落" },
        { year: "第一纪元末期", event: "愤怒之战，魔苟斯被击败" }
      ],
      abilities: [
        "不朽：精灵不会因年老而死亡，只有在受伤或极度悲伤时才会死去",
        "超凡的体能：比人类更强壮、更敏捷、更有耐力",
        "技艺精湛：在工艺、诗歌、音乐等方面具有非凡天赋",
        "语言天赋：能够掌握多种语言，包括昆雅语和辛达语",
        "魔法能力：部分精灵拥有魔法能力，如加拉德瑞尔的预见能力",
        "与自然的联系：能够感知自然的变化，与动植物建立联系"
      ]
    },
    men: {
      name: "人类故事线",
      description: "人类作为伊露维塔的次生儿女，虽然寿命短暂但充满活力和勇气",
      keyEvents: [
        { year: "第一纪元300年左右", event: "人类在希尔多瑞恩苏醒" },
        { year: "第一纪元310年", event: "首批人类向东迁移，遇到精灵" },
        { year: "第一纪元466年", event: "贝伦与露西恩的传说" },
        { year: "第一纪元510年", event: "胡林家族的悲剧" },
        { year: "第一纪元末期", event: "伊甸人协助维拉击败魔苟斯" },
        { year: "第二纪元", event: "伊甸人的后裔建立努门诺尔岛国" }
      ],
      abilities: [
        "有限的生命周期：虽然寿命较短，但这种限制使他们更加珍惜时间",
        "适应性强：比精灵更快适应环境变化",
        "成长迅速：在较短时间内达到身心成熟",
        "自由意志：拥有选择自己命运的自由，不受命运束缚",
        "勇气：面对危险时展现出非凡的勇气",
        "创新精神：不断探索和创新，推动文明发展"
      ]
    },
    dwarves: {
      name: "矮人故事线",
      description: "矮人是由维拉奥力创造的种族，以精湛的工艺和对宝藏的热爱而闻名",
      keyEvents: [
        { year: "双树纪元1050年", event: "奥力创造矮人" },
        { year: "双树纪元末期", event: "矮人苏醒，伊露维塔收养他们" },
        { year: "第一纪元", event: "矮人与精灵建立贸易关系" },
        { year: "第一纪元502年", event: "矮人因精灵宝钻杀死辛葛" },
        { year: "第一纪元末期", event: "部分矮人迁往蓝色山脉" }
      ],
      abilities: [
        "工艺技能：无与伦比的锻造和工艺技能，能制作出精美绝伦的物品",
        "挖掘能力：擅长挖掘和建造地下城市",
        "长寿：寿命远超人类，但不如精灵不朽",
        "战斗技能：在战斗中勇猛顽强，尤其擅长使用战斧",
        "宝藏感知：对贵金属和宝石有天然的感知能力",
        "固执坚韧：性格坚韧不拔，一旦下定决心很难改变"
      ]
    }
  }
};