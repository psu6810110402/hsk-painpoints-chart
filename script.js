// HSK Preparation Pain Points Dataset (Academic/Reference styled)
const categories = [
  {
    id: 1,
    title:
      "1. ภาวะสมองตื้อและแต่งประโยคไม่ได้ (Blanking & Writing/Grammar Difficulties)",
    shortTitle: "สมองตื้อ & แต่งประโยค",
    line1: "สมองตื้อ &",
    line2: "แต่งประโยคไม่ได้",
    emoji: "🔴",
    size: "XL",
    radius: 92,
    color: "#b9252b",
    indexStr: "1",
    countStr: "(19/21 คน)",
    indexY: -30,
    titleY: -8,
    lineHeight: 18,
    countY: 38,
    titleSize: "15px",
    description:
      "Pain Point อันดับ 1 — 19 จาก 21 ผู้ให้สัมภาษณ์ (90%) ระบุว่าเขียนยาก สมองตื้อเมื่อต้องดึงไวยากรณ์มาแต่งประโยคในชั่วโมงสอบจริง แม้จะอ่านและท่องศัพท์มาแล้วก็ตาม",
    quotes: [
      {
        speaker: "คุณฟ้า",
        text: "พออ่านศัพท์ไปเยอะๆ จริงๆอ่ะ มันจะแบลงค์ (Blank) มันจะตื้อกัน ไม่รู้ว่าจะต้องทำยังไง... มันอ่านศัพท์ก็จริงอ่ะฉันอ่านหมดแล้ว... แต่ฉันจำได้ไม่หมด",
      },
      {
        speaker: "คุณบัว",
        text: "ไวยากรณ์จีนกับไทยอ่ะมันสลับกันหมดเลย เหมือนเราบอกว่าเราไปกินข้าวที่โรงอาหารใช่ไหม จีนมันจะพูดว่าเราไปโรงอาหารกินข้าว... เราจะแอบสับสนแบบเอาไวยากรณ์ไทยอ่ะไปใช้กับจีนแล้วมันผิด",
      },
      { speaker: "คุณเฟียต", text: "จำไวยากรณ์ไม่ค่อยได้" },
      {
        speaker: "พี่หงส์",
        text: "พาร์ทเขียนยากสุด จำตัวขีดโครงสร้างประโยคไม่ได้",
      },
      { speaker: "คุณเอ้", text: "ไวยากรณ์จีนชอบสลับตำแหน่ง" },
      { speaker: "คุณเบล", text: "พาร์ทเขียนยาก นึกคำศัพท์แต่งประโยคไม่ออก" },
      { speaker: "คุณไคซิง", text: "จำเส้นขีดตัวอักษรไม่ได้ เขียนไม่ออก" },
      {
        speaker: "คุณอาบี๋",
        text: "มีปัญหาเรื่องหลักไวยากรณ์จีน ไม่สอดคล้องกับโครงสร้างประโยคภาษาไทย",
      },
    ],
  },
  {
    id: 2,
    title: "2. กับดักวิธีเรียน: ทุ่มเทมากแต่ผิดทิศทาง (The Study Trap)",
    shortTitle: "กับดักวิธีเรียน",
    line1: "กับดักวิธีเรียน:",
    line2: "ทุ่มเทผิดทิศ",
    emoji: "🟠",
    size: "L",
    radius: 82,
    color: "#dd7a2b",
    indexStr: "2",
    countStr: "(17/21 คน)",
    indexY: -26,
    titleY: -6,
    lineHeight: 16,
    countY: 32,
    titleSize: "14px",
    description:
      "17/21 (81%) ตะลุยข้อสอบเก่า, 14/21 (67%) คัดลายมือ/ท่องจำ — เป็น 2 วิธีหลักที่ผู้เรียนไทยพึ่งพา แต่ไม่มีระบบบอกว่าพัฒนาขึ้นหรือเปล่า",
    quotes: [
      {
        speaker: "คุณเฟียต",
        text: "หนูใช้เวลาคัดเยอะอยู่ แบบหนูเลิกเรียนรีบกินข้าวแล้วก็รีบมาคัด รีบจำถึงตี 3 อ่ะ เพราะว่าหนูกลัวไม่ผ่าน... แต่พอสอบเสร็จมารู้ผลมันเหมือนรู้เลยว่าตัวเองเครียดเกินไป",
      },
      {
        speaker: "คุณบัว",
        text: "ลิมิตแต่ละวันก็จะอยู่ประมาณ 30-40 คำ... เราจะมองคำศัพท์จาก iPad แล้วก็ เขียนวนๆ ไปจนกว่ามันจะจำได้อ่ะ",
      },
      {
        speaker: "คุณเพลง",
        text: "เอาข้อผิดอ่ะมาทำซ้ำๆ เรื่อยๆ ส่วนมากจะจำมากกว่า ผมเน้นจำแล้วก็เขียน จำแล้วก็เขียนอย่างเงี้ยครับ ไปเรื่อยๆ",
      },
      {
        speaker: "คุณวรรณ",
        text: "ถ้าสมมุติเราเอาแต่จำศัพท์อย่างเดียว... โดยที่เราไม่รู้ว่าข้อสอบมันเป็นแนวไหนอ่ะ รู้สึกว่าถ้าเราอ่านไปแบบเนี้ยมันไม่มีประโยชน์ เหมือนทริกของเราก็คือเราอ่ะจะไปดูในข้อสอบว่ามันออกแนวไหน",
      },
      {
        speaker: "คุณเกม",
        text: "เป็นวัยทำงานมีเวลาน้อยมาก จึงต้องทุ่มเทกับการทำข้อสอบเก่าเดาแนวทางข้อสอบ",
      },
      {
        speaker: "พี่เบล",
        text: "คัดคำศัพท์รวมถึง 2,500 คำ คัดคำละ 10-20 ครั้ง วนลูปไปเรื่อยๆ เพื่อความเคยชิน",
      },
      {
        speaker: "คุณไข่มุก",
        text: "คัดจำแบบดั้งเดิม ท่องอัดๆ ศัพท์ตัวจีนให้ได้มากที่สุดก่อนวันสอบ",
      },
      {
        speaker: "คุณไคซิง",
        text: "ใช้วิธีมองคำศัพท์แล้วคัดตัวขีดซ้ำๆ จนกว่าตาจะจำรูปตัวอักษรได้",
      },
      {
        speaker: "Survey N=21",
        text: "17/21 (81%) ตะลุยข้อสอบเก่า, 14/21 (67%) คัดลายมือ/ท่องจำ — เป็น 2 วิธีหลักที่ผู้เรียนไทยพึ่งพา แต่ไม่มีระบบบอกว่าพัฒนาขึ้นหรือเปล่า",
      },
    ],
  },
  {
    id: 3,
    title:
      "3. ช่องโหว่ที่ยังว่างเปล่า: ไม่มีใครบอกว่าผิดตรงไหน (The Feedback Void)",
    shortTitle: "ช่องโหว่ขาด Feedback",
    line1: "ช่องโหว่:",
    line2: "ไม่รู้ว่าผิดตรงไหน",
    emoji: "🔵",
    size: "M",
    radius: 70,
    color: "#2c6fb2",
    indexStr: "3",
    countStr: "(15/21 คน)",
    indexY: -22,
    titleY: -4,
    lineHeight: 15,
    countY: 26,
    titleSize: "12px",
    description:
      "15 จาก 21 ผู้ให้สัมภาษณ์ (71%) มีปัญหา Feedback Writing — ทำข้อสอบแล้วรู้แค่ว่าผิด แต่ไม่รู้ว่าผิดตรงไหนและเพราะอะไร",
    quotes: [
      {
        speaker: "คุณบัว",
        text: "เฉลยในอินเทอร์เน็ตส่วนใหญ่เขาจะบอกแค่ตัวเลือกช้อยส์เฉยๆ ว่าข้อนี้ตอบ A ตอบ B... ไม่บอกเหตุผลหรือคำแปลเลยว่าทำไมถึงต้องตอบข้อนี้",
      },
      {
        speaker: "คุณฟ้า",
        text: "เรามั่นใจว่าเราตอบข้อนี้มันถูก แต่กลายเป็นว่ามันไปตอบอีกข้อหนึ่ง เราก็อยากรู้ว่าทำไมมันตอบข้อนี้ (เฉลยแอปไม่ยอมบอกเหตุผล)",
      },
      {
        speaker: "คุณเอ้",
        text: "(ตอนฝึกเขียน) เราจะรู้ไหมหรอว่าเราแต่งประโยคนั้นถูกหรือผิด... ส่วนมากก็ทำไปก่อนแล้วเหมือนกับคำที่ไม่รู้ก็เว้นไว้",
      },
      {
        speaker: "พี่เฟยเฟย",
        text: "พาร์ทเขียนแต่งประโยคส่งตรวจยาก และเฉลยในเว็บประเมินรายละเอียดข้อผิดพลาดไม่ได้เลย",
      },
      {
        speaker: "คุณญดาพร",
        text: "ทำแบบทดสอบเสร็จก็อยากรู้ที่มาที่ไปเวลาเฉลยผิด แต่อธิบายมีน้อยมากและไม่บอกเหตุผลแวดล้อม",
      },
      {
        speaker: "พี่หงส์",
        text: "ไม่มีครูหรือเครื่องมือช่วยตรวจคำศัพท์หรือไวยากรณ์ในการแต่งประโยคเขียน",
      },
    ],
  },
  {
    id: 4,
    title: "4. กำแพงเวลา: เตรียมน้อย กดดันสูง พังในชั่วโมงสอบ (The Time Wall)",
    shortTitle: "กำแพงเวลา",
    line1: "กำแพงเวลา",
    line2: "เตรียมน้อย กดดันสูง",
    emoji: "🟣",
    size: "L",
    radius: 76,
    color: "#7f5ca7",
    indexStr: "4",
    countStr: "(16/21 คน)",
    indexY: -22,
    titleY: -4,
    lineHeight: 15,
    countY: 26,
    titleSize: "12px",
    description:
      "16 จาก 21 ผู้ให้สัมภาษณ์ (76%) ระบุว่าพาร์ทการอ่านจับใจความและบริหารเวลาไม่ทันในห้องสอบ ร่วมกับความกดดันสะสม และ Listening เปิดรอบเดียว — หลุดโฟกัสคือหมด",
    quotes: [
      {
        speaker: "คุณฟ้า",
        text: "แทบจะกระอักเลือดนิดนึง เพราะว่ามันมีเวลาเตรียมแค่เดือนเดียว แล้วก็ในเวลาเดือนนั้นอ่ะ รู้สึกกับกีฬาสีด้วย... แทบจะไม่มีเวลาว่างเลย",
      },
      {
        speaker: "คุณบัว",
        text: "ใช้เวลาแบบจริง ๆ จัง ๆ ก็คือ 1 เดือน เพราะว่าช่วงนั้นมันจำเป็นต้องสอบแล้ว และเราต้องเก็บเนื้อหาอีกครึ่งนึง... ให้หมด",
      },
      {
        speaker: "คุณวรรณ",
        text: "ด้วยความที่เราต้องทำงานไปด้วย... ตอนแรกตั้งเป้าไว้วันละ 4 ชั่วโมง แต่เอาเข้าจริงทำไม่ไหว เพราะเหนื่อยและเพลีย... เลยต้องลดระดับลงมาเหลือแค่อ่านให้ได้วันละ 1-2 ชั่วโมง",
      },
      {
        speaker: "คุณเกม",
        text: "ต้องเรียนรู้ไปด้วยและทำงานประจำไปด้วย มีข้อจำกัดด้านเวลาและพลังงานร่างกายที่ l้า",
      },
      {
        speaker: "คุณอาบี๋",
        text: "พาร์ทการอ่านและการจับคู่คำในข้อสอบจริงกดดันในเรื่องของเวลามากๆ",
      },
      {
        speaker: "คุณไคซิง",
        text: "ต้องอ่านหนังสือเตรียมตัวอัดๆ ภายใต้เวลาที่จำกัดเพื่อผลลัพธ์สอบผ่านให้เร็ว",
      },
      {
        speaker: "คุณเกม",
        text: "ใบเซอร์หมดอายุ 2 ปี กดดันมากต้องสอบใหม่ตลอด ไม่มีทางหยุดพักจากความกดดันได้",
      },
    ],
  },
  {
    id: 5,
    title:
      "5. ชัยชนะที่กลวง: ผ่านแต่ไม่ได้ความเข้าใจที่แท้จริง (Hollow Victory)",
    shortTitle: "ชัยชนะที่กลวง",
    line1: "ชัยชนะกลวง",
    line2: "ผ่านแต่ไม่เข้าใจ",
    emoji: "🟢",
    size: "XS",
    radius: 46,
    color: "#419f59",
    indexStr: "5",
    countStr: "(5/21 คน)",
    indexY: -16,
    titleY: -1,
    lineHeight: 13,
    countY: 26,
    titleSize: "10.5px",
    description:
      "พบใน 5 จาก 21 ผู้ให้สัมภาษณ์ (24%) — ผ่านแบบฉิวเฉียดคาบเส้น 180 คะแนน หรือสอบตก สะท้อนว่าการเตรียมแบบท่องจำไม่สร้างความเข้าใจจริง คะแนนสอบไม่ตรงกับความสามารถที่ใช้งานได้จริง",
    quotes: [
      {
        speaker: "คุณบัว",
        text: "สอบผ่านเกณฑ์มาแบบฉิวเฉียด ได้ 183 คะแนน (เกณฑ์ผ่าน 180) รู้สึกว่ารอดมาได้เพราะโชคช่วยมากกว่าความรู้จริง",
      },
      {
        speaker: "คุณเพลง",
        text: "ได้ 180 คะแนนพอดิบพอดี ผ่านเกณฑ์เส้นยาแดงผ่าแปด ลุ้นเหนื่อยมากๆ",
      },
      {
        speaker: "คุณเฟียต",
        text: "ผ่านแบบคาบเส้นตายแบบฉิวเฉียดสุดๆ รู้ตัวเลยว่าตัวเองเครียดและกดดันจนเกินไป",
      },
      {
        speaker: "คุณวรรณ",
        text: "ในชีวิตจริงสื่อสารได้ แต่พอสอบหลักไวยากรณ์ผิดหมด",
      },
      {
        speaker: "คุณฟ้า",
        text: "ตะลุยโจทย์เก่าแล้วแต่ไม่รู้ว่าตัวเองพัฒนาขึ้นมั้ย ทำซ้ำๆ ได้คะแนนเท่าเดิม ไม่รู้จะแก้ตรงไหน",
      },
    ],
  },
  {
    id: 6,
    title:
      "6. เงินที่หายไป: ลงทุนสูงแต่ยังติดอยู่ที่เดิม (Money Down the Drain)",
    shortTitle: "เงินที่หายไป",
    line1: "เงินที่หายไป",
    line2: "ลงทุนสูง ติดอยู่เดิม",
    emoji: "🟡",
    size: "S",
    radius: 52,
    color: "#c8891e",
    indexStr: "6",
    countStr: "(12/21 คน)",
    indexY: -20,
    titleY: -3,
    lineHeight: 15,
    countY: 24,
    titleSize: "11px",
    description:
      "12 จาก 21 ผู้ให้สัมภาษณ์ (57%) เคยลงทุนกับคอร์ส หนังสือ หรือ AI tools แต่ยังรู้สึกว่าไม่มีอะไรอธิบายเหตุผลความผิดได้กระชับ และตำราส่วนใหญ่ยังไม่ตรงกับระบบ HSK 3.0",
    quotes: [
      {
        speaker: "คุณบัว",
        text: "ChatGPT ตรวจให้ได้แต่อธิบายยาวมาก ไม่รู้จะเริ่มอ่านจากไหน ยาวไปจนขี้เกียจอ่านและไม่เข้าใจอยู่ดี",
      },
      {
        speaker: "คุณฟ้า / ไข่มุก",
        text: "SuperTest มันบอกแค่ว่าผิด แต่ไม่บอกว่าทำไมข้ออื่นถึงผิด ไม่มีประโยชน์เลยถ้าไม่รู้เหตุผล",
      },
    ],
  },
  {
    id: 7,
    title:
      "7. กำแพงอักษร: ดิจิทัลเนทีฟที่เขียนจีนด้วยมือไม่ออก (Character Barrier)",
    shortTitle: "กำแพงอักษร",
    line1: "กำแพงอักษร",
    line2: "เขียนมือไม่ออก",
    emoji: "🩵",
    size: "M",
    radius: 64,
    color: "#1e8fa5",
    indexStr: "7",
    countStr: "(14/21 คน)",
    indexY: -17,
    titleY: -2,
    lineHeight: 13,
    countY: 22,
    titleSize: "10.5px",
    description:
      "14 จาก 21 ผู้ให้สัมภาษณ์ (67%) ใช้วิธีท่องจำ/คัดลายมือ แต่ชินกับการพิมพ์จนจำขีดและโครงสร้างตัวอักษรจีนไม่ได้ พอต้องหยิบปากกาในห้องสอบ แม้แต่ตัวที่เคยรู้ก็เบลอหมด",
    quotes: [
      {
        speaker: "คุณไข่มุก",
        text: "เขียนด้วยมือไม่ค่อยเป็นแล้ว ชินกับการพิมพ์ ตอนสอบต้องเขียนจริงๆ ไม่รู้จะทำยังไง",
      },
      {
        speaker: "พี่หงส์",
        text: "พาร์ทเขียนยากสุด จำตัวขีดโครงสร้างประโยคไม่ได้",
      },
      { speaker: "คุณไคซิง", text: "จำเส้นขีดตัวอักษรไม่ได้ เขียนไม่ออก" },
    ],
  },
  {
    id: 8,
    title: "8. ความรู้ที่ใช้ไม่ได้: ตำรากับชีวิตจริงคนละโลก (Dead Knowledge)",
    shortTitle: "ความรู้ใช้ไม่ได้",
    line1: "ความรู้",
    line2: "ที่ใช้ไม่ได้จริง",
    emoji: "🟤",
    size: "M",
    radius: 58,
    color: "#7a6320",
    indexStr: "8",
    countStr: "(13/21 คน)",
    indexY: -14,
    titleY: -1,
    lineHeight: 12,
    countY: 20,
    titleSize: "10px",
    description:
      "13 จาก 21 ผู้ให้สัมภาษณ์ (62%) ใช้ AI/App แล้วพบว่า AI ให้คำตอบแบบตำรา ไม่เป็นธรรมชาติ และศัพท์ HSK ไม่ตรงกับชีวิตจริงหรืองาน",
    quotes: [
      {
        speaker: "คุณเกม",
        text: "ศัพท์โรงงาน QC กับศัพท์ในตำรา HSK มันแทบจะเป็นคนละโลก ใช้กันคนละชุดเลย ทำให้ไม่รู้จะเรียนแบบไหน",
      },
      {
        speaker: "คุณอาบี๋",
        text: "ติด iPad แล้วแอบเปิดดิกทันทีเลย ไม่ลองคิดเอง เพราะไม่มั่นใจว่าศัพท์ที่รู้มันตรงกับที่ข้อสอบถามหรือเปล่า",
      },
    ],
  },
];

// Generate visual simulation dataset containing main categories + small ambient filler bubbles
const simulationData = [];

categories.forEach((cat) => {
  // Push the main interactive bubble
  simulationData.push({
    isMain: true,
    id: cat.id,
    parentId: cat.id,
    title: cat.title,
    shortTitle: cat.shortTitle,
    line1: cat.line1,
    line2: cat.line2,
    emoji: cat.emoji,
    size: cat.size,
    radius: cat.radius,
    color: cat.color,
    indexStr: cat.indexStr,
    countStr: cat.countStr,
    indexY: cat.indexY,
    titleY: cat.titleY,
    lineHeight: cat.lineHeight,
    countY: cat.countY,
    titleSize: cat.titleSize,
    description: cat.description,
    quotes: cat.quotes,
  });

  // Add small visual filler bubbles (no text labels, matching parent category color)
  // These create the realistic "UK Expenditure Chart" clustered effect
  const fillerSizes = [22, 16, 12, 10, 8, 7, 5];
  fillerSizes.forEach((r, idx) => {
    simulationData.push({
      isMain: false,
      id: cat.id * 100 + idx,
      parentId: cat.id,
      radius: r,
      color: cat.color,
    });
  });
});

// App State
let activeNode = null;
let currentQuoteIndex = 0;
let simulation = null;
let currentView = "bubble";

// DOM Selectors
const detailsCard = document.getElementById("details-card");
const cardPlaceholder = document.getElementById("card-placeholder");
const cardContent = document.getElementById("card-content");

// SVG Setup (Strictly locked 16:9 viewBox coordinates)
const baseWidth = 1000;
const baseHeight = 562.5;

const svg = d3
  .select("#bubble-chart-container")
  .append("svg")
  .attr("width", "100%")
  .attr("height", "100%")
  .attr("viewBox", `0 0 ${baseWidth} ${baseHeight}`)
  .attr("preserveAspectRatio", "xMidYMid meet");

// Force simulation coordinate offsets (Grouped inside Left 70% area)
const centerX = 360;
const centerY = 281.25;

function initSimulation() {
  if (simulation) simulation.stop();

  simulation = d3
    .forceSimulation(simulationData)
    .force("x", d3.forceX(centerX).strength(0.09))
    .force("y", d3.forceY(centerY).strength(0.09))
    // Tight collision packing for UK expenditure chart look
    .force("collide", d3.forceCollide((d) => d.radius + 2).strength(0.96))
    .force("charge", d3.forceManyBody().strength(-12))
    .alphaDecay(0.02)
    .on("tick", ticked);
}

// Draw D3 elements group
const nodeGroup = svg.append("g").attr("class", "nodes");

let nodes = nodeGroup
  .selectAll(".bubble-node")
  .data(simulationData)
  .enter()
  .append("g")
  .attr("class", "bubble-node")
  .call(
    d3.drag().on("start", dragstarted).on("drag", dragged).on("end", dragended),
  )
  .on("click", (event, d) => {
    event.stopPropagation();
    // Clicking a filler bubble redirects selection to its parent main bubble
    const targetNode = d.isMain
      ? d
      : simulationData.find((n) => n.isMain && n.id === d.parentId);
    if (targetNode) {
      selectNode(targetNode);
    }
  });

// 1. Draw SVG solid circles (White separator border)
const circles = nodes
  .append("circle")
  .attr("r", (d) => d.radius)
  .attr("fill", (d) => d.color)
  .attr("stroke", "rgba(15, 23, 42, 0.12)")
  .attr("stroke-width", "1.5px")
  .style("cursor", (d) => (d.isMain ? "pointer" : "default"))
  .style(
    "transition",
    "stroke-width 0.2s ease, stroke 0.2s ease, filter 0.3s ease",
  );

// Filter to only main nodes for text label overlays
const mainNodes = nodes.filter((d) => d.isMain);

// 2. Render Category index numbers
mainNodes
  .append("text")
  .attr("class", "node-index")
  .attr("text-anchor", "middle")
  .attr("y", (d) => d.indexY + d.radius * 0.1)
  .style("font-family", "var(--font-body)")
  .style("font-size", "11px")
  .style("font-weight", "500")
  .style("fill", "#ffffff")
  .style("opacity", "0.9")
  .text((d) => d.indexStr);

// 3. Render bold condensed titles (Zero coordinate offsets during export)
const labels = mainNodes
  .append("text")
  .attr("class", "node-label")
  .attr("text-anchor", "middle")
  .attr("y", (d) => d.titleY + d.radius * 0.1)
  .style("font-family", "var(--font-display)")
  .style("font-weight", "800")
  .style("font-size", (d) => d.titleSize)
  .style("fill", "#ffffff");

labels
  .append("tspan")
  .attr("x", 0)
  .attr("dy", "0")
  .text((d) => d.line1);

labels
  .append("tspan")
  .attr("x", 0)
  .attr("dy", (d) => d.lineHeight)
  .text((d) => d.line2);

// 4. Render Qualitative Metric labels (interviewee count) - Removed per user request

// --- Draw SVG Legend (Right 30% of the SVG Viewport, mimicking the UK Gov Chart) ---
const legendX = 720;
const legendStartY = 135;
const legendSpacing = 52;

// Legend Title text
svg
  .append("text")
  .attr("x", legendX)
  .attr("y", legendStartY - 40)
  .style("font-family", "var(--font-display)")
  .style("font-weight", "800")
  .style("font-size", "16px")
  .style("fill", "var(--text-main)")
  .style("letter-spacing", "0.5px")
  .text("PAIN POINTS CLUSTERS");

const svgLegendGroup = svg.append("g").attr("class", "svg-legend");

const svgLegendItems = svgLegendGroup
  .selectAll(".svg-legend-item")
  .data(categories)
  .enter()
  .append("g")
  .attr("class", "svg-legend-item")
  .attr("data-id", (d) => d.id)
  .style("cursor", "pointer")
  .on("click", (event, d) => {
    event.stopPropagation();
    selectNode(d);
  });

// Square indicators
svgLegendItems
  .append("rect")
  .attr("x", legendX)
  .attr("y", (d, i) => legendStartY + i * legendSpacing - 12)
  .attr("width", 14)
  .attr("height", 14)
  .attr("rx", 4)
  .attr("fill", (d) => d.color)
  .attr("class", "svg-legend-rect")
  .style("transition", "stroke 0.2s ease, stroke-width 0.2s ease");

// Label texts next to squares
svgLegendItems
  .append("text")
  .attr("x", legendX + 24)
  .attr("y", (d, i) => legendStartY + i * legendSpacing)
  .style("font-family", "var(--font-display)")
  .style("font-weight", "800")
  .style("font-size", "13px")
  .style("fill", "var(--text-muted)")
  .attr("class", "svg-legend-text")
  .text((d) => `${d.size} - ${d.shortTitle}`);

// Background click deselects active node
svg.on("click", (event) => {
  if (event.target.tagName === "svg") {
    deselectNode();
  }
});

// --- Rank View (Priority Leaderboard) Data Calculations & SVG Group Setup ---
const sortedCategories = [...categories].sort((a, b) => {
  const freqA = parseInt(a.countStr.match(/\d+/)?.[0]) || 0;
  const freqB = parseInt(b.countStr.match(/\d+/)?.[0]) || 0;
  if (freqB !== freqA) return freqB - freqA;
  return b.radius - a.radius;
});

const categoryRankMap = {};
sortedCategories.forEach((cat, idx) => {
  categoryRankMap[cat.id] = idx;
});

const startY = 105;
const spacingY = 55;

const rankViewGroup = svg
  .append("g")
  .attr("class", "rank-view-group")
  .style("opacity", 0)
  .style("pointer-events", "none");

// Leaderboard Title Headers
rankViewGroup
  .append("text")
  .attr("x", 48)
  .attr("y", 45)
  .style("font-family", "var(--font-display)")
  .style("font-weight", "800")
  .style("font-size", "17px")
  .style("fill", "var(--text-main)")
  .text("PRIORITY LEADERBOARD: IMPACT RANKING");

rankViewGroup
  .append("text")
  .attr("x", 48)
  .attr("y", 68)
  .style("font-family", "var(--font-body)")
  .style("font-weight", "500")
  .style("font-size", "11px")
  .style("fill", "var(--text-dark)")
  .text(
    "จัดอันดับปัญหาตาม Impact Score (ระดับความรุนแรงของปัญหา × จำนวนครั้งที่พบในกลุ่มตัวอย่าง)",
  );

const rankRows = rankViewGroup
  .selectAll(".rank-row")
  .data(sortedCategories)
  .enter()
  .append("g")
  .attr("class", "rank-row")
  .attr("data-id", (d) => d.id)
  .style("cursor", "pointer")
  .on("click", (event, d) => {
    event.stopPropagation();
    selectNode(d);
  });

// Transparent interactive highlight backgrounds
rankRows
  .append("rect")
  .attr("x", 25)
  .attr("y", (d, idx) => startY + idx * spacingY - 24)
  .attr("width", 950)
  .attr("height", 45)
  .attr("rx", 8)
  .attr("fill", "rgba(0,0,0,0)")
  .attr("class", "rank-row-bg");

// Rank numbering (e.g. #1, #2, etc.)
rankRows
  .append("text")
  .attr("x", 48)
  .attr("y", (d, idx) => startY + idx * spacingY + 5)
  .style("font-family", "var(--font-display)")
  .style("font-weight", "800")
  .style("font-size", "15px")
  .style("fill", "var(--text-dark)")
  .text((d, idx) => `#${idx + 1}`);

// Clean Title text next to bullets
rankRows
  .append("text")
  .attr("x", 125)
  .attr("y", (d, idx) => startY + idx * spacingY + 5)
  .style("font-family", "var(--font-display)")
  .style("font-weight", "700")
  .style("font-size", "14px")
  .style("fill", "var(--text-main)")
  .text((d) => d.title.split(". ")[1] || d.title);

// Progress Bar Track Rail
rankRows
  .append("rect")
  .attr("x", 520)
  .attr("y", (d, idx) => startY + idx * spacingY - 7)
  .attr("width", 220)
  .attr("height", 10)
  .attr("rx", 5)
  .attr("fill", "rgba(15, 23, 42, 0.05)");

// Progress Bar Fill (Animate dynamically via switchView)
rankRows
  .append("rect")
  .attr("x", 520)
  .attr("y", (d, idx) => startY + idx * spacingY - 7)
  .attr("width", 0)
  .attr("height", 10)
  .attr("rx", 5)
  .attr("fill", (d) => d.color)
  .attr("class", "rank-bar-fill");

// Value metadata indicators
rankRows
  .append("text")
  .attr("x", 755)
  .attr("y", (d, idx) => startY + idx * spacingY + 5)
  .style("font-family", "var(--font-body)")
  .style("font-weight", "600")
  .style("font-size", "12px")
  .style("fill", "var(--text-muted)")
  .text((d) => {
    return `ขนาด ${d.size} • ${d.countStr.replace(/[()]/g, "")}`;
  });

// Physics updates
function ticked() {
  if (currentView === "rank") return;
  nodes.attr("transform", (d) => {
    if (!d) return "";
    // Restrict bubbles X strictly to the left 700px zone to avoid overlap with the legend
    d.x = Math.max(d.radius + 20, Math.min(700 - d.radius - 20, d.x));
    d.y = Math.max(d.radius + 20, Math.min(baseHeight - d.radius - 20, d.y));
    return `translate(${d.x}, ${d.y})`;
  });
}

// Drag actions
function dragstarted(event, d) {
  if (currentView === "rank") return; // Disable drag in rank view
  if (!event.active) simulation.alphaTarget(0.2).restart();
  d.fx = d.x;
  d.fy = d.y;
}

function dragged(event, d) {
  if (currentView === "rank") return;
  d.fx = event.x;
  d.fy = event.y;
}

function dragended(event, d) {
  if (currentView === "rank") return;
  if (!event.active) simulation.alphaTarget(0);
  d.fx = null;
  d.fy = null;
}

// Bubble selection and details display
function selectNode(d) {
  if (activeNode && activeNode.id === d.id) {
    deselectNode();
    return;
  }

  activeNode = d;
  currentQuoteIndex = 0;

  // Highlight selection with glowing category border
  circles
    .attr("stroke", (node) =>
      node.parentId === d.id ? "#0f172a" : "rgba(15, 23, 42, 0.08)",
    )
    .attr("stroke-width", (node) =>
      node.parentId === d.id ? "3.5px" : "1.5px",
    )
    .style("filter", (node) =>
      node.parentId === d.id
        ? `drop-shadow(0 4px 10px rgba(15, 23, 42, 0.18))`
        : "none",
    );

  // Set active row class in Rank Leaderboard
  svg.selectAll(".rank-row").classed("active-row", (row) => row.id === d.id);

  updateLegendHighlight(d.id);
  renderDetailsCard(d);
}

function deselectNode() {
  activeNode = null;

  circles
    .attr("stroke", "rgba(15, 23, 42, 0.12)")
    .attr("stroke-width", "1.5px")
    .style("filter", "none");

  // Remove active row class in Rank Leaderboard
  svg.selectAll(".rank-row").classed("active-row", false);

  updateLegendHighlight(null);

  cardContent.classList.add("hidden");
  cardPlaceholder.classList.remove("hidden");
  detailsCard.className = "details-panel"; // This slides it out of view since it removes the 'open' class

  // Reset details card metric bars
  const freqBar = document.getElementById("metric-freq-bar");
  const sevBar = document.getElementById("metric-sev-bar");
  const scoreBar = document.getElementById("metric-score-bar");
  if (freqBar) freqBar.style.width = "0%";
  if (sevBar) sevBar.style.width = "0%";
  if (scoreBar) scoreBar.style.width = "0%";
}

// Legend Highlight update
function updateLegendHighlight(selectedId) {
  svg.selectAll(".svg-legend-item").style("opacity", function () {
    const id = parseInt(d3.select(this).attr("data-id"));
    if (selectedId === null) {
      return 1.0;
    } else if (id === selectedId) {
      return 1.0;
    } else {
      return 0.35;
    }
  });

  svg
    .selectAll(".svg-legend-rect")
    .attr("stroke", function (d) {
      return d.id === selectedId ? "#0f172a" : "none";
    })
    .attr("stroke-width", function (d) {
      return d.id === selectedId ? 1.5 : 0;
    });
}

// Details Sidebar update
function renderDetailsCard(d) {
  cardPlaceholder.classList.add("hidden");
  cardContent.classList.remove("hidden");

  detailsCard.className = "details-panel active-card open";
  detailsCard.style.setProperty("--accent-glow", d.color + "0d");
  detailsCard.style.setProperty("--accent-border", d.color);

  document.getElementById("card-emoji").textContent = d.emoji;
  document.getElementById("card-title").textContent = d.title;
  document.getElementById("card-description").textContent = d.description;

  const severityBadge = document.getElementById("card-severity-badge");
  severityBadge.style.display = "none";

  // Render detail card metrics progress bars
  const freq = parseInt(d.countStr.match(/\d+/)?.[0]) || 0;

  const freqPercent = Math.min((freq / 21) * 100, 100);
  const freqBar = document.getElementById("metric-freq-bar");
  if (freqBar) {
    freqBar.style.width = `${freqPercent}%`;
    freqBar.style.backgroundColor = d.color;
  }
  const freqVal = document.getElementById("metric-freq-val");
  if (freqVal) freqVal.textContent = d.countStr.replace(/[()]/g, "");

  // Severity & Impact Score hidden — removed per user request
  const sevBar = document.getElementById("metric-sev-bar");
  if (sevBar) sevBar.closest(".metric-row").style.display = "none";
  const scoreBar = document.getElementById("metric-score-bar");
  if (scoreBar) scoreBar.closest(".metric-row").style.display = "none";

  renderQuotesCarousel();
}

function renderQuotesCarousel() {
  if (!activeNode) return;
  const quoteData = activeNode.quotes[currentQuoteIndex];

  const quoteText = document.getElementById("carousel-quote");
  const quoteSpeaker = document.getElementById("carousel-speaker");
  const quoteProgress = document.getElementById("carousel-progress");

  const sourceLink = document.getElementById("carousel-source");
  quoteText.style.opacity = 0;
  quoteSpeaker.style.opacity = 0;

  setTimeout(() => {
    quoteText.textContent = `”${quoteData.text}”`;
    quoteSpeaker.textContent = `— ${quoteData.speaker}`;
    quoteProgress.textContent = `${currentQuoteIndex + 1} / ${activeNode.quotes.length}`;

    document.getElementById("quote-body-wrapper").style.borderColor =
      activeNode.color;
    quoteSpeaker.style.color = activeNode.color;

    if (quoteData.url) {
      sourceLink.href = quoteData.url;
      sourceLink.style.display = "inline";
      sourceLink.style.color = activeNode.color;
    } else {
      sourceLink.style.display = "none";
    }

    quoteText.style.opacity = 1;
    quoteSpeaker.style.opacity = 1;
  }, 150);
}

// Close details panel listener
const btnCloseDetails = document.getElementById("btn-close-details");
if (btnCloseDetails) {
  btnCloseDetails.addEventListener("click", () => {
    deselectNode();
  });
}

// Quotes Carousel controls
document.getElementById("prev-quote-btn").addEventListener("click", () => {
  if (!activeNode) return;
  currentQuoteIndex =
    (currentQuoteIndex - 1 + activeNode.quotes.length) %
    activeNode.quotes.length;
  renderQuotesCarousel();
});

document.getElementById("next-quote-btn").addEventListener("click", () => {
  if (!activeNode) return;
  currentQuoteIndex = (currentQuoteIndex + 1) % activeNode.quotes.length;
  renderQuotesCarousel();
});

// Simulation controls
document.getElementById("btn-jostle").addEventListener("click", () => {
  simulationData.forEach((d) => {
    d.vx += (Math.random() - 0.5) * 15;
    d.vy += (Math.random() - 0.5) * 15;
  });
  simulation.alpha(0.5).restart();
});

document.getElementById("btn-reset-layout").addEventListener("click", () => {
  simulationData.forEach((d) => {
    d.x = centerX + (Math.random() - 0.5) * 80;
    d.y = centerY + (Math.random() - 0.5) * 80;
    d.vx = 0;
    d.vy = 0;
  });
  deselectNode();
  simulation.alpha(0.8).restart();
});

// Canvas resize listener
window.addEventListener("resize", () => {
  if (simulation && currentView !== "rank") {
    simulation.alpha(0.1).restart();
  }
});

// Export SVG Element only to a 1920x1080 PNG Image (Zero text shifts)
document.getElementById("btn-export-image").addEventListener("click", () => {
  const btn = document.getElementById("btn-export-image");
  const originalText = btn.innerHTML;
  btn.innerHTML = "⏳ กำลังเซฟรูป...";
  btn.disabled = true;

  try {
    const svgElement = document.querySelector("#bubble-chart-container svg");
    const svgClone = svgElement.cloneNode(true);

    // Set SVG clone output dimensions to a standard 16:9 HD canvas (1920x1080)
    svgClone.setAttribute("width", "1920");
    svgClone.setAttribute("height", "1080");
    svgClone.setAttribute("viewBox", `0 0 ${baseWidth} ${baseHeight}`);

    // Embed CSS styles inside the cloned SVG document clone
    const styleElement = document.createElement("style");
    styleElement.textContent = `
      svg { background-color: #ffffff; }
      text { font-family: 'Oswald', 'Sarabun', system-ui, -apple-system, sans-serif; font-weight: 800; fill: #0f172a; }
      tspan { font-family: 'Oswald', 'Sarabun', system-ui, -apple-system, sans-serif; font-weight: 800; fill: #ffffff; }
      .svg-legend-text { fill: #1e293b !important; font-weight: 800; }
    `;
    svgClone.insertBefore(styleElement, svgClone.firstChild);

    // Serialize cloned document to XML string representation
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgClone);
    const svgBlob = new Blob([svgString], {
      type: "image/svg+xml;charset=utf-8",
    });

    // Generate URL link
    const URL = window.URL || window.webkitURL || window;
    const blobURL = URL.createObjectURL(svgBlob);

    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1920;
      canvas.height = 1080;

      const context = canvas.getContext("2d");

      // Draw white background canvas
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, 1920, 1080);

      // Draw image representation
      context.drawImage(image, 0, 0, 1920, 1080);

      // Trigger download
      const activeTitle = activeNode
        ? activeNode.shortTitle.replace(/\s+/g, "-").replace("&", "and")
        : "All";
      const filename = `HSK-PainPoints-Chart-${activeTitle}.png`;

      const link = document.createElement("a");
      link.download = filename;
      link.href = canvas.toDataURL("image/png");
      link.click();

      // Cleanup memory
      URL.revokeObjectURL(blobURL);
      btn.innerHTML = originalText;
      btn.disabled = false;
    };
    image.src = blobURL;
  } catch (err) {
    console.error("Export SVG to PNG error:", err);
    alert("ขออภัย เกิดข้อผิดพลาดในการดาวน์โหลดรูปภาพ");
    btn.innerHTML = originalText;
    btn.disabled = false;
  }
});

// Switch view layout (Cluster vs Leaderboard)
function switchView(view) {
  if (currentView === view) return;
  currentView = view;

  // Toggle button active classes in toolbar
  const btnBubble = document.getElementById("btn-view-bubble");
  const btnRank = document.getElementById("btn-view-rank");
  if (btnBubble) btnBubble.classList.toggle("active", view === "bubble");
  if (btnRank) btnRank.classList.toggle("active", view === "rank");

  // Show/Hide physics control buttons group in viz-controls
  const physicsControls = document.querySelector(".ctrl-btn-group");
  if (physicsControls) {
    if (view === "rank") {
      physicsControls.style.opacity = "0";
      physicsControls.style.pointerEvents = "none";
    } else {
      physicsControls.style.opacity = "1";
      physicsControls.style.pointerEvents = "all";
    }
  }

  if (view === "rank") {
    // 1. Stop simulation physics
    if (simulation) simulation.stop();

    // 2. Hide ambient/filler bubbles
    svg
      .selectAll(".bubble-node")
      .filter((d) => !d.isMain)
      .transition()
      .duration(400)
      .style("opacity", 0)
      .style("pointer-events", "none");

    // 3. Hide text labels inside main bubbles
    svg
      .selectAll(".bubble-node")
      .filter((d) => d.isMain)
      .selectAll(".node-index, .node-label")
      .transition()
      .duration(300)
      .style("opacity", 0);

    // 4. Move main bubbles to row positions
    svg
      .selectAll(".bubble-node")
      .filter((d) => d.isMain)
      .transition()
      .duration(800)
      .ease(d3.easeCubicInOut)
      .attr("transform", (d) => {
        const rank = categoryRankMap[d.id];
        d.x = 98;
        d.y = startY + rank * spacingY;
        return `translate(${d.x}, ${d.y})`;
      });

    // 5. Shrink main bubble circles
    svg
      .selectAll(".bubble-node circle")
      .filter((d) => d.isMain)
      .transition()
      .duration(800)
      .ease(d3.easeCubicInOut)
      .attr("r", 13)
      .attr("stroke", "rgba(15, 23, 42, 0.08)");

    // 6. Hide Legend on right
    svgLegendGroup
      .transition()
      .duration(400)
      .style("opacity", 0)
      .style("pointer-events", "none");

    // 7. Show Leaderboard overlay group
    rankViewGroup
      .transition()
      .duration(500)
      .style("opacity", 1)
      .style("pointer-events", "all");

    // 8. Animate horizontal progress bars
    rankViewGroup
      .selectAll(".rank-bar-fill")
      .transition()
      .duration(850)
      .delay((d, idx) => idx * 60)
      .ease(d3.easeCubicOut)
      .attr("width", (d) => {
        const freq = parseInt(d.countStr.match(/\d+/)?.[0]) || 0;
        return Math.min((freq / 21) * 220, 220);
      });
  } else {
    // 1. Hide Leaderboard overlay group
    rankViewGroup
      .transition()
      .duration(300)
      .style("opacity", 0)
      .style("pointer-events", "none");

    // Reset progress bar widths
    rankViewGroup.selectAll(".rank-bar-fill").attr("width", 0);

    // 2. Show Legend on right
    svgLegendGroup
      .transition()
      .duration(400)
      .style("opacity", 1)
      .style("pointer-events", "all");

    // 3. Restore main bubble circle size and stroke
    svg
      .selectAll(".bubble-node circle")
      .filter((d) => d.isMain)
      .transition()
      .duration(800)
      .ease(d3.easeCubicInOut)
      .attr("r", (d) => d.radius)
      .attr("stroke", "rgba(15, 23, 42, 0.12)");

    // 4. Restore labels inside main bubbles
    svg
      .selectAll(".bubble-node")
      .filter((d) => d.isMain)
      .select(".node-index")
      .transition()
      .duration(600)
      .style("opacity", 0.9);

    svg
      .selectAll(".bubble-node")
      .filter((d) => d.isMain)
      .select(".node-label")
      .transition()
      .duration(600)
      .style("opacity", 1);

    // node-count transition removed

    // 5. Show ambient/filler bubbles
    svg
      .selectAll(".bubble-node")
      .filter((d) => !d.isMain)
      .transition()
      .duration(600)
      .style("opacity", 1)
      .style("pointer-events", "all");

    // 6. Free node positions and restart simulation physics
    simulationData.forEach((d) => {
      d.fx = null;
      d.fy = null;
    });

    simulation.alpha(0.8).restart();
  }
}

// Bind View Switcher click listeners
const btnViewBubble = document.getElementById("btn-view-bubble");
const btnViewRank = document.getElementById("btn-view-rank");
if (btnViewBubble)
  btnViewBubble.addEventListener("click", () => switchView("bubble"));
if (btnViewRank)
  btnViewRank.addEventListener("click", () => switchView("rank"));

// Initialize simulation
initSimulation();

// Select Bubble 1 by default
setTimeout(() => {
  selectNode(categories[0]);
}, 400);
