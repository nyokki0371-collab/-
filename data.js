/**
 * 経穴学習Webアプリ 経脈データファイル (data.js)
 * すべての経脈データ・属性選択肢をこの1ファイルで統一管理します。
 */

// 5要穴（五要穴）の選択肢定義（循環順）
const KANAME5_OPTIONS = ["", "原穴", "郄穴", "絡穴", "募穴", "兪穴"];

// 五兪穴の選択肢定義（循環順）
const GUYU_OPTIONS = ["", "井穴", "滎穴", "兪穴", "経穴", "合穴"];

// 全経脈データリスト
const MERIDIANS = [
  // ==========================================
  // 1. 督脈（GV） - 28穴
  // ==========================================
  {
    id: "GV",
    name: "督脈",
    shortName: "GV",
    totalCount: 28,
    points: [
      {
        code: "GV1",
        name: "長強",
        yomi: "ちょうきょう",
        locationRaw: "会陰部、尾骨の下方、(尾骨)端と[肛門]の中央",
        kaname5: "絡穴",
        guyu: ""
      },
      {
        code: "GV2",
        name: "腰兪",
        yomi: "ようゆ",
        locationRaw: "仙骨部、後正中線上、(仙骨裂孔)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV3",
        name: "腰陽関",
        yomi: "こしようかん",
        locationRaw: "腰部、後正中線上、第(4腰)椎棘突起下方の陥凹部",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV4",
        name: "命門",
        yomi: "めいもん",
        locationRaw: "腰部、後正中線上、第(2腰)椎棘突起下方の陥凹部",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV5",
        name: "懸枢",
        yomi: "けんすう",
        locationRaw: "腰部、後正中線上、第(1腰)椎棘突起下方の陥凹部",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV6",
        name: "脊中",
        yomi: "せきちゅう",
        locationRaw: "上背部、後正中線上、第(11胸)椎棘突起下方の陥凹部",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV7",
        name: "中枢",
        yomi: "ちゅうすう",
        locationRaw: "上背部、後正中線上、第(10胸)椎棘突起下方の陥凹部",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV8",
        name: "筋縮",
        yomi: "きんしゅく",
        locationRaw: "上背部、後正中線上、第(9胸)椎棘突起下方の陥凹部",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV9",
        name: "至陽",
        yomi: "しよう",
        locationRaw: "上背部、後正中線上、第(7胸)椎棘突起下方の陥凹部",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV10",
        name: "霊台",
        yomi: "れいだい",
        locationRaw: "上背部、後正中線上、第(6胸)椎棘突起下方陥凹部",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV11",
        name: "神道",
        yomi: "しんどう",
        locationRaw: "上背部、後正中線上、第(5胸)椎棘突起下方の陥凹部",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV12",
        name: "身柱",
        yomi: "しんちゅう",
        locationRaw: "上背部、後正中線上、第(3胸)椎棘突起下方の陥凹部",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV13",
        name: "陶道",
        yomi: "とうどう",
        locationRaw: "上背部、後正中線上、第(1胸)椎棘突起下方の陥凹部",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV14",
        name: "大椎",
        yomi: "だいつい",
        locationRaw: "後頸部、後正中線上、第(7頸)椎棘突起下方の陥凹部",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV15",
        name: "瘂門",
        yomi: "あもん",
        locationRaw: "後頸部、後正中線上、第(2頸)椎棘突起[上方]の陥凹部",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV16",
        name: "風府",
        yomi: "ふうふ",
        locationRaw: "後頸部、後正中線上、[外後頭隆起]の直下、左右の(僧帽筋)間の陥凹部",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV17",
        name: "脳戸",
        yomi: "のうこ",
        locationRaw: "頭部、[外後頭隆起]上方の陥凹部",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV18",
        name: "強間",
        yomi: "きょうかん",
        locationRaw: "頭部、後正中線上、[後髪際]の上方(4寸)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV19",
        name: "後頂",
        yomi: "ごちょう",
        locationRaw: "頭部、後正中線上、[後髪際]の上方(5寸5分)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV20",
        name: "百会",
        yomi: "ひゃくえ",
        locationRaw: "頭部、前正中線上、[前髪際]の後方(5寸)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV21",
        name: "前頂",
        yomi: "ぜんちょう",
        locationRaw: "頭部、前正中線上、[前髪際]の後方(3寸5分)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV22",
        name: "顖会",
        yomi: "しんえ",
        locationRaw: "頭部、前正中線上、[前髪際]の後方(2寸)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV23",
        name: "上星",
        yomi: "じょうせい",
        locationRaw: "頭部、前正中線上、[前髪際]の後方(1寸)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV24",
        name: "神庭",
        yomi: "しんてい",
        locationRaw: "頭部、前正中線上、[前髪際]の後方(5分)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV25",
        name: "素髎",
        yomi: "そりょう",
        locationRaw: "顔面部、(鼻)の尖端",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV26",
        name: "水溝",
        yomi: "すいこう",
        locationRaw: "顔面部、(人中溝)の中点　*別説:(人中溝)の上から(3分の1)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV27",
        name: "兌端",
        yomi: "だたん",
        locationRaw: "顔面部、[上唇結節上縁]の(中点)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GV28",
        name: "齦交",
        yomi: "ぎんこう",
        locationRaw: "顔面部、[上歯齦]、(上唇小帯)の接合部",
        kaname5: "",
        guyu: ""
      }
    ]
  },

  // ==========================================
  // 2. 手の少陰心経（HT） - 9穴
  // ==========================================
  {
    id: "HT",
    name: "手の少陰心経",
    shortName: "HT",
    totalCount: 9,
    points: [
      {
        code: "HT-1",
        name: "極泉",
        yomi: "きょくせん",
        locationRaw: "腋窩、(腋窩中央)、(腋窩動脈)拍動部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "HT-2",
        name: "青霊",
        yomi: "せいれい",
        locationRaw: "上腕内側面、(上腕二頭筋)の[内]側縁、肘窩横紋の上方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "HT-3",
        name: "少海",
        yomi: "しょうかい",
        locationRaw: "肘前内側、(上腕骨内側上顆)の[前]縁、(肘窩横紋)と同じ高さ。",
        kaname5: "",
        guyu: "合穴"
      },
      {
        code: "HT-4",
        name: "霊道",
        yomi: "れいどう",
        locationRaw: "前腕前内側、(尺側手根屈筋腱)の[橈]側縁、手関節掌側横紋の上方(1寸5分)。",
        kaname5: "",
        guyu: "経穴"
      },
      {
        code: "HT-5",
        name: "通里",
        yomi: "つうり",
        locationRaw: "前腕前内側、[尺側手根屈筋腱]の[橈]側縁、手関節掌側横紋の上方(1寸)。",
        kaname5: "絡穴",
        guyu: ""
      },
      {
        code: "HT-6",
        name: "陰郄",
        yomi: "いんげき",
        locationRaw: "前腕前内側、[尺側手根屈筋腱]の[橈]側縁、手関節掌側横紋の上方(5分)。",
        kaname5: "郄穴",
        guyu: ""
      },
      {
        code: "HT-7",
        name: "神門",
        yomi: "しんもん",
        locationRaw: "手関節前内側、(尺側手根屈筋腱)の[橈]側縁、[手関節掌側横紋上]。",
        kaname5: "原穴",
        guyu: "兪穴"
      },
      {
        code: "HT-8",
        name: "少府",
        yomi: "しょうふ",
        locationRaw: "手掌、第[5中手指節]関節の[近位]端と同じ高さ、第(4)・第(5)[中手]骨の間。",
        kaname5: "",
        guyu: "滎穴"
      },
      {
        code: "HT-9",
        name: "少衝",
        yomi: "しょうしょう",
        locationRaw: "(小指)、末節骨(橈)側、爪甲角の近位[外方1分](指寸)、爪甲橈側縁の垂線と爪甲基底部の水平線との交点。",
        kaname5: "",
        guyu: "井穴"
      }
    ]
  },

  // ==========================================
  // 3. 任脈（CV） - 24穴
  // ==========================================
  {
    id: "CV",
    name: "任脈",
    shortName: "CV",
    totalCount: 24,
    points: [
      {
        code: "CV-1",
        name: "会陰",
        yomi: "えいん",
        locationRaw: "会陰部、男性は[陰囊根部]と(肛門)を結ぶ線の中点。女性は[後陰唇交連]と(肛門)を結ぶ線の中点。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-2",
        name: "曲骨",
        yomi: "きょっこつ",
        locationRaw: "下腹部、前正中線上、(恥骨結合)上縁。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-3",
        name: "中極",
        yomi: "ちゅうきょく",
        locationRaw: "下腹部、前正中線上、臍中央の下方(4寸)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-4",
        name: "関元",
        yomi: "かんげん",
        locationRaw: "下腹部、前正中線上、臍中央の下方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-5",
        name: "石門",
        yomi: "せきもん",
        locationRaw: "下腹部、前正中線上、臍中央の下方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-6",
        name: "気海",
        yomi: "きかい",
        locationRaw: "下腹部、前正中線上、臍中央の下方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-7",
        name: "陰交",
        yomi: "いんこう",
        locationRaw: "下腹部、前正中線上、臍中央の(下方1寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-8",
        name: "神闕",
        yomi: "しんけつ",
        locationRaw: "上腹部、(臍)の中央。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-9",
        name: "水分",
        yomi: "すいぶん",
        locationRaw: "上腹部、前正中線上。臍中央の上方(1寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-10",
        name: "下脘",
        yomi: "げかん",
        locationRaw: "上腹部、前正中線上、臍中央の上方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-11",
        name: "建里",
        yomi: "けんり",
        locationRaw: "上腹部、前正中線上、臍中央の上方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-12",
        name: "中脘",
        yomi: "ちゅうかん",
        locationRaw: "上腹部、前正中線上、臍中央の上方(4寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-13",
        name: "上脘",
        yomi: "じょうかん",
        locationRaw: "上腹部、前正中線上、臍中央の上方(5寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-14",
        name: "巨闕",
        yomi: "こけつ",
        locationRaw: "上腹部、前正中線上、臍中央の上方(6寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-15",
        name: "鳩尾",
        yomi: "きゅうび",
        locationRaw: "上腹部、前正中線上、(胸骨体下端)の下方[1寸]。",
        kaname5: "絡穴",
        guyu: ""
      },
      {
        code: "CV-16",
        name: "中庭",
        yomi: "ちゅうてい",
        locationRaw: "前胸部、前正中線上、[胸骨体下端]。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-17",
        name: "膻中",
        yomi: "だんちゅう",
        locationRaw: "前胸部、前正中線上、第(4)肋間と同じ高さ。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-18",
        name: "玉堂",
        yomi: "ぎょくどう",
        locationRaw: "前胸部、前正中線上、第(3)肋間と同じ高さ。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-19",
        name: "紫宮",
        yomi: "しきゅう",
        locationRaw: "前胸部、前正中線上、第(2)肋間と同じ高さ。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-20",
        name: "華蓋",
        yomi: "かがい",
        locationRaw: "前胸部、前正中線上、第(1)肋間と同じ高さ。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-21",
        name: "璇璣",
        yomi: "せんき",
        locationRaw: "前胸部、前正中線上、(胸骨柄)中央の下方(1寸)、(胸骨角)と同じ高さ。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-22",
        name: "天突",
        yomi: "てんとつ",
        locationRaw: "前頸部、前正中線上、(胸骨柄上縁)の陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-23",
        name: "廉泉",
        yomi: "れんせん",
        locationRaw: "前頸部、前正中線上、(舌骨)の上方、(舌骨上窩)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "CV-24",
        name: "承漿",
        yomi: "しょうしょう",
        locationRaw: "顔面部、(オトガイ唇溝)の中央。",
        kaname5: "",
        guyu: ""
      }
    ]
  },

  // ==========================================
  // 4. 手の太陰肺経（LU） - 11穴
  // ==========================================
  {
    id: "LU",
    name: "手の太陰肺経",
    shortName: "LU",
    totalCount: 11,
    points: [
      {
        code: "LU-1",
        name: "中府",
        yomi: "ちゅうふ",
        locationRaw: "前胸部、第(1)肋間と同じ高さ、鎖骨下窩の外側、前正中線の外方(6寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "LU-2",
        name: "雲門",
        yomi: "うんもん",
        locationRaw: "前胸部、鎖骨下窩の陥凹部、(烏口突起)の内方、前正中線の外方(6寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "LU-3",
        name: "天府",
        yomi: "てんぷ",
        locationRaw: "上腕前外側、(上腕二頭筋)外側縁、腋窩横紋前端の下方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "LU-4",
        name: "侠白",
        yomi: "きょうはく",
        locationRaw: "上腕前外側、[上腕二頭筋]外側縁、腋窩横紋前端の下方(4寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "LU-5",
        name: "尺沢",
        yomi: "しゃくたく",
        locationRaw: "肘前部、肘窩横紋上、(上腕二頭筋腱)外方の陥凹部。",
        kaname5: "",
        guyu: "合穴"
      },
      {
        code: "LU-6",
        name: "孔最",
        yomi: "こうさい",
        locationRaw: "前腕前外側、[尺沢]と[太淵]を結ぶ線上、手関節掌側横紋の上方(7寸)。",
        kaname5: "郄穴",
        guyu: ""
      },
      {
        code: "LU-7",
        name: "列欠",
        yomi: "れっけつ",
        locationRaw: "前腕橈側、[長母指外転筋腱]と[短母指伸筋腱]の間手関節掌側横紋の上方(1寸5分)。",
        kaname5: "絡穴",
        guyu: ""
      },
      {
        code: "LU-8",
        name: "経渠",
        yomi: "けいきょ",
        locationRaw: "前腕前外側、橈骨下端の橈側で外側に最も突出した部位と[橈骨]動脈の間、手関節掌側横紋の上方(1寸)。",
        kaname5: "",
        guyu: "経穴"
      },
      {
        code: "LU-9",
        name: "太淵",
        yomi: "たいえん",
        locationRaw: "手関節前外側、[橈骨茎状突起]と[舟状骨]の間、(長母指外転筋腱)の尺側陥凹部",
        kaname5: "原穴",
        guyu: "兪穴"
      },
      {
        code: "LU-10",
        name: "魚際",
        yomi: "ぎょさい",
        locationRaw: "手掌、第(1中手骨)中点の橈側、赤白肉際。",
        kaname5: "",
        guyu: "滎穴"
      },
      {
        code: "LU-11",
        name: "少商",
        yomi: "しょうしょう",
        locationRaw: "[母]指末節骨橈側、爪甲角の近位[外方1分]【指寸】、爪甲橈側縁の垂線と爪甲基底部の水平線との交点",
        kaname5: "",
        guyu: "井穴"
      }
    ]
  },
  // ==========================================
  // 5. 手の太陽小腸経（SI） - 19穴
  // ==========================================
  {
    id: "SI",
    name: "手の太陽小腸経",
    shortName: "SI",
    totalCount: 19,
    points: [
      {
        code: "SI1",
        name: "少沢",
        yomi: "しょうたく",
        locationRaw: "（小）指、末節骨（尺）側、爪甲角の近位[内方1分]【指寸】、爪甲尺側縁の垂線と爪甲基底部の水平線との交点。",
        kaname5: "",
        guyu: "井穴"
      },
      {
        code: "SI2",
        name: "前谷",
        yomi: "ぜんこく",
        locationRaw: "[小指]、第[5中手指節関節尺]側の（遠位）陥凹部、赤白肉際。",
        kaname5: "",
        guyu: "滎穴"
      },
      {
        code: "SI3",
        name: "後渓",
        yomi: "こうけい",
        locationRaw: "手背、第（5中手指節関節尺）側の（近位）陥凹部、赤白肉際。",
        kaname5: "",
        guyu: "兪穴"
      },
      {
        code: "SI4",
        name: "腕骨",
        yomi: "わんこつ",
        locationRaw: "手関節後内側、第（5中手骨底部）と（三角骨）の間の陥凹部、赤白肉際。",
        kaname5: "原穴",
        guyu: ""
      },
      {
        code: "SI5",
        name: "陽谷",
        yomi: "ようこく",
        locationRaw: "手関節後内側、（三角骨）と（尺骨茎状突起）の間の陥凹部",
        kaname5: "",
        guyu: "経穴"
      },
      {
        code: "SI6",
        name: "養老",
        yomi: "ようろう",
        locationRaw: "前腕後内側、（尺骨頭橈側）の陥凹部、手関節背側横紋の上方（1寸）。",
        kaname5: "郄穴",
        guyu: ""
      },
      {
        code: "SI7",
        name: "支正",
        yomi: "しせい",
        locationRaw: "前腕後内側、[尺骨内緑]と（尺側手根屈筋）の間、手関節背側横紋の上方（5寸）。",
        kaname5: "絡穴",
        guyu: ""
      },
      {
        code: "SI8",
        name: "小海",
        yomi: "しょうかい",
        locationRaw: "肘後内側、（肘頭）と（上腕骨内側上顆）の間の陥凹部",
        kaname5: "",
        guyu: "合穴"
      },
      {
        code: "SI9",
        name: "肩貞",
        yomi: "けんてい",
        locationRaw: "肩周囲部、[肩関節]の後下方、腋窩横紋後端上方（1寸）。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SI10",
        name: "臑兪",
        yomi: "じゅゆ",
        locationRaw: "肩周囲部、腋窩横紋後端の上方、（肩甲棘）の下方陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SI11",
        name: "天宗",
        yomi: "てんそう",
        locationRaw: "肩甲部、[肩甲棘]の中点と（肩甲骨下角）を結んだ線上、肩甲棘から（3分の1）にある陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SI12",
        name: "秉風",
        yomi: "へいふう",
        locationRaw: "肩甲部、[棘上窩]、[（肩甲棘）中点]の上方",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SI13",
        name: "曲垣",
        yomi: "きょくえん",
        locationRaw: "肩甲部、（肩甲棘内端）の上方陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SI14",
        name: "肩外兪",
        yomi: "けんがいゆ",
        locationRaw: "上背部、第（1胸）椎棘突起下緑と同じ高さ、後正中線の外方（3寸）。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SI15",
        name: "肩中兪",
        yomi: "けんちゅうゆ",
        locationRaw: "上背部、第（7頸）椎棘突起下縁と同じ高さ、後正中線の外方（2寸）。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SI16",
        name: "天窓",
        yomi: "てんそう",
        locationRaw: "前頸部。（胸鎖乳突筋）の[後]縁、（甲状軟骨上緑）と同じ高さ。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SI17",
        name: "天容",
        yomi: "てんよう",
        locationRaw: "前頸部、（下顎角）の[後]方、（胸鎖乳突筋）の[前]方陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SI18",
        name: "顴膠",
        yomi: "けんりょう",
        locationRaw: "顔面部、（外眼角）の直下、（頬骨下方）の陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SI19",
        name: "聴宮",
        yomi: "ちょうきゅう",
        locationRaw: "顔面部、（耳珠中央）の[前]縁と（下顎骨関節突起）の間の陥凹部。",
        kaname5: "",
        guyu: ""
      }
    ]
  },
  // ==========================================
  // 6. 足の太陽膀胱経（BL） - 67穴
  // ==========================================
  {
    id: "BL",
    name: "足の太陽膀胱経",
    shortName: "BL",
    totalCount: 67,
    points: [
      {
        code: "BL1",
        name: "睛明",
        yomi: "せいめい",
        locationRaw: "顔面部、(内眼角)の内上方と眼窩内側壁の間の陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL2",
        name: "攢竹",
        yomi: "さんちく",
        locationRaw: "頭部、[眉毛内端]の陥凹部",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL3",
        name: "眉衝",
        yomi: "びしょう",
        locationRaw: "頭部、(前頭切痕)の上方、前髪際の後方(5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL4",
        name: "曲差",
        yomi: "きょくさ",
        locationRaw: "頭部、前髪際の後方(5分)、前正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL5",
        name: "五処",
        yomi: "ごしょ",
        locationRaw: "頭部、前髪際の後方(1寸)、前正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL6",
        name: "承光",
        yomi: "しょうこう",
        locationRaw: "頭部、前髪際の後方(2寸5分)、前正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL7",
        name: "通天",
        yomi: "つうてん",
        locationRaw: "頭部、前髪際の後方(4寸)、前正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL8",
        name: "絡却",
        yomi: "らっきゃく",
        locationRaw: "頭部、前髪際の後方(5寸5分)、後正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL9",
        name: "玉枕",
        yomi: "ぎょくちん",
        locationRaw: "頭部、(外後頭隆起上縁)と同じ高さ、後正中線の外方(1寸3分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL10",
        name: "天柱",
        yomi: "てんちゅう",
        locationRaw: "後頸部、第(2頸)椎棘突起[上縁]と同じ高さ、(僧帽筋)外縁の陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL11",
        name: "大杼",
        yomi: "だいじょ",
        locationRaw: "上背部、第(1胸)椎棘突起下緣と同じ高さ、後正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL12",
        name: "風門",
        yomi: "ふうもん",
        locationRaw: "上背部、第(2胸)椎棘突起下縁と同じ高さ、後正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL13",
        name: "肺兪",
        yomi: "はいゆ",
        locationRaw: "上背部、第(3胸)椎棘突起下緑と同じ高さ、後正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL14",
        name: "厥陰兪",
        yomi: "けついんゆ",
        locationRaw: "上背部、第(4胸)椎棘突起下縁と同じ高さ、後正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL15",
        name: "心兪",
        yomi: "しんゆ",
        locationRaw: "上背部、第(5胸)椎棘突起下縁と同じ高さ、後正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL16",
        name: "督兪",
        yomi: "とくゆ",
        locationRaw: "上背部、第(6胸)椎棘突起下綠と同じ高さ、後正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL17",
        name: "膈兪",
        yomi: "かくゆ",
        locationRaw: "上背部、第(7胸)椎棘突起下縁と同じ高さ、後正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL18",
        name: "肝兪",
        yomi: "かんゆ",
        locationRaw: "上背部、第(9胸)椎棘突起下縁と同じ高さ、後正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL19",
        name: "胆兪",
        yomi: "たんゆ",
        locationRaw: "上背部、第(10胸)椎棘突起下緑と同じ高さ、後正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL20",
        name: "脾兪",
        yomi: "ひゆ",
        locationRaw: "上背部、第(11胸)推棘突起下緑と同じ高さ、後正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL21",
        name: "胃兪",
        yomi: "いゆ",
        locationRaw: "上背部、第(12胸)椎棘突起下緑と同じ高さ、後正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL22",
        name: "三焦兪",
        yomi: "さんしょうゆ",
        locationRaw: "腰部、第(1腰)椎棘突起下緑と同じ高さ、後正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL23",
        name: "腎兪",
        yomi: "じんゆ",
        locationRaw: "腰部、第(2腰)椎棘突起下縁と同じ高さ、後正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL24",
        name: "気海兪",
        yomi: "きかいゆ",
        locationRaw: "腰部、第(3腰)椎棘突起下縁と同じ高さ、後正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL25",
        name: "大腸兪",
        yomi: "だいちょうゆ",
        locationRaw: "腰部、第(4腰)椎棘突起下緑と同じ高さ、後正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL26",
        name: "関元兪",
        yomi: "かんげんゆ",
        locationRaw: "腰部、第(5腰9)椎棘突起下緑と同じ高さ、後正中線の外方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL27",
        name: "小腸兪",
        yomi: "しょうちょうゆ",
        locationRaw: "仙骨部、第(1後仙骨孔)と同じ高さ、正中仙骨稜の外方(1寸5分)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL28",
        name: "膀胱兪",
        yomi: "ぼうこうゆ",
        locationRaw: "仙骨部、第(2後仙骨孔)と同じ高さ、正中仙骨稜の外方(1寸5分)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL29",
        name: "中膂兪",
        yomi: "ちゅうりょゆ",
        locationRaw: "仙骨部、第(3後仙骨孔)と同じ高さ、正中仙骨稜の外方(1寸5分)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL30",
        name: "白環兪",
        yomi: "はっかんゆ",
        locationRaw: "仙骨部、第(4後仙骨孔)と同じ高さ、正中仙骨稜の外方(1寸5分)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL31",
        name: "上髎",
        yomi: "じょうりょう",
        locationRaw: "仙骨部、第(1後仙骨孔)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL32",
        name: "次髎",
        yomi: "じりょう",
        locationRaw: "仙骨部、第(2後仙骨孔)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL33",
        name: "中髎",
        yomi: "ちゅうりょう",
        locationRaw: "仙骨部、第(3後仙骨孔)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL34",
        name: "下髎",
        yomi: "げりょう",
        locationRaw: "仙骨部、第(4後仙骨孔)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL35",
        name: "会陽",
        yomi: "えよう",
        locationRaw: "殿部、(尾骨)下端外方(5分)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL36",
        name: "承扶",
        yomi: "しょうふ",
        locationRaw: "殿部、(殿溝)の[中点]。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL37",
        name: "殷門",
        yomi: "いんもん",
        locationRaw: "大腿部後面、(大腿二頭筋)と(半腱様筋)の間、殿溝の下方(6寸)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL38",
        name: "浮郄",
        yomi: "ふげき",
        locationRaw: "膝後面、(大腿二頭筋腱)の[内]縁、膝窩横紋の上方(1寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL39",
        name: "委陽",
        yomi: "いよう",
        locationRaw: "膝後外側、(大腿二頭筋腱)の[内]縁、(膝窩横紋上)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL40",
        name: "委中",
        yomi: "いちゅう",
        locationRaw: "膝後面(膝窩横紋)の(中点)。",
        kaname5: "",
        guyu: "合穴"
      },
      {
        code: "BL41",
        name: "附分",
        yomi: "ふぶん",
        locationRaw: "上背部、第(2胸)椎棘突起下縁と同じ高さ、後正中線の外方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL42",
        name: "魄戸",
        yomi: "はっこ",
        locationRaw: "上背部、第(3胸)椎棘突起下縁と同じ高さ、後正中線の外方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL43",
        name: "膏肓",
        yomi: "こうこう",
        locationRaw: "上背部、第(4胸)椎棘突起下縁と同じ高さ、後正中線の外方(3寸)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL44",
        name: "神堂",
        yomi: "しんどう",
        locationRaw: "上背部、第(5胸)椎棘突起下縁と同じ高さ、後正中線の外方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL45",
        name: "譩譆",
        yomi: "いき",
        locationRaw: "上背部、第6(胸)椎棘突起下縁と同じ高さ、後正中線の外方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL46",
        name: "膈関",
        yomi: "かくかん",
        locationRaw: "上背部、第(7胸)椎棘突起下縁と同じ高さ、後正中線の外方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL47",
        name: "魂門",
        yomi: "こんもん",
        locationRaw: "上背部、第(9胸)椎棘突起下縁と同じ高さ、後正中線の外方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL48",
        name: "陽鋼",
        yomi: "ようこう",
        locationRaw: "上背部、第(10胸)椎棘突起下縁と同じ高さ、後正中線の外方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL49",
        name: "胃舎",
        yomi: "いしゃ",
        locationRaw: "上背部、第(11胸)椎棘突起下縁と同じ高さ、後正中線の外方(3寸)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL50",
        name: "胃倉",
        yomi: "いそう",
        locationRaw: "上背部、第(12胸)椎棘突起下縁と同じ高さ、後正中線の外方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL51",
        name: "肓門",
        yomi: "こうもん",
        locationRaw: "腰部、第(1腰)椎棘突起下縁と同じ高さ、後正中線の外方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL52",
        name: "志室",
        yomi: "ししつ",
        locationRaw: "腰部、第(2腰)椎棘突起下縁と同じ高さ、後正中線の外方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL53",
        name: "胞肓",
        yomi: "ほうこう",
        locationRaw: "殿部、第(2後仙骨孔)と同じ高さ、正中仙骨稜の外方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL54",
        name: "秩辺",
        yomi: "ちっべん",
        locationRaw: "殿部、第(4後仙骨孔)と同じ高さ、正中仙骨稜の外方(3寸)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL55",
        name: "合陽",
        yomi: "ごうよう",
        locationRaw: "下腿後面、(腓腹筋外側頭)と(内側頭)の間、膝窩横紋の下方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL56",
        name: "承筋",
        yomi: "しょうきん",
        locationRaw: "下腿後面、(腓腹筋)の[両筋腹]の間、膝窩横紋の下方(5寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL57",
        name: "承山",
        yomi: "しょうざん",
        locationRaw: "下腿後面、(腓腹筋筋腹)と[アキレス腱]の[移行部]。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL58",
        name: "飛揚",
        yomi: "ひよう",
        locationRaw: "下腿後外側、(腓腹筋外側頭下縁)と[アキレス腱]の間、[崑崙]の上方(7寸)。",
        kaname5: "絡穴",
        guyu: ""
      },
      {
        code: "BL59",
        name: "跗陽",
        yomi: "ふよう",
        locationRaw: "下腿後外側、(腓骨)と[アキレス腱]の間、[崑崙]の上方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL60",
        name: "崑崙",
        yomi: "こんろん",
        locationRaw: "足関節後外側、(外果尖)と[アキレス腱]の間の陥凹部。",
        kaname5: "",
        guyu: "経穴"
      },
      {
        code: "BL61",
        name: "僕参",
        yomi: "ぼくしん",
        locationRaw: "足外側、[崑崙]の下方、(踵骨)外側、赤白肉際。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL62",
        name: "申脈",
        yomi: "しんみゃく",
        locationRaw: "足外側、[外果尖]の直下、[外果下縁]と(踵骨)の間の陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "BL63",
        name: "金門",
        yomi: "きんもん",
        locationRaw: "足背、[外果]前縁の[遠]位、第[5中足骨粗面]の後方、(立方骨)下方の陥凹部。",
        kaname5: "郄穴",
        guyu: ""
      },
      {
        code: "BL64",
        name: "京骨",
        yomi: "けいこつ",
        locationRaw: "足外側、第(5中足骨粗面)の[遠]位、赤白肉際。",
        kaname5: "原穴",
        guyu: ""
      },
      {
        code: "BL65",
        name: "束骨",
        yomi: "そっこつ",
        locationRaw: "足外側、第(5中足指節関節)[外]側の[近]位陥凹部、赤白肉際。",
        kaname5: "",
        guyu: "兪穴"
      },
      {
        code: "BL66",
        name: "足通谷",
        yomi: "あしつうこく",
        locationRaw: "足の第(5)指、第(5中足指節関節)[外]側の[遠位]陥凹部、赤白肉際。",
        kaname5: "",
        guyu: "滎穴"
      },
      {
        code: "BL67",
        name: "至陰",
        yomi: "しいん",
        locationRaw: "足の第(5)指、末節骨[外]側、爪甲角の近位[外]方1分【指寸】、爪甲外側縁の垂線と爪甲基底部の水平線の交点。",
        kaname5: "",
        guyu: "井穴"
      }
    ]
  },
  // ==========================================
  // 7. 手の陽明大腸経（LI） - 20穴
  // ==========================================
  {
    id: "LI",
    name: "手の陽明大腸経",
    shortName: "LI",
    totalCount: 20,
    points: [
      {
        code: "LI1",
        name: "商陽",
        yomi: "しょうよう",
        locationRaw: "(示)指、末節骨[橈]側、爪甲角の近位[外方1分]【指寸】、爪甲橈側縁の垂線と爪甲基底部の水平線の交点。",
        kaname5: "",
        guyu: "井穴"
      },
      {
        code: "LI2",
        name: "二間",
        yomi: "じかん",
        locationRaw: "示指、第(2中手指節関節)[橈]側の[遠]位陥凹部、赤白肉際。",
        kaname5: "",
        guyu: "滎穴"
      },
      {
        code: "LI3",
        name: "三間",
        yomi: "さんかん",
        locationRaw: "手背、第(2中手指節関節)[橈]側の[近]位陥凹部",
        kaname5: "",
        guyu: "兪穴"
      },
      {
        code: "LI4",
        name: "合谷",
        yomi: "ごうこく",
        locationRaw: "手背、第(2中手骨)[中]点の橈側。",
        kaname5: "原穴",
        guyu: ""
      },
      {
        code: "LI5",
        name: "陽渓",
        yomi: "ようけい",
        locationRaw: "手関節後外側、手関節背側横紋橈側、[橈骨茎状突起]の遠位、(タバコ窩)・(橈骨小窩)の陥凹部。",
        kaname5: "",
        guyu: "経穴"
      },
      {
        code: "LI6",
        name: "偏歴",
        yomi: "へんれき",
        locationRaw: "前腕後外側、[陽渓]と[曲池]を結ぶ線上、手関節背側横紋の上方(3寸)。",
        kaname5: "絡穴",
        guyu: ""
      },
      {
        code: "LI7",
        name: "温溜",
        yomi: "おんる",
        locationRaw: "前腕後外側、[陽渓]と[曲池]を結ぶ線上、手関節背側横紋の上方(5寸)",
        kaname5: "郄穴",
        guyu: ""
      },
      {
        code: "LI8",
        name: "下廉",
        yomi: "げれん",
        locationRaw: "前腕後外側、[陽渓]と[曲池]を結ぶ線上、肘窩横紋の下方(4寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "LI9",
        name: "上廉",
        yomi: "じょうれん",
        locationRaw: "前腕後外側、[陽渓]と[曲池]を結ぶ線上、肘窩横紋の下方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "LI10",
        name: "手三里",
        yomi: "てさんり",
        locationRaw: "前腕後外側、[陽渓]と[曲池]を結ぶ線上、肘窩横紋の下方(2寸)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "LI11",
        name: "曲池",
        yomi: "きょくち",
        locationRaw: "肘外側、[尺沢]と(上腕骨外側上顆)を結ぶ線上の中点。",
        kaname5: "",
        guyu: "合穴"
      },
      {
        code: "LI12",
        name: "肘髎",
        yomi: "ちゅうりょう",
        locationRaw: "肘後外側、[上腕骨外側上顆]の上縁、[外側顆上稜]の前線",
        kaname5: "",
        guyu: ""
      },
      {
        code: "LI13",
        name: "手五里",
        yomi: "てごり",
        locationRaw: "上腕外側、[曲池]と[肩髃]を結ぶ線上、肘窩横紋の上方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "LI14",
        name: "臂臑",
        yomi: "ひじゅ",
        locationRaw: "上腕外側、[三角筋]前縁、[曲池]の上方(7寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "LI15",
        name: "肩髃",
        yomi: "けんぐう",
        locationRaw: "肩周囲部、[肩峰]外縁の前端と(上腕骨大結節)の間の陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "LI16",
        name: "巨骨",
        yomi: "ここつ",
        locationRaw: "肩周囲部、鎖骨の(肩峰端)と[肩甲棘]の間の陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "LI17",
        name: "天鼎",
        yomi: "てんてい",
        locationRaw: "前頸部、[輪状軟骨]と同じ高さ、[胸鎖乳突筋]の(後)縁。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "LI18",
        name: "扶突",
        yomi: "ふとつ",
        locationRaw: "前頸部、(甲状軟骨上縁)と同じ高さ、(胸鎖乳突筋)の前縁と後縁の間",
        kaname5: "",
        guyu: ""
      },
      {
        code: "LI19",
        name: "禾髎",
        yomi: "かりょう",
        locationRaw: "顔面部、[人中溝](中点)と同じ高さ、[鼻孔外縁]の下方。",
        subLocationRaw: "顔面部、[人中溝]の上から(3分の1)と同じ高さ、[鼻孔外縁]の下方。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "LI20",
        name: "迎香",
        yomi: "げいこう",
        locationRaw: "顔面部、[鼻唇溝中]、[鼻翼外縁](中点)と同じ高さ。",
        subLocationRaw: "顔面部、[鼻唇溝中]、[鼻翼下縁]の高さ。",
        kaname5: "",
        guyu: ""
      }
    ]
  },
  // ==========================================
  // 8. 手の厥陰心包経（PC） - 9穴
  // ==========================================
  {
    id: "PC",
    name: "手の厥陰心包経",
    shortName: "PC",
    totalCount: 9,
    points: [
      {
        code: "PC1",
        name: "天池",
        yomi: "てんち",
        locationRaw: "前胸部、第(4)肋間、前正中線の外方(5寸)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "PC2",
        name: "天泉",
        yomi: "てんせん",
        locationRaw: "上腕前面、(上腕二頭筋)[長頭]と[短頭]の間、腋窩横紋前端の下方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "PC3",
        name: "曲沢",
        yomi: "きょくたく",
        locationRaw: "肘前面、肘窩横紋上、(上腕二頭筋腱)内方の陥凹部",
        kaname5: "",
        guyu: "合穴"
      },
      {
        code: "PC4",
        name: "郄門",
        yomi: "げきもん",
        locationRaw: "前腕前面、[長掌筋腱]と[橈側手根屈筋腱]の間、手関節掌側横紋の上方(5寸)",
        kaname5: "郄穴",
        guyu: ""
      },
      {
        code: "PC5",
        name: "間使",
        yomi: "かんし",
        locationRaw: "前腕前面、[長掌筋腱]と[橈側手根屈筋腱]の間、手関節掌側横紋の上方(3寸)",
        kaname5: "",
        guyu: "経穴"
      },
      {
        code: "PC6",
        name: "内関",
        yomi: "ないかん",
        locationRaw: "前腕前面、[長掌筋腱]と[橈側手根屈筋腱]の間、手関節掌側横紋の上方(2寸)",
        kaname5: "絡穴",
        guyu: ""
      },
      {
        code: "PC7",
        name: "大陵",
        yomi: "だいりょう",
        locationRaw: "前腕前面、(長掌筋腱)と(橈側手根屈筋腱)の間、[手関節掌側横紋上]",
        kaname5: "原穴",
        guyu: "兪穴"
      },
      {
        code: "PC8",
        name: "労宮",
        yomi: "ろうきゅう",
        locationRaw: "手掌、第(2)・第(3)中手骨間、[中手指節関節]の[近]位陥凹部。",
        subLocationRaw: "第(3)・第(4)中手骨間",
        kaname5: "",
        guyu: "滎穴"
      },
      {
        code: "PC9",
        name: "中衝",
        yomi: "ちゅうしょう",
        locationRaw: "中指、(中指)先端中央",
        subLocationRaw: "爪甲(橈)側縁の垂直線と爪甲基底部の水平線との交点",
        kaname5: "",
        guyu: "井穴"
      }
    ]
  },
  // ==========================================
  // 9. 足の少陰腎経（KI） - 27穴
  // ==========================================
  {
    id: "KI",
    name: "足の少陰腎経",
    shortName: "KI",
    totalCount: 27,
    points: [
      {
        code: "KI1",
        name: "湧泉",
        yomi: "ゆうせん",
        locationRaw: "足底、[足指屈曲時]、足底の[最陥凹部]。",
        kaname5: "",
        guyu: "井穴"
      },
      {
        code: "KI2",
        name: "然谷",
        yomi: "ねんこく",
        locationRaw: "足内側、(舟状骨粗面)の[下]方、赤白肉際。",
        kaname5: "",
        guyu: "滎穴"
      },
      {
        code: "KI3",
        name: "太渓",
        yomi: "たいけい",
        locationRaw: "足関節後内側、(内果尖)と(アキレス腱)の間の陥凹部。",
        kaname5: "原穴",
        guyu: "兪穴"
      },
      {
        code: "KI4",
        name: "大鍾",
        yomi: "だいしょう",
        locationRaw: "足内側、(内果)[後下]方、(踵骨)[上]方、(アキレス腱)付着部[内]側[前]方の陥凹部。",
        kaname5: "絡穴",
        guyu: ""
      },
      {
        code: "KI5",
        name: "水泉",
        yomi: "すいせん",
        locationRaw: "足内側、[太渓]の下方(1寸)。[踵骨隆起]前方の陥凹部。",
        kaname5: "郄穴",
        guyu: ""
      },
      {
        code: "KI6",
        name: "照海",
        yomi: "しょうかい",
        locationRaw: "足内側、[内果尖]の下方(1寸)、(内果)[下]方の陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI7",
        name: "復溜",
        yomi: "ふくりゅう",
        locationRaw: "下腿後内側、(アキレス腱)の[前]縁、[内果尖]の上方(2寸)。",
        kaname5: "",
        guyu: "経穴"
      },
      {
        code: "KI8",
        name: "交信",
        yomi: "こうしん",
        locationRaw: "下腿内側、(脛骨内縁)の[後]方の陥凹部、[内果尖]の上方(2寸)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI9",
        name: "築賓",
        yomi: "ちくひん",
        locationRaw: "下腿後内側、(ヒラメ筋)と(アキレス腱)の間、[内果尖]の上方(5寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI10",
        name: "陰谷",
        yomi: "いんこく",
        locationRaw: "膝後内側、(半腱様筋腱)の[外]縁、[膝窩横紋上]。",
        kaname5: "",
        guyu: "合穴"
      },
      {
        code: "KI11",
        name: "横骨",
        yomi: "おうこつ",
        locationRaw: "下腹部、臍中央の下方(5寸)、前正中線の外方(5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI12",
        name: "大赫",
        yomi: "だいかく",
        locationRaw: "下腹部、臍中央の下方(4寸)、前正中線の外方(5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI13",
        name: "気穴",
        yomi: "きけつ",
        locationRaw: "下腹部、臍中央の下方(3寸)、前正中線の外方(5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI14",
        name: "四満",
        yomi: "しまん",
        locationRaw: "下腹部、臍中央の下方(2寸)、前正中線の外方(5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI15",
        name: "中注",
        yomi: "ちゅうちゅう",
        locationRaw: "下腹部、臍中央の下方(1寸)、前正中線の外方(5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI16",
        name: "肓兪",
        yomi: "こうゆ",
        locationRaw: "上腹部、臍中央の外方(5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI17",
        name: "商曲",
        yomi: "しょうきょく",
        locationRaw: "上腹部、臍中央の上方(2寸)、前正中線の外方(5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI18",
        name: "石関",
        yomi: "せきかん",
        locationRaw: "上腹部、臍中央の上方(3寸)、前正中線の外方(5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI19",
        name: "陰都",
        yomi: "いんと",
        locationRaw: "上腹部、臍中央の上方(4寸)、前正中線の外方(5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI20",
        name: "腹通谷",
        yomi: "はらつうこく",
        locationRaw: "上腹部、臍中央の上方(5寸)、前正中線の外方(5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI21",
        name: "幽門",
        yomi: "ゆうもん",
        locationRaw: "上腹部、臍中央の上方(6寸)、前正中線の外方(5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI22",
        name: "歩廊",
        yomi: "ほろう",
        locationRaw: "前胸部、第(5)肋間、前正中線の外方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI23",
        name: "神封",
        yomi: "しんぽう",
        locationRaw: "前胸部、第(4)肋間、前正中線の外方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI24",
        name: "霊墟",
        yomi: "れいきょ",
        locationRaw: "前胸部、第(3)肋間、前正中線の外方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI25",
        name: "神蔵",
        yomi: "しんぞう",
        locationRaw: "前胸部、第(2)肋間、前正中線の外方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI26",
        name: "彧中",
        yomi: "いくちゅう",
        locationRaw: "前胸部、第(1)肋間、前正中線の外方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "KI27",
        name: "兪府",
        yomi: "ゆふ",
        locationRaw: "前胸部、[鎖骨下縁]、前正中線の外方(2寸)。",
        kaname5: "",
        guyu: ""
      }
    ]
  },
  // ==========================================
  // 10. 足の陽明胃経（ST） - 45穴
  // ==========================================
  {
    id: "ST",
    name: "足の陽明胃経",
    shortName: "ST",
    totalCount: 45,
    points: [
      {
        code: "ST1",
        name: "承泣",
        yomi: "しょうきゅう",
        locationRaw: "顔面部、[眼球]と[眼窩下縁]の間、瞳孔線上。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST2",
        name: "四白",
        yomi: "しはく",
        locationRaw: "顔面部、[眼窩下孔]部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST3",
        name: "巨膠",
        yomi: "こりょう",
        locationRaw: "顔面部、瞳孔線上、[鼻翼](下縁)と同じ高さ。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST4",
        name: "地倉",
        yomi: "ちそう",
        locationRaw: "顔面部、[口角]の外方(4分)【指寸】。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST5",
        name: "大迎",
        yomi: "だいげい",
        locationRaw: "顔面部、[下顎角]の前方、(咬筋)付着部の前方陥凹部、(顔面)動脈上",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST6",
        name: "頬車",
        yomi: "きょうしゃ",
        locationRaw: "顔面部、[下顎角]の[前上方1横指]【中指】。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST7",
        name: "下関",
        yomi: "げかん",
        locationRaw: "顔面部、(頬骨弓)の下縁中点と[下顎切痕]の間の陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST8",
        name: "頭維",
        yomi: "ずい",
        locationRaw: "頭部、額角髪際の直上(5分)、前正中線の外方(4寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST9",
        name: "人迎",
        yomi: "じんげい",
        locationRaw: "前頸部、(甲状軟骨上縁)と同じ高さ、(胸鎖乳突筋)の[前]縁、(総頸)動脈上。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST10",
        name: "水突",
        yomi: "すいとつ",
        locationRaw: "前頸部、(輪状軟骨)と同じ高さ、(胸鎖乳突筋)の[前]縁。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST11",
        name: "気舎",
        yomi: "きしゃ",
        locationRaw: "前頸部、[小鎖骨上窩]で鎖骨胸骨端の上方、胸鎖乳突筋の[胸骨頭]と[鎖骨頭]の間の陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST12",
        name: "欠盆",
        yomi: "けつぼん",
        locationRaw: "前頸部、[大鎖骨上窩]、前正中線の外方(4寸)、[鎖骨上方]の陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST13",
        name: "気戸",
        yomi: "きこ",
        locationRaw: "前胸部、[鎖骨下縁]、前正中線の外方(4寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST14",
        name: "庫房",
        yomi: "こぼう",
        locationRaw: "前胸部、第(1)肋間、前正中線の外方(4寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST15",
        name: "屋翳",
        yomi: "おくえい",
        locationRaw: "前胸部、第(2)肋間、前正中線の外方(4寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST16",
        name: "膺窓",
        yomi: "ようそう",
        locationRaw: "前胸部、第(3)肋間、前正中線の外方(4寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST17",
        name: "乳中",
        yomi: "にゅうちゅう",
        locationRaw: "前胸部、[乳頭]中央。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST18",
        name: "乳根",
        yomi: "にゅうこん",
        locationRaw: "前胸部、第(5)肋間、前正中線の外方(4寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST19",
        name: "不容",
        yomi: "ふよう",
        locationRaw: "上腹部、臍中央の上方(6寸)、前正中線の外方(2寸)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST20",
        name: "承満",
        yomi: "しょうまん",
        locationRaw: "上腹部、臍中央の上方(5寸)、前正中線の外方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST21",
        name: "梁門",
        yomi: "りょうもん",
        locationRaw: "上腹部、臍中央の上方(4寸)、前正中線の外方(2寸)",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST22",
        name: "関門",
        yomi: "かんもん",
        locationRaw: "上腹部、臍中央の上方(3寸)、前正中線の外方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST23",
        name: "太乙",
        yomi: "たいいつ",
        locationRaw: "上腹部、臍中央の上方(2寸)、前正中線の外方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST24",
        name: "滑肉門",
        yomi: "かつにくもん",
        locationRaw: "上腹部、臍中央の上方(1寸)、前正中線の外方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST25",
        name: "天枢",
        yomi: "てんすう",
        locationRaw: "上腹部、臍中央の外方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST26",
        name: "外陵",
        yomi: "がいりょう",
        locationRaw: "下腹部、臍中央の下方(1寸)、前正中線の外方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST27",
        name: "大巨",
        yomi: "だいご",
        locationRaw: "下腹部、臍中央の下方(2寸)、前正中線の外方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST28",
        name: "水道",
        yomi: "すいどう",
        locationRaw: "下腹部、臍中央の下方(3寸)、前正中線の外方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST29",
        name: "帰来",
        yomi: "きらい",
        locationRaw: "下腹部、臍中央の下方(4寸)、前正中線の外方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST30",
        name: "気衝",
        yomi: "きしょう",
        locationRaw: "鼡径部、[恥骨結合上縁]と同じ高さで、前正中線の外方(2寸)、[大腿]動脈拍動部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST31",
        name: "髀関",
        yomi: "ひかん",
        locationRaw: "大腿前面3筋(大腿直筋)と(縫工筋)と(大腿筋膜張筋)の近位部の間の陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST32",
        name: "伏兎",
        yomi: "ふくと",
        locationRaw: "大腿前外側、[膝蓋骨底外端]と[上前腸骨棘]を結ぶ線上、膝蓋骨底の上方(6寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST33",
        name: "陰市",
        yomi: "いんし",
        locationRaw: "大腿前外側、[大腿直筋腱]の外側で膝蓋骨底の上方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST34",
        name: "梁丘",
        yomi: "りょうきゅう",
        locationRaw: "大腿前外側、[外側広筋]と[大腿直筋腱外縁]の間。膝蓋骨底の上方(2寸)。",
        kaname5: "郄穴",
        guyu: ""
      },
      {
        code: "ST35",
        name: "犢鼻",
        yomi: "とくび",
        locationRaw: "膝前面、(膝蓋靱帯)外方の陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST36",
        name: "足三里",
        yomi: "あしさんり",
        locationRaw: "下腿前面、[犢鼻]と[解渓]を結ぶ線上、[犢鼻]の下方(3寸)。",
        kaname5: "",
        guyu: "合穴"
      },
      {
        code: "ST37",
        name: "上巨虚",
        yomi: "じょうこきょ",
        locationRaw: "下腿前面、[犢鼻]と[解渓]を結ぶ線上、[犢鼻]の下方(6寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST38",
        name: "条口",
        yomi: "じょうこう",
        locationRaw: "下腿前面、[犢鼻]と[解渓]を結ぶ線上、[犢鼻]の下方(8寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST39",
        name: "下巨虚",
        yomi: "げこきょ",
        locationRaw: "下腿前面、[犢鼻]と[解渓]を結ぶ線上、[犢鼻]の下方(9寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "ST40",
        name: "豊隆",
        yomi: "ほうりゅう",
        locationRaw: "下腿前外側、[前脛骨筋]の外縁、外果尖の上方(8寸)。",
        kaname5: "絡穴",
        guyu: ""
      },
      {
        code: "ST41",
        name: "解渓",
        yomi: "かいけい",
        locationRaw: "足関節前面、足関節前面中央の陥凹部、(長母指伸筋腱)と(長指伸筋腱)の間。",
        kaname5: "",
        guyu: "経穴"
      },
      {
        code: "ST42",
        name: "衝陽",
        yomi: "しょうよう",
        locationRaw: "足背、第(2中足骨底部)と(中間楔状骨)の間、[足背]動脈拍動部。",
        kaname5: "原穴",
        guyu: ""
      },
      {
        code: "ST43",
        name: "陥谷",
        yomi: "かんこく",
        locationRaw: "足背、第(2)・第(3)(中足骨)間、第(2中足指節関節)の[近]位陥凹部。",
        kaname5: "",
        guyu: "兪穴"
      },
      {
        code: "ST44",
        name: "内庭",
        yomi: "ないてい",
        locationRaw: "足背、第(2)・(3)(足指)間、[みずかき]の後縁、赤白肉際。",
        kaname5: "",
        guyu: "滎穴"
      },
      {
        code: "ST45",
        name: "厲兌",
        yomi: "れいだ",
        locationRaw: "足の第(2)指、末節骨[外]側、爪甲角の近位[外]方[1分]【指寸】、爪甲外側縁の垂線と爪甲基底部の水平線の交点。",
        kaname5: "",
        guyu: "井穴"
      }
    ]
  },
  // ==========================================
  // 11. 足の太陰脾経（SP） - 21穴
  // ==========================================
  {
    id: "SP",
    name: "足の太陰脾経",
    shortName: "SP",
    totalCount: 21,
    points: [
      {
        code: "SP1",
        name: "隠白",
        yomi: "いんぱく",
        locationRaw: "足の第(1)指、末節骨[内]側、爪甲角の近位[内]方[1分]【指寸】。爪甲内側縁の垂線と爪甲基底部の水平線の交点。",
        kaname5: "",
        guyu: "井穴"
      },
      {
        code: "SP2",
        name: "大都",
        yomi: "だいと",
        locationRaw: "足の第(1)指、第(1中足指節関節)[内]側の(遠)位陥凹部、赤白肉際。",
        kaname5: "",
        guyu: "滎穴"
      },
      {
        code: "SP3",
        name: "太白",
        yomi: "たいはく",
        locationRaw: "足内側、第(1中足指節関節)[内]側の(近)位陥凹部、赤白肉際。",
        kaname5: "原穴",
        guyu: "兪穴"
      },
      {
        code: "SP4",
        name: "公孫",
        yomi: "こうそん",
        locationRaw: "足内側、第(1中足骨底)[内]側の[遠]位陥凹部、赤白肉際。",
        kaname5: "絡穴",
        guyu: ""
      },
      {
        code: "SP5",
        name: "商丘",
        yomi: "しょうきゅう",
        locationRaw: "足内側、内果の前下方、(舟状骨粗面)と(内果尖)の中央陥凹部。",
        kaname5: "",
        guyu: "経穴"
      },
      {
        code: "SP6",
        name: "三陰交",
        yomi: "さんいんこう",
        locationRaw: "(下腿内側)【脛側】、(脛骨内縁の後際)、(内果尖)の上方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SP7",
        name: "漏谷",
        yomi: "ろうこく",
        locationRaw: "下腿内側【脛側】、脛骨内縁の後際、内果尖の上方(6寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SP8",
        name: "地機",
        yomi: "ちき",
        locationRaw: "下腿内側【脛側】、脛骨内縁の後際、陰陵泉の下方(3寸)。",
        kaname5: "郄穴",
        guyu: ""
      },
      {
        code: "SP9",
        name: "陰陵泉",
        yomi: "いんりょうせん",
        locationRaw: "下腿内側【脛側】)、(脛骨内側顆下縁)と(脛骨内縁)が接する陥凹部。",
        kaname5: "",
        guyu: "合穴"
      },
      {
        code: "SP10",
        name: "血海",
        yomi: "けっかい",
        locationRaw: "大腿前内側、(内側広筋隆起部)、膝蓋骨底(内端)の上方(2寸9)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SP11",
        name: "箕門",
        yomi: "きもん",
        locationRaw: "大腿内側、[膝蓋骨底内端]と[衝門]を結ぶ線上、(衝門)から(3分の1)、[縫工筋]と[長内転筋]の間、[大腿]動脈拍動部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SP12",
        name: "衝門",
        yomi: "しょうもん",
        locationRaw: "鼡径部、鼡径抗、[大腿]動脈拍動部の(外方)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SP13",
        name: "府舎",
        yomi: "ふしゃ",
        locationRaw: "下腹部、臍中央の下方(4寸3分)、前正中線の外方(4寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SP14",
        name: "腹結",
        yomi: "ふっけつ",
        locationRaw: "下腹部、臍中央の下方(1寸3分)、前正中線の外方(4寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SP15",
        name: "大横",
        yomi: "だいおう",
        locationRaw: "上腹部、臍中央の外方(4寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SP16",
        name: "腹哀",
        yomi: "ふくあい",
        locationRaw: "上腹部、臍中央の上方(3寸)、前正中線の外方(4寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SP17",
        name: "食竇",
        yomi: "しょくとく",
        locationRaw: "前胸部、第(5)肋間、前正中線の外方(6寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SP18",
        name: "天渓",
        yomi: "てんけい",
        locationRaw: "前胸部、第(4)肋間、前正中線の外方(6寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SP19",
        name: "胸郷",
        yomi: "きょうきょう",
        locationRaw: "前胸部、第(3)肋間、前正中線の外方(6寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SP20",
        name: "周栄",
        yomi: "しゅうえい",
        locationRaw: "前胸部、第(2)肋間、前正中線の外方(6寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "SP21",
        name: "大包",
        yomi: "だいほう",
        locationRaw: "側胸部、第(6)肋間、(中腋窩)線上。",
        kaname5: "",
        guyu: ""
      }
    ]
  },
  {
    id: "TE",
    name: "足の少陽三焦経",
    shortName: "TE",
    totalCount: 23,
    points: [
      {
        code: "TE1",
        name: "関衝",
        yomi: "かんしょう",
        locationRaw: "(薬)指、末節骨(尺)側、爪甲角から近位[内方1分]{指寸}、爪甲尺側縁の垂直線と爪甲基底部の水平線との交点。",
        kaname5: "",
        guyu: "井穴"
      },
      {
        code: "TE2",
        name: "液門",
        yomi: "えきもん",
        locationRaw: "手背(薬)指と(小)指の間、[みずかき]の(近)位陥凹部、赤白肉際。",
        kaname5: "",
        guyu: "滎穴"
      },
      {
        code: "TE3",
        name: "中渚",
        yomi: "ちゅうしょ",
        locationRaw: "手背、第(4)・第(5)(中手骨)間、第(4中手指節関節)[近]位の陥凹部。",
        kaname5: "",
        guyu: "兪穴"
      },
      {
        code: "TE4",
        name: "陽池",
        yomi: "ようち",
        locationRaw: "手関節後面。(総指伸筋腱)の(尺)側陥凹部、[手関節背側横紋上]。",
        kaname5: "原穴",
        guyu: ""
      },
      {
        code: "TE5",
        name: "外関",
        yomi: "がいかん",
        locationRaw: "前腕後面、(橈骨)と(尺骨)の(骨間)の(中点)、手関節背側横紋の上方(2寸)。",
        kaname5: "絡穴",
        guyu: ""
      },
      {
        code: "TE6",
        name: "支溝",
        yomi: "しこう",
        locationRaw: "前腕後面、(橈骨)と(尺骨)の(骨間)の(中点)、手関節背側横紋の上方(3寸)。",
        kaname5: "",
        guyu: "経穴"
      },
      {
        code: "TE7",
        name: "会宗",
        yomi: "えそう",
        locationRaw: "前腕後面、(尺骨)の(橈)側縁、手関節背側横紋の上方(3寸)。",
        kaname5: "郄穴",
        guyu: ""
      },
      {
        code: "TE8",
        name: "三陽絡",
        yomi: "さんようらく",
        locationRaw: "前腕後面、(橈骨)と(尺骨)の(骨間)の(中点)、手関節背側横紋の上方(4寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "TE9",
        name: "四瀆",
        yomi: "しとく",
        locationRaw: "前腕後面、(橈骨)と(尺骨)の(骨間)の(中点)、肘頭の下方(5寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "TE10",
        name: "天井",
        yomi: "てんせい",
        locationRaw: "肘後面、[肘頭]の上方(1寸)、陥凹部。",
        kaname5: "",
        guyu: "合穴"
      },
      {
        code: "TE11",
        name: "清冷淵",
        yomi: "せいれいえん",
        locationRaw: "上腕後面、[肘頭]と[肩峰角]を結ぶ線上、肘頭の上方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "TE12",
        name: "消濼",
        yomi: "しょうれき",
        locationRaw: "上腕後面、[肘頭]と[肩峰角]を結ぶ線上、肘頭の上方(5寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "TE13",
        name: "臑会",
        yomi: "じゅえ",
        locationRaw: "上腕後面、(三角筋)の[後下]縁、肩峰角の下方(3寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "TE14",
        name: "肩髎",
        yomi: "けんりょう",
        locationRaw: "肩周囲部、(肩峰角)と(上腕骨大結節)の間の陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "TE15",
        name: "天髎",
        yomi: "てんりょう",
        locationRaw: "肩甲部、(肩甲骨上角)の[上]方陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "TE16",
        name: "天牖",
        yomi: "てんゆう",
        locationRaw: "前頸部、(下顎角)と同じ高さ、(胸鎖乳突筋)[後]方の陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "TE17",
        name: "翳風",
        yomi: "えいふう",
        locationRaw: "前頸部、(耳垂)[後]方、(乳様突起)[下端前方]の陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "TE18",
        name: "瘈脈",
        yomi: "けいみゃく",
        locationRaw: "頭部、(乳様突起)の[中央]、(翳風)と(角孫)を結ぶ{耳の輪郭に沿った}曲線上、翳風から(3分の1)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "TE19",
        name: "顱息",
        yomi: "ろそく",
        locationRaw: "頭部、(翳風)と(角孫)を結ぶ{耳の輪郭に沿った}曲線上で、翳風から(3分の2)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "TE20",
        name: "角孫",
        yomi: "かくそん",
        locationRaw: "頭部(耳尖)のあたるところ。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "TE21",
        name: "耳門",
        yomi: "じもん",
        locationRaw: "顔面部、(耳珠上の切痕)と(下顎骨の関節突起)の間、陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "TE22",
        name: "和髎",
        yomi: "わりょう",
        locationRaw: "頭部、(もみあげ)の[後]方、(耳介の付け根)の[前]方、[浅側頭動]脈の[後]方。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "TE23",
        name: "糸竹空",
        yomi: "しちくくう",
        locationRaw: "頭部、(眉毛)[外]端の陥凹部。",
        kaname5: "",
        guyu: ""
      }
    ]
  },
  {
    id: "GB",
    name: "足の少陽胆経",
    shortName: "GB",
    totalCount: 44,
    points: [
      {
        code: "GB1",
        name: "瞳子髎",
        yomi: "どうしりょう",
        locationRaw: "頭部、(外眼角)の外方(5)分、陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB2",
        name: "聴会",
        yomi: "ちょうえ",
        locationRaw: "顔面部、(珠間切痕)と(下顎骨関節突起)の間、陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB3",
        name: "上関",
        yomi: "じょうかん",
        locationRaw: "頭部、(頬骨弓)[中央]の[上際]陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB4",
        name: "頷厭",
        yomi: "がんえん",
        locationRaw: "頭部、(頭維)と(曲鬢)を結ぶ曲線上、頭維から(4分の1)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB5",
        name: "懸顱",
        yomi: "けんろ",
        locationRaw: "頭部、(頭維)と(曲鬢)を結ぶ曲線上の(中点)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB6",
        name: "懸釐",
        yomi: "けんり",
        locationRaw: "頭部、(頭維)と(曲鬢)を結ぶ曲線上、頭維から(4分の3)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB7",
        name: "曲鬢",
        yomi: "きょくびん",
        locationRaw: "頭部、(もみあげ)[後]縁の垂線と(耳尖)の水平線の[交]点。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB8",
        name: "率谷",
        yomi: "そっこく",
        locationRaw: "頭部、(耳尖)の直上、髪際の上方(1寸5分)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB9",
        name: "天衝",
        yomi: "てんしょう",
        locationRaw: "頭部、(耳介の付け根)の[後]縁の直上、髪際の上方(2寸)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB10",
        name: "浮白",
        yomi: "ふはく",
        locationRaw: "頭部、(乳様突起)の[後上]方、(天衝)と(完骨)を結ぶ「耳の輪郭に沿った」曲線上、天衝から(3分の1)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB11",
        name: "頭竅陰",
        yomi: "あたまきょういん",
        locationRaw: "頭部、(乳様突起)の[後上]方、(天衝)と(完骨)を結ぶ「耳の輪郭に沿った」曲線上、天衝から(3分の2)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB12",
        name: "完骨",
        yomi: "かんこつ",
        locationRaw: "前頸部、(乳様突起)の[後下]方、陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB13",
        name: "本神",
        yomi: "ほんじん",
        locationRaw: "頭部、[前髪際]の後方(5)分、前正中線の外方(3)寸。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB14",
        name: "陽白",
        yomi: "ようはく",
        locationRaw: "頭部、(眉)の上方(1)寸、(瞳孔線上)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB15",
        name: "頭臨泣",
        yomi: "あたまりんきゅう",
        locationRaw: "頭部、[前髪際]から入ること(5)分、(瞳孔線上)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB16",
        name: "目窓",
        yomi: "もくそう",
        locationRaw: "頭部、[前髪際]から入ること(1寸5分)、(瞳孔線上)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB17",
        name: "正営",
        yomi: "しょうえい",
        locationRaw: "頭部、[前髪際]から入ること(2寸5分)。(瞳孔線上)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB18",
        name: "承霊",
        yomi: "しょうれい",
        locationRaw: "頭部、[前髪際]から入ること(4)寸、(瞳孔線上)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB19",
        name: "脳空",
        yomi: "のうくう",
        locationRaw: "頭部、(外後頭隆起上縁)と同じ高さ、(風池)の直上。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB20",
        name: "風池",
        yomi: "ふうち",
        locationRaw: "前頸部、(後頭骨)の[下]方、(胸鎖乳突筋)と(僧帽筋)の[起始部]の間、陥凹部。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB21",
        name: "肩井",
        yomi: "けんせい",
        locationRaw: "後頸部、(第7頸椎棘突起)と(肩峰外縁)を結ぶ線上の[中]点。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB22",
        name: "淵腋",
        yomi: "えんえき",
        locationRaw: "側胸部、第(4)肋間、(中腋窩線上)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB23",
        name: "輒筋",
        yomi: "ちょうきん",
        locationRaw: "側胸部、第(4)肋間、[中腋窩線]の前方(1)寸。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB24",
        name: "日月",
        yomi: "じつげつ",
        locationRaw: "前胸部、第(7)肋間、前正中線の外方(4)寸。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB25",
        name: "京門",
        yomi: "けいもん",
        locationRaw: "側腹部、(第12肋骨端下縁)。",
        kaname5: "",
        guyu: ""
      },
      {
        code: "GB26",
        name: "帯脈",
        yomi: "たいみゃく",
        locationRaw: "側腹部、(第11肋骨端下方)、(臍中央)と同じ高さ。",
        kaname5: "",
        guyu: ""
      }
    ]
  }
];



