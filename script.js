// HSK Preparation Pain Points Dataset (Academic/Reference styled)
const categories = [
  {
    id: 1,
    title: "1. ภาวะสมองตื้อและแต่งประโยคไม่ได้ (Blanking & Writing/Grammar Difficulties)",
    shortTitle: "สมองตื้อ & แต่งประโยค",
    line1: "สมองตื้อ &",
    line2: "แต่งประโยคไม่ได้",
    emoji: "🔴",
    size: "XL",
    radius: 92,
    color: "#b9252b", // UK Expenditure Crimson Red
    indexStr: "1.1",
    countStr: "(8 คน + 4 งานวิจัย)",
    indexY: -30,
    titleY: -8,
    lineHeight: 18,
    countY: 38,
    titleSize: "15px",
    description: "กลุ่มปัญหาหลักที่เป็น Pain Point ร่วมของผู้เตรียมสอบเกือบทุกคน (8-10+ คน) ที่สมองตื้อเมื่อดึงหลักไวยากรณ์มาเขียนประโยคจริง — ยืนยันจาก Pantip, ImproveMandarin, Hanbridge Mandarin, eChineseLearning และ LCC Chinese School",
    quotes: [
      { speaker: "คุณฟ้า", text: "พออ่านศัพท์ไปเยอะๆ จริงๆอ่ะ มันจะแบลงค์ (Blank) มันจะตื้อกัน ไม่รู้ว่าจะต้องทำยังไง... มันอ่านศัพท์ก็จริงอ่ะฉันอ่านหมดแล้ว... แต่ฉันจำได้ไม่หมด" },
      { speaker: "คุณบัว", text: "ไวยากรณ์จีนกับไทยอ่ะมันสลับกันหมดเลย เหมือนเราบอกว่าเราไปกินข้าวที่โรงอาหารใช่ไหม จีนมันจะพูดว่าเราไปโรงอาหารกินข้าว... เราจะแอบสับสนแบบเอาไวยากรณ์ไทยอ่ะไปใช้กับจีนแล้วมันผิด" },
      { speaker: "คุณเฟียต", text: "จำไวยากรณ์ไม่ค่อยได้" },
      { speaker: "พี่หงส์", text: "พาร์ทเขียนยากสุด จำตัวขีดโครงสร้างประโยคไม่ได้" },
      { speaker: "คุณเอ้", text: "ไวยากรณ์จีนชอบสลับตำแหน่ง" },
      { speaker: "คุณเบล", text: "พาร์ทเขียนยาก นึกคำศัพท์แต่งประโยคไม่ออก" },
      { speaker: "คุณไคซิง", text: "จำเส้นขีดตัวอักษรไม่ได้ เขียนไม่ออก" },
      { speaker: "คุณอาบี๋", text: "มีปัญหาเรื่องหลักไวยากรณ์จีน ไม่สอดคล้องกับโครงสร้างประโยคภาษาไทย" },
      { speaker: "Pantip (กระทู้ 40701813)", text: "ได้คะแนนน้อยที่สุดในส่วน 书写 (การเขียน) ไม่รู้จะทำยังไง เหลือไม่กี่คะแนนก็จะผ่านแล้ว น่าเสียดายมากเลย" },
      { speaker: "Pantip (กระทู้ 41519314)", text: "กลัวพาร์ทเขียนมาก เพราะชินกับการพิมพ์มากกว่าเขียน คนที่พูดจีนได้แต่ไม่เก่งการเขียนเจอปัญหานี้บ่อย" },
      { speaker: "ImproveMandarin", text: "The minute I pick up my pen, even the most common characters – their radicals, components, strokes, and everything often start blurring in my brain" },
      { speaker: "Hanbridge Mandarin", text: "When preparing for HSK, I believe all of you feel somewhat frustrated when you see the writing assignment. What and how should I write?" },
      { speaker: "eChineseLearning", text: "ผู้เรียนมักบังคับคำศัพท์ที่กำหนดให้เข้าไปในประโยคอย่างฝืนธรรมชาติ ยากที่จะทำให้ประโยคต่อเนื่องกันอย่างลื่นไหล มักออกมาเป็นประโยคสั้นๆ ขาดความซับซ้อน" },
      { speaker: "LCC Chinese School", text: "Word order errors are extremely common — Chinese syntax differs substantially from Thai, causing frequent structural mistakes that are hard to self-correct" }
    ]
  },
  {
    id: 2,
    title: "2. ท่องจำอย่างหนักและเน้นตะลุยโจทย์ (Rote Memorization & Mock Test Addicts)",
    shortTitle: "ท่องจำ & ตะลุยโจทย์",
    line1: "ท่องจำ &",
    line2: "เน้นตะลุยโจทย์",
    emoji: "🟠",
    size: "L",
    radius: 80,
    color: "#dd7a2b", // UK Expenditure Sand Orange
    indexStr: "2.1",
    countStr: "(8 คน + 3 งานวิจัย)",
    indexY: -26,
    titleY: -6,
    lineHeight: 16,
    countY: 32,
    titleSize: "14px",
    description: "พฤติกรรมหลักที่ทุกคนใช้คัดคำศัพท์ปริมาณมากเพื่อท่องจำเป็นทางลัดแทนการวางแผนอ่านระยะยาว — ยืนยันจาก Pantip, Springer Research และ ImproveMandarin",
    quotes: [
      { speaker: "คุณเฟียต", text: "หนูใช้เวลาคัดเยอะอยู่ แบบหนูเลิกเรียนรีบกินข้าวแล้วก็รีบมาคัด รีบจำถึงตี 3 อ่ะ เพราะว่าหนูกลัวไม่ผ่าน... แต่พอสอบเสร็จมารู้ผลมันเหมือนรู้เลยว่าตัวเองเครียดเกินไป" },
      { speaker: "คุณบัว", text: "ลิมิตแต่ละวันก็จะอยู่ประมาณ 30-40 คำ... เราจะมองคำศัพท์จาก iPad แล้วก็ เขียนวนๆ ไปจนกว่ามันจะจำได้อ่ะ" },
      { speaker: "คุณเพลง", text: "เอาข้อผิดอ่ะมาทำซ้ำๆ เรื่อยๆ ส่วนมากจะจำมากกว่า ผมเน้นจำแล้วก็เขียน จำแล้วก็เขียนอย่างเงี้ยครับ ไปเรื่อยๆ" },
      { speaker: "คุณวัน", text: "ถ้าสมมุติเราเอาแต่จำศัพท์อย่างเดียว... โดยที่เราไม่รู้ว่าข้อสอบมันเป็นแนวไหนอ่ะ รู้สึกว่าถ้าเราอ่านไปแบบเนี้ยมันไม่มีประโยชน์ เหมือนทริกของเราก็คือเราอ่ะจะไปดูในข้อสอบว่ามันออกแนวไหน" },
      { speaker: "คุณเกม", text: "เป็นวัยทำงานมีเวลาน้อยมาก จึงต้องทุ่มเทกับการทำข้อสอบเก่าเดาแนวทางข้อสอบ" },
      { speaker: "พี่เบล", text: "คัดคำศัพท์รวมถึง 2,500 คำ คัดคำละ 10-20 ครั้ง วนลูปไปเรื่อยๆ เพื่อความเคยชิน" },
      { speaker: "คุณไข่มุก", text: "คัดจำแบบดั้งเดิม ท่องอัดๆ ศัพท์ตัวจีนให้ได้มากที่สุดก่อนวันสอบ" },
      { speaker: "คุณไคซิง", text: "ใช้วิธีมองคำศัพท์แล้วคัดตัวขีดซ้ำๆ จนกว่าตาจะจำรูปตัวอักษรได้" },
      { speaker: "Pantip (กระทู้ 43116313)", text: "สับสนระหว่างระบบ HSK ใหม่ (3.0) กับระบบเก่า ไม่รู้ต้องใช้บัญชีศัพท์แบบไหน มีเวลาเตรียมแค่ 1 เดือน ไม่รู้จะจัดการยังไง" },
      { speaker: "Springer Research", text: "Thai undergraduates rely on outdated and incompatible study guides that don't match the new HSK syllabus — resource misalignment adversely impacts learning effectiveness" },
      { speaker: "ImproveMandarin", text: "Most of us learned to recognize, read and type characters, but few of us ever bothered to take the time to practice handwriting" },
      { speaker: "LCC Chinese School", text: "Students don't know which collocations are natural vs. unnatural — limited understanding of proper word combinations causes avoidable errors" }
    ]
  },
  {
    id: 3,
    title: "3. ขาดแคลนเครื่องมือให้ฟีดแบ็กและอธิบายจุดอ่อน (Lack of Detailed Feedback)",
    shortTitle: "ขาด Feedback & อธิบาย",
    line1: "ขาดเครื่องมือ",
    line2: "ฟีดแบ็ก & อธิบาย",
    emoji: "🔵",
    size: "M",
    radius: 68,
    color: "#2c6fb2", // UK Expenditure Steel Blue
    indexStr: "3.1",
    countStr: "(6 คน + 3 งานวิจัย)",
    indexY: -22,
    titleY: -4,
    lineHeight: 15,
    countY: 26,
    titleSize: "12px",
    description: "การตรวจข้อสอบแล้วไม่มีคำแปล/เฉลยอธิบาย และแต่งพาร์ทเขียนแล้วไม่มีคนช่วยตรวจชี้แนะข้อผิดพลาด — ยืนยันจาก Hanbridge Mandarin, eChineseLearning, LCC Chinese School และ ImproveMandarin",
    quotes: [
      { speaker: "คุณบัว", text: "เฉลยในอินเทอร์เน็ตส่วนใหญ่เขาจะบอกแค่ตัวเลือกช้อยส์เฉยๆ ว่าข้อนี้ตอบ A ตอบ B... ไม่บอกเหตุผลหรือคำแปลเลยว่าทำไมถึงต้องตอบข้อนี้" },
      { speaker: "คุณฟ้า", text: "เรามั่นใจว่าเราตอบข้อนี้มันถูก แต่กลายเป็นว่ามันไปตอบอีกข้อหนึ่ง เราก็อยากรู้ว่าทำไมมันตอบข้อนี้ (เฉลยแอปไม่ยอมบอกเหตุผล)" },
      { speaker: "คุณเอ้", text: "(ตอนฝึกเขียน) เราจะรู้ไหมหรอว่าเราแต่งประโยคนั้นถูกหรือผิด... ส่วนมากก็ทำไปก่อนแล้วเหมือนกับคำที่ไม่รู้ก็เว้นไว้" },
      { speaker: "พี่เฟยเฟย", text: "พาร์ทเขียนแต่งประโยคส่งตรวจยาก และเฉลยในเว็บประเมินรายละเอียดข้อผิดพลาดไม่ได้เลย" },
      { speaker: "คุณญดาพร", text: "ทำแบบทดสอบเสร็จก็อยากรู้ที่มาที่ไปเวลาเฉลยผิด แต่อธิบายมีน้อยมากและไม่บอกเหตุผลแวดล้อม" },
      { speaker: "พี่หงส์", text: "ไม่มีครูหรือเครื่องมือช่วยตรวจคำศัพท์หรือไวยากรณ์ในการแต่งประโยคเขียน" },
      { speaker: "Hanbridge Mandarin", text: "ไม่มีระบบที่ช่วยให้รู้ว่าประโยคที่แต่งถูกต้องตามบริบทจริงๆ หรือเปล่า ทำให้ไม่รู้ว่าตัวเองเข้าใจผิดหรือถูก" },
      { speaker: "eChineseLearning", text: "ปัญหาการวางตำแหน่งคำในประโยค (word positioning) เกิดขึ้นบ่อยและแก้ยากโดยไม่มีคนตรวจ" },
      { speaker: "LCC Chinese School", text: "Limited access to teacher evaluation and correction of recurring mistakes — error patterns are difficult to identify and address without feedback" },
      { speaker: "ImproveMandarin", text: "Amateurish, child-like handwriting reflects badly on your Chinese skills to examiners — but there's no system to give feedback on handwriting quality before the exam" }
    ]
  },
  {
    id: 4,
    title: "4. ข้อจำกัดด้านเวลาและสภาวะกดดัน (Time Constraints & Pressure)",
    shortTitle: "เวลา & ความกดดัน",
    line1: "ข้อจำกัดเวลา &",
    line2: "สภาวะกดดัน",
    emoji: "🟣",
    size: "M",
    radius: 68,
    color: "#7f5ca7", // UK Expenditure Violet Purple
    indexStr: "4.1",
    countStr: "(6 คน + 3 งานวิจัย)",
    indexY: -22,
    titleY: -4,
    lineHeight: 15,
    countY: 26,
    titleSize: "12px",
    description: "ข้อจำกัดด้านเวลาการเรียน/ทำงาน และความตึงเครียดต่อการเตรียมสอบที่กระชั้นชิดในเดือนสุดท้าย — ยืนยันจาก Global-Exam, be-chinese.com และข้อมูล Pantip",
    quotes: [
      { speaker: "คุณฟ้า", text: "แทบจะกระอักเลือดนิดนึง เพราะว่ามันมีเวลาเตรียมแค่เดือนเดียว แล้วก็ในเวลาเดือนนั้นอ่ะ รู้สึกกับกีฬาสีด้วย... แทบจะไม่มีเวลาว่างเลย" },
      { speaker: "คุณบัว", text: "ใช้เวลาแบบจริง ๆ จัง ๆ ก็คือ 1 เดือน เพราะว่าช่วงนั้นมันจำเป็นต้องสอบแล้ว และเราต้องเก็บเนื้อหาอีกครึ่งนึง... ให้หมด" },
      { speaker: "คุณวัน", text: "ด้วยความที่เราต้องทำงานไปด้วย... ตอนแรกตั้งเป้าไว้วันละ 4 ชั่วโมง แต่เอาเข้าจริงทำไม่ไหว เพราะเหนื่อยและเพลีย... เลยต้องลดระดับลงมาเหลือแค่อ่านให้ได้วันละ 1-2 ชั่วโมง" },
      { speaker: "คุณเกม", text: "ต้องเรียนรู้ไปด้วยและทำงานประจำไปด้วย มีข้อจำกัดด้านเวลาและพลังงานร่างกายที่ล้า" },
      { speaker: "คุณอาบี๋", text: "พาร์ทการอ่านและการจับคู่คำในข้อสอบจริงกดดันในเรื่องของเวลามากๆ" },
      { speaker: "คุณไคซิง", text: "ต้องอ่านหนังสือเตรียมตัวอัดๆ ภายใต้เวลาที่จำกัดเพื่อผลลัพธ์สอบผ่านให้เร็ว" },
      { speaker: "Global-Exam", text: "Time constraint: 40 นาที สำหรับ 10 ข้อในพาร์ทเขียน — ต้องเขียน paragraph 80 คำโดยไม่มีเวลาคิดนาน ทำให้เกิด pacing problem ที่แก้ยาก" },
      { speaker: "be-chinese.com", text: "Time management between reading and writing is critical — ต้อง paraphrase โดยไม่ copy ต้นฉบับที่ถูกเก็บไปก่อนแล้ว ยิ่งกดดันมากขึ้น" },
      { speaker: "Pantip / หลายคน", text: "เงินค่าสมัครสอบ HSK 5 เป็นพันกว่าบาท ถ้าสอบตกก็เสียเปล่า ยิ่งกดดันให้ต้องสอบผ่านในรอบนี้" },
      { speaker: "Interview (คุณเกม)", text: "ใบเซอร์หมดอายุ 2 ปี กดดันมากต้องสอบใหม่ตลอด ไม่มีทางหยุดพักจากความกดดันได้" }
    ]
  },
  {
    id: 5,
    title: "5. สอบผ่านคาบเส้นและรู้สึกสูญเปล่า (Borderline Pass)",
    shortTitle: "ผ่านคาบเส้น & สูญเปล่า",
    line1: "สอบผ่านคาบเส้น &",
    line2: "รู้สึกสูญเปล่า",
    emoji: "🟢",
    size: "S",
    radius: 54,
    color: "#419f59", // UK Expenditure Forest Green
    indexStr: "5.1",
    countStr: "(4 คน + 2 งานวิจัย)",
    indexY: -16,
    titleY: -1,
    lineHeight: 13,
    countY: 26,
    titleSize: "10.5px",
    description: "ผลลัพธ์ของการหักโหมเรียนรู้แบบผิดจุดที่ทำให้ผ่านแบบหวุดหวิด 180 คะแนนพอดี และไม่สามารถนำภาษาจีนไปใช้จริงได้ — ยืนยันจาก Pantip และ Springer Research",
    quotes: [
      { speaker: "คุณบัว", text: "สอบผ่านเกณฑ์มาแบบฉิวเฉียด ได้ 183 คะแนน (เกณฑ์ผ่าน 180) รู้สึกว่ารอดมาได้เพราะโชคช่วยมากกว่าความรู้จริง" },
      { speaker: "คุณเพลง", text: "ได้ 180 คะแนนพอดิบพอดี ผ่านเกณฑ์เส้นยาแดงผ่าแปด ลุ้นเหนื่อยมากๆ" },
      { speaker: "คุณเฟียต", text: "ผ่านแบบคาบเส้นตายแบบฉิวเฉียดสุดๆ รู้ตัวเลยว่าตัวเองเครียดและกดดันจนเกินไป" },
      { speaker: "คุณวัน", text: "ในชีวิตจริงเราเอาตัวรอดหรือสื่อสารได้บ้าง แต่พอเป็นการสอบหลักไวยากรณ์เขียนกลับเฉลยผิดหมดเพราะจำไปสอบอย่างเดียว" },
      { speaker: "Pantip (กระทู้ 40701813)", text: "เหลือไม่กี่คะแนนก็จะผ่านแล้ว น่าเสียดายมากเลย สอบศูนย์จะส่งใบผลสอบให้คนที่สอบไม่ผ่านไหม" },
      { speaker: "Pantip (กระทู้ 42789881)", text: "สติแตกไปเลยก่อนเริ่มพาร์ทฟัง เพราะมีปัญหากระดาษตอบแทรกซ้อน สุดท้ายสอบไม่ผ่าน" },
      { speaker: "Interview (คุณฟ้า)", text: "ตะลุยโจทย์เก่าแล้วแต่ไม่รู้ว่าตัวเองพัฒนาขึ้นมั้ย ทำซ้ำๆ ได้คะแนนเท่าเดิม ไม่รู้จะแก้ตรงไหน" },
      { speaker: "Springer Research", text: "Thai undergraduates encounter systemic, pedagogical, and motivational challenges in HSK 5 preparation — leading to a cycle of low performance and dropping motivation" }
    ]
  },
  {
    id: 6,
    title: "6. เครื่องมือและแหล่งเรียนรู้ไม่ตอบโจทย์ (Tool Inadequacy)",
    shortTitle: "เครื่องมือไม่ตอบโจทย์",
    line1: "เครื่องมือ",
    line2: "ไม่ตอบโจทย์",
    emoji: "🟡",
    size: "M",
    radius: 62,
    color: "#c8891e",
    indexStr: "6.1",
    countStr: "(6 คน + 3 งานวิจัย)",
    indexY: -20,
    titleY: -3,
    lineHeight: 15,
    countY: 24,
    titleSize: "11px",
    description: "เครื่องมือที่มีอยู่ทั้ง App, ChatGPT, ตำราเรียน ต่างไม่สามารถอธิบายเหตุผลหรือให้ feedback ที่มีประโยชน์ได้จริง — ยืนยันจาก Pantip, Springer Research และ be-chinese.com",
    quotes: [
      { speaker: "คุณบัว", text: "ChatGPT ตรวจให้ได้แต่อธิบายยาวมาก ไม่รู้จะเริ่มอ่านจากไหน ยาวไปจนขี้เกียจอ่านและไม่เข้าใจอยู่ดี" },
      { speaker: "คุณฟ้า / ไข่มุก", text: "SuperTest มันบอกแค่ว่าผิด แต่ไม่บอกว่าทำไมข้ออื่นถึงผิด ไม่มีประโยชน์เลยถ้าไม่รู้เหตุผล" },
      { speaker: "Pantip (กระทู้ 43116313)", text: "สับสนระหว่างระบบ HSK ใหม่ (3.0) กับระบบเก่า ไม่รู้ต้องใช้บัญชีศัพท์แบบไหน ตำราเรียนที่มีอยู่ไม่ตรงกับระบบใหม่" },
      { speaker: "Springer Research", text: "Learners rely on outdated and incompatible study guides that don't match the new HSK syllabus — resource misalignment adversely impacts learning effectiveness and motivation" },
      { speaker: "be-chinese.com", text: "Many people want to give up because they feel it is too hard — existing tools can't break down the complexity in a way that guides learners step by step" },
      { speaker: "LCC Chinese School", text: "Students don't know which collocations are natural vs. unnatural — no tool currently gives real-time, contextual feedback on sentence naturalness" }
    ]
  },
  {
    id: 7,
    title: "7. ฝึกเขียนด้วยมือไม่ได้ (Handwriting Barrier)",
    shortTitle: "Handwriting Barrier",
    line1: "Handwriting",
    line2: "Barrier",
    emoji: "🩵",
    size: "S",
    radius: 52,
    color: "#1e8fa5",
    indexStr: "7.1",
    countStr: "(4 คน + 3 งานวิจัย)",
    indexY: -17,
    titleY: -2,
    lineHeight: 13,
    countY: 22,
    titleSize: "10.5px",
    description: "ผู้เรียนยุคใหม่ชินกับการพิมพ์จนเขียนด้วยมือไม่ได้ — สร้างปัญหาโดยตรงในพาร์ทเขียนของการสอบ ยืนยันจาก ImproveMandarin, LCC Chinese School และ Pantip",
    quotes: [
      { speaker: "คุณไข่มุก", text: "เขียนด้วยมือไม่ค่อยเป็นแล้ว ชินกับการพิมพ์ ตอนสอบต้องเขียนจริงๆ ไม่รู้จะทำยังไง" },
      { speaker: "ImproveMandarin", text: "The minute I pick up my pen, even the most common characters – their radicals, components, strokes, and everything often start blurring in my brain" },
      { speaker: "ImproveMandarin", text: "When was the last time you wrote anything in Chinese on paper? For me, it was 2 months ago. Most of us learned to recognize, read and type — but never practiced handwriting." },
      { speaker: "ImproveMandarin", text: "When I have to write for more than 15 minutes, my hand starts to feel heavy and tired. Writing on paper under exam conditions is a completely different skill." },
      { speaker: "Pantip (กระทู้ 41519314)", text: "กลัวพาร์ทเขียนมาก เพราะชินกับการพิมพ์มากกว่าเขียน คนที่พูดจีนได้แต่ไม่เก่งการเขียนเจอปัญหานี้บ่อย" },
      { speaker: "LCC Chinese School", text: "Incorrect stroke order and improper character formation — even one wrong stroke can change the meaning entirely, leading to score deductions" }
    ]
  },
  {
    id: 8,
    title: "8. ศัพท์ HSK ห่างไกลชีวิตจริง (Context Gap)",
    shortTitle: "Context Gap",
    line1: "Context",
    line2: "Gap",
    emoji: "🟤",
    size: "XS",
    radius: 44,
    color: "#7a6320",
    indexStr: "8.1",
    countStr: "(2 คน + 2 งานวิจัย)",
    indexY: -14,
    titleY: -1,
    lineHeight: 12,
    countY: 20,
    titleSize: "10px",
    description: "ศัพท์และสถานการณ์ในตำรา HSK ไม่ตรงกับชีวิตจริง/งานของผู้เรียน ทำให้ขาด motivation และนำไปใช้ไม่ได้จริง — ยืนยันจาก Springer Research และ LCC Chinese School",
    quotes: [
      { speaker: "คุณเกม", text: "ศัพท์โรงงาน QC กับศัพท์ในตำรา HSK มันแทบจะเป็นคนละโลก ใช้กันคนละชุดเลย ทำให้ไม่รู้จะเรียนแบบไหน" },
      { speaker: "คุณอาบี๋", text: "ติด iPad แล้วแอบเปิดดิกทันทีเลย ไม่ลองคิดเอง เพราะไม่มั่นใจว่าศัพท์ที่รู้มันตรงกับที่ข้อสอบถามหรือเปล่า" },
      { speaker: "Pantip (กระทู้ 32588710)", text: "มุ่งสอบ HSK 4 เพราะ AirAsia แอร์โฮสเตสต้องใช้ใบเซอร์ HSK 4 — แต่ศัพท์ที่เรียนกับงานจริงมันไม่ตรงกัน" },
      { speaker: "Springer Research", text: "Misaligned institutional frameworks — HSK 5 preparation doesn't align well with general educational objectives, leaving learners unsure what to prioritize" },
      { speaker: "LCC Chinese School", text: "Selecting wrong words due to meaning confusion (e.g. 便宜 vs 方便) — misapplying words across different contexts that don't match real-world usage" }
    ]
  }
];

// Generate visual simulation dataset containing main categories + small ambient filler bubbles
const simulationData = [];

categories.forEach(cat => {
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
    quotes: cat.quotes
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
      color: cat.color
    });
  });
});

// App State
let activeNode = null;
let currentQuoteIndex = 0;
let simulation = null;

// DOM Selectors
const chartContainer = document.getElementById("bubble-chart-container");
const detailsCard = document.getElementById("details-card");
const cardPlaceholder = document.getElementById("card-placeholder");
const cardContent = document.getElementById("card-content");

// SVG Setup (Strictly locked 16:9 viewBox coordinates)
const baseWidth = 1000;
const baseHeight = 562.5;

const svg = d3.select("#bubble-chart-container")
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

  simulation = d3.forceSimulation(simulationData)
    .force("x", d3.forceX(centerX).strength(0.09))
    .force("y", d3.forceY(centerY).strength(0.09))
    // Tight collision packing for UK expenditure chart look
    .force("collide", d3.forceCollide(d => d.radius + 2).strength(0.96))
    .force("charge", d3.forceManyBody().strength(-12))
    .alphaDecay(0.02)
    .on("tick", ticked);
}

// Draw D3 elements group
const nodeGroup = svg.append("g").attr("class", "nodes");

let nodes = nodeGroup.selectAll(".bubble-node")
  .data(simulationData)
  .enter()
  .append("g")
  .attr("class", "bubble-node")
  .call(d3.drag()
    .on("start", dragstarted)
    .on("drag", dragged)
    .on("end", dragended))
  .on("click", (event, d) => {
    event.stopPropagation();
    // Clicking a filler bubble redirects selection to its parent main bubble
    const targetNode = d.isMain ? d : simulationData.find(n => n.isMain && n.id === d.parentId);
    if (targetNode) {
      selectNode(targetNode);
    }
  });

// 1. Draw SVG solid circles (White separator border)
const circles = nodes.append("circle")
  .attr("r", d => d.radius)
  .attr("fill", d => d.color)
  .attr("stroke", "#ffffff")
  .attr("stroke-width", "1.5px")
  .style("cursor", d => d.isMain ? "pointer" : "default")
  .style("transition", "stroke-width 0.2s ease, stroke 0.2s ease");

// Filter to only main nodes for text label overlays
const mainNodes = nodes.filter(d => d.isMain);

// 2. Render Category index numbers
mainNodes.append("text")
  .attr("text-anchor", "middle")
  .attr("y", d => d.indexY)
  .style("font-family", "var(--font-body)")
  .style("font-size", "11px")
  .style("font-weight", "500")
  .style("fill", "#ffffff")
  .style("opacity", "0.9")
  .text(d => d.indexStr);

// 3. Render bold condensed titles (Zero coordinate offsets during export)
const labels = mainNodes.append("text")
  .attr("text-anchor", "middle")
  .attr("y", d => d.titleY)
  .style("font-family", "var(--font-display)")
  .style("font-weight", "800")
  .style("font-size", d => d.titleSize)
  .style("fill", "#ffffff");

labels.append("tspan")
  .attr("x", 0)
  .attr("dy", "0")
  .text(d => d.line1);

labels.append("tspan")
  .attr("x", 0)
  .attr("dy", d => d.lineHeight)
  .text(d => d.line2);

// 4. Render Qualitative Metric labels (interviewee count)
mainNodes.append("text")
  .attr("text-anchor", "middle")
  .attr("y", d => d.countY)
  .style("font-family", "var(--font-body)")
  .style("font-size", "11px")
  .style("font-weight", "500")
  .style("fill", "#ffffff")
  .style("opacity", "0.85")
  .text(d => d.countStr);

// --- Draw SVG Legend (Right 30% of the SVG Viewport, mimicking the UK Gov Chart) ---
const legendX = 720;
const legendStartY = 135;
const legendSpacing = 52;

// Legend Title text
svg.append("text")
  .attr("x", legendX)
  .attr("y", legendStartY - 40)
  .style("font-family", "var(--font-display)")
  .style("font-weight", "800")
  .style("font-size", "16px")
  .style("fill", "#0f172a")
  .style("letter-spacing", "0.5px")
  .text("PAIN POINTS CLUSTERS");

const svgLegendGroup = svg.append("g").attr("class", "svg-legend");

const svgLegendItems = svgLegendGroup.selectAll(".svg-legend-item")
  .data(categories)
  .enter()
  .append("g")
  .attr("class", "svg-legend-item")
  .attr("data-id", d => d.id)
  .style("cursor", "pointer")
  .on("click", (event, d) => {
    event.stopPropagation();
    selectNode(d);
  });

// Square indicators
svgLegendItems.append("rect")
  .attr("x", legendX)
  .attr("y", (d, i) => legendStartY + i * legendSpacing - 12)
  .attr("width", 14)
  .attr("height", 14)
  .attr("rx", 4)
  .attr("fill", d => d.color)
  .attr("class", "svg-legend-rect")
  .style("transition", "stroke 0.2s ease, stroke-width 0.2s ease");

// Label texts next to squares
svgLegendItems.append("text")
  .attr("x", legendX + 24)
  .attr("y", (d, i) => legendStartY + i * legendSpacing)
  .style("font-family", "var(--font-display)")
  .style("font-weight", "800")
  .style("font-size", "13px")
  .style("fill", "#1e293b")
  .attr("class", "svg-legend-text")
  .text((d, i) => `${d.size} - ${d.shortTitle}`);

// Background click deselects active node
svg.on("click", (event) => {
  if (event.target.tagName === "svg") {
    deselectNode();
  }
});

// Physics updates
function ticked() {
  nodes.attr("transform", d => {
    // Restrict bubbles X strictly to the left 700px zone to avoid overlap with the legend
    d.x = Math.max(d.radius + 20, Math.min(700 - d.radius - 20, d.x));
    d.y = Math.max(d.radius + 20, Math.min(baseHeight - d.radius - 20, d.y));
    return `translate(${d.x}, ${d.y})`;
  });
}

// Drag actions
function dragstarted(event, d) {
  if (!event.active) simulation.alphaTarget(0.2).restart();
  d.fx = d.x;
  d.fy = d.y;
}

function dragged(event, d) {
  d.fx = event.x;
  d.fy = event.y;
}

function dragended(event, d) {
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

  // Highlight selection with stroke border (No tech glow)
  circles
    .attr("stroke", node => node.parentId === d.id ? "#0f172a" : "#ffffff")
    .attr("stroke-width", node => node.parentId === d.id ? "3.5px" : "1.5px");

  updateLegendHighlight(d.id);
  renderDetailsCard(d);
}

function deselectNode() {
  activeNode = null;
  
  circles
    .attr("stroke", "#ffffff")
    .attr("stroke-width", "1.5px");

  updateLegendHighlight(null);
  
  cardContent.classList.add("hidden");
  cardPlaceholder.classList.remove("hidden");
  detailsCard.className = "details-panel";
}

// Legend Highlight update
function updateLegendHighlight(selectedId) {
  svg.selectAll(".svg-legend-item").style("opacity", function() {
    const id = parseInt(d3.select(this).attr("data-id"));
    if (selectedId === null) {
      return 1.0;
    } else if (id === selectedId) {
      return 1.0;
    } else {
      return 0.45;
    }
  });

  svg.selectAll(".svg-legend-rect")
    .attr("stroke", function(d) {
      return d.id === selectedId ? "#0f172a" : "none";
    })
    .attr("stroke-width", function(d) {
      return d.id === selectedId ? 1.5 : 0;
    });
}

// Details Sidebar update
function renderDetailsCard(d) {
  cardPlaceholder.classList.add("hidden");
  cardContent.classList.remove("hidden");

  detailsCard.className = "details-panel active-card";
  detailsCard.style.setProperty("--accent-glow", d.color + "0d");
  detailsCard.style.setProperty("--accent-border", d.color);

  document.getElementById("card-emoji").textContent = d.emoji;
  document.getElementById("card-title").textContent = d.title;
  document.getElementById("card-description").textContent = d.description;

  renderQuotesCarousel();
}

function renderQuotesCarousel() {
  if (!activeNode) return;
  const quoteData = activeNode.quotes[currentQuoteIndex];
  
  const quoteText = document.getElementById("carousel-quote");
  const quoteSpeaker = document.getElementById("carousel-speaker");
  const quoteProgress = document.getElementById("carousel-progress");

  quoteText.style.opacity = 0;
  quoteSpeaker.style.opacity = 0;

  setTimeout(() => {
    quoteText.textContent = `“${quoteData.text}”`;
    quoteSpeaker.textContent = `— ${quoteData.speaker}`;
    quoteProgress.textContent = `${currentQuoteIndex + 1} / ${activeNode.quotes.length}`;
    
    document.getElementById("quote-body-wrapper").style.borderColor = activeNode.color;
    quoteSpeaker.style.color = activeNode.color;

    quoteText.style.opacity = 1;
    quoteSpeaker.style.opacity = 1;
  }, 150);
}

// Quotes Carousel controls
document.getElementById("prev-quote-btn").addEventListener("click", () => {
  if (!activeNode) return;
  currentQuoteIndex = (currentQuoteIndex - 1 + activeNode.quotes.length) % activeNode.quotes.length;
  renderQuotesCarousel();
});

document.getElementById("next-quote-btn").addEventListener("click", () => {
  if (!activeNode) return;
  currentQuoteIndex = (currentQuoteIndex + 1) % activeNode.quotes.length;
  renderQuotesCarousel();
});

// Simulation controls
document.getElementById("btn-jostle").addEventListener("click", () => {
  simulationData.forEach(d => {
    d.vx += (Math.random() - 0.5) * 15;
    d.vy += (Math.random() - 0.5) * 15;
  });
  simulation.alpha(0.5).restart();
});

document.getElementById("btn-reset-layout").addEventListener("click", () => {
  simulationData.forEach((d, i) => {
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
  const newWidth = chartContainer.clientWidth;
  const newHeight = chartContainer.clientHeight || 360;

  svg.attr("viewBox", `0 0 ${newWidth} ${newHeight}`);
  initSimulation();
  simulation.alpha(0.3).restart();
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
      text { font-family: 'Oswald', 'Sarabun', system-ui, -apple-system, sans-serif; font-weight: 800; }
      tspan { font-family: 'Oswald', 'Sarabun', system-ui, -apple-system, sans-serif; font-weight: 800; }
      .svg-legend-text { fill: #1e293b; font-weight: 800; }
    `;
    svgClone.insertBefore(styleElement, svgClone.firstChild);

    // Serialize cloned document to XML string representation
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgClone);
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });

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
      const activeTitle = activeNode ? activeNode.shortTitle.replace(/\s+/g, '-').replace('&', 'and') : 'All';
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

// Initialize simulation
initSimulation();

// Select Bubble 1 by default
setTimeout(() => {
  selectNode(categories[0]);
}, 400);
