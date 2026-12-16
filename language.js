// Keep the original Thai text nodes so changing languages preserves links,
// project filters, expanded details, and keyboard focus.
const englishText = {
  'ข้ามไปเนื้อหา': 'Skip to content', 'เกี่ยวกับ': 'About', 'ผลงาน': 'Projects', 'ประสบการณ์': 'Experience',
  'คุยกันครับ': "Let’s talk", 'สำรวจผลงาน': 'Explore projects', 'ทั้งหมด': 'All',
  'รายละเอียดโครงการ': 'Project details', 'เข้าใจข้อมูล': 'Understanding data.',
  'สร้างสิ่งที่มีความหมาย': 'Building with purpose', 'จากแนวคิด สู่การลงมือทำ': 'From ideas to implementation',
  'เส้นทางการทำงาน': 'My experience', 'เครื่องมือที่ใช้สร้างงาน': 'My toolkit',
  'มีไอเดียดี ๆ': 'Have an idea?', 'มาคุยกันครับ': 'Let’s talk', 'กลับด้านบน ↑': 'Back to top ↑',
  'เปลี่ยนข้อมูลและไอเดีย ให้เป็นระบบ AI ที่ใช้งานได้จริง': 'Turning data and ideas into practical AI systems.',
  'เชื่อมโลกของ LLMs, RAG และ Health Data Science': 'Connecting LLMs, RAG, and Health Data Science.',
  'ตั้งแต่งานวิจัย ไปจนถึงแอปพลิเคชันครบวงจร': 'From research to full-stack applications.',
  'ผมเป็น AI Engineer ที่สนใจการนำ AI มาแก้ปัญหาจริง โดยมีพื้นฐานด้าน Health Data Science และประสบการณ์พัฒนาระบบตั้งแต่โมเดลจนถึงหน้าเว็บ': 'I am an AI Engineer focused on solving real-world problems, with a background in Health Data Science and experience building systems from models to web interfaces.',
  'งานของผมครอบคลุมระบบค้นคืนความรู้ด้วย RAG, AI Agents, การประมวลผลภาษาไทย และ Computer Vision ทางการแพทย์ พร้อมพัฒนา backend ด้วย Python และ FastAPI และ frontend ด้วย React': 'My work spans RAG knowledge systems, AI agents, Thai NLP, and medical computer vision, with Python and FastAPI backends and React frontends.',
  'ระบบค้นความรู้จากข้อความ ภาพ และวิดีโอ พร้อม NL-to-SQL Agent สำหรับข้อมูล HR/KPI โดยมี SQL validation, PII masking และ audit logging': 'A knowledge system for text, images, and video, with an NL-to-SQL agent for HR/KPI data, SQL validation, PII masking, and audit logging.',
  'พัฒนาที่ Going Jesse ใช้ Dense + BM25 retrieval, cross-encoder reranking และ ChromaDB พร้อม React, Vite และ TypeScript เชื่อมระบบด้วย Docker Compose และ Nginx': 'Built at Going Jesse using dense + BM25 retrieval, cross-encoder reranking, and ChromaDB, with React, Vite, and TypeScript. Deployed with Docker Compose and Nginx.',
  'ระบบถาม–ตอบความรู้ทางการแพทย์ไทย–อังกฤษ ผสาน RAG กับการ fine-tune เพื่อเพิ่มความสามารถในการตอบคำถามเฉพาะด้านกายวิภาคศาสตร์': 'A Thai–English medical question-answering system combining RAG and fine-tuning to improve domain-specific answers about anatomy.',
  'ศึกษาแนวทาง CRAFT เปรียบเทียบกับ RAG และ SFT พร้อมพัฒนาเว็บแอปที่ใช้งานแบบออฟไลน์ได้ และใช้ multilingual embeddings สำหรับข้อมูลสองภาษา': 'Studied CRAFT against RAG and SFT, and developed an offline-capable web application with multilingual embeddings for bilingual content.',
  'ระบบถาม–ตอบจากเอกสาร PDF ของสำนักงานเลขาธิการสภาการศึกษา พร้อมอ้างอิงระดับหน้าและการค้นคืนแบบ hybrid เพื่อรองรับข้อมูลภาษาไทย': 'A question-answering system over Office of the Education Council PDFs, with page-level citations and hybrid retrieval for Thai documents.',
  'ใช้ BAAI/bge-m3 ร่วมกับ BM25 และ cross-encoder reranking โดยกำหนดให้คำตอบอิงบริบทเอกสารและตอบเป็นภาษาไทย': 'Combines BAAI/bge-m3, BM25, and cross-encoder reranking, with answers grounded in document context and generated in Thai.',
  'พัฒนาโมเดลพยากรณ์ความต้องการสินค้าสดจากข้อมูลธุรกรรม ราคา และปฏิทิน พร้อม data pipeline ด้วย Polars ทีมได้รับรางวัลอันดับ 2 ในการแข่งขัน': 'Developed fresh-product demand forecasting models using transactions, prices, and calendar data, with Polars pipelines. The team placed second overall.',
  'จัดการ dynamic keys ลูกค้าใหม่และลูกค้าที่หายไป รวมถึงข้อมูลราคาที่ไม่ครบ เพื่อเตรียมข้อมูลสำหรับโมเดลพยากรณ์สินค้าหลายประเภท': 'Handled dynamic keys, new and lost customers, and missing prices to prepare data for forecasting across product categories.',
  'Fine-tune BLIP-2 บน Thai-COCO เพื่อสร้างคำบรรยายภาพภาษาไทยที่สอดคล้องกับบริบท': 'Fine-tuned BLIP-2 on Thai-COCO to generate contextually relevant Thai image captions.',
  'เพิ่มข้อมูลฝึก LLM สำหรับถาม–ตอบด้านการเงินภาษาไทย ใน SCBX x Super AI SS5 – SCB Wealth Hackathon ได้อันดับ 1 บน official Kaggle leaderboard': 'Augmented LLM training data for Thai financial Q&A in the SCBX x Super AI SS5 – SCB Wealth Hackathon. Ranked first on the official Kaggle leaderboard.',
  'พัฒนาโมเดล Qwen-2.5 สำหรับจำแนกเรื่องเล่าคดีภาษาไทย สกัดชื่อบุคคล และคาดการณ์ข้อหา 7 กลุ่ม พร้อม JSON schema และกฎตรวจสอบผลลัพธ์': 'Developed Qwen-2.5 models to classify Thai crime narratives, extract person names, and predict seven charge classes, with JSON schemas and rule-based validation.',
  'พยากรณ์ยอดขายรายวันระดับสาขา–สินค้า และจำแนกสินค้าที่ควรเพิ่ม ลด หรือคงไว้ สำหรับ Sales Forecasting Hackathon ของ CP Axtra AI Team': 'Forecast daily store-item sales and classify products to add, remove, or retain for the CP Axtra AI Team Sales Forecasting Hackathon.',
  'พัฒนา deep learning เพื่อทำนายค่าความแข็งของตับจากภาพ ultrasound 2,219 ภาพ ใน AIAT Super AI Engineer Hackathon ประเมินด้วย Normalized WMAE': 'Developed deep learning models to predict liver stiffness from 2,219 ultrasound images in the AIAT Super AI Engineer Hackathon, evaluated using normalized WMAE.',
  'ทำ EDA และพัฒนาโมเดล spatiotemporal สำหรับจำแนกการกระทำหลายป้ายกำกับจากวิดีโอ ได้อันดับ 1 บน Kaggle leaderboard': 'Led EDA and spatiotemporal modeling for multi-label action classification from video. Ranked first on the Kaggle leaderboard.',
  'พัฒนาโมเดลแก้ bias ของข้อมูลฝนจากดาวเทียม GSMaP โดยใช้ข้อมูลสถานีภาคพื้นดิน 495 แห่ง และแผนที่ภูมิประเทศ DEM ประเมินด้วย PBIAS': 'Built bias-correction models for GSMaP satellite rainfall using 495 ground stations and DEM terrain data, evaluated with PBIAS.',
  'ตรวจหาข้อความที่ซ่อนในภาพดิจิทัลด้วย CNN และ Vision Transformer ฝึกบนข้อมูล ALASKA#2 เพื่อรองรับแหล่งภาพและกระบวนการปรับแต่งที่หลากหลาย': 'Detected hidden messages in digital images using CNNs and Vision Transformers trained on ALASKA#2, targeting robustness across image sources and processing variations.',
  'รวบรวมรายงานฤดูกาลไข้หวัดใหญ่จาก CDC และสร้างบทสรุปด้วย LexRank, TextRank, BART และ PEGASUS ประเมินด้วย ROUGE และการจัดอันดับโดยผู้เชี่ยวชาญ': 'Collected CDC flu-season reports and summarized them with LexRank, TextRank, BART, and PEGASUS, evaluated using ROUGE and expert rankings.',
  'สร้าง Power BI dashboard สำหรับวิเคราะห์ยอดขายค้าปลีกหลายสาขา พร้อม regression เพื่อพยากรณ์แนวโน้ม และเชื่อมข้อมูล ERP เพื่อสนับสนุนการวางแผนสินค้าและโปรโมชั่น': 'Built a Power BI dashboard for multi-branch retail sales, with regression forecasting and ERP integration to support inventory and promotional planning.',
  'ศึกษาความสัมพันธ์ระหว่าง ASMR กับคุณภาพการนอน ด้วยการศึกษาแบบ cross-sectional และ regression เพื่อวิเคราะห์ความสัมพันธ์ของอายุกับการนอน': 'Investigated ASMR and sleep quality through a cross-sectional study and regression analysis of age-related sleep patterns.',
  'พัฒนา NER บนชุดข้อมูล LST20 ที่ปรับปรุงแล้ว เพื่อจำแนก entity ภาษาไทย 32 กลุ่ม พร้อมปรับนิยามและโครงสร้างข้อมูลให้เหมาะกับบริบท': 'Developed NER on a modified LST20 dataset to classify Thai entities into 32 classes, refining entity definitions and dataset structure for context.',
  'วิจัยการวินิจฉัยมะเร็งเม็ดเลือดขาวเฉียบพลันจากภาพจอประสาทตา ด้วย GANs ร่วมกับ EfficientNet, MaxViT และ ViT ได้รับเหรียญทองและถ้วยพระราชทาน UAMC 2024': 'Researched acute leukemia diagnosis from fundus images using GANs with EfficientNet, MaxViT, and ViT. Awarded a Gold Medal and Royal Trophy at UAMC 2024.',
  'งานวิจัยแบบจำลองวินิจฉัยมะเร็งเม็ดเลือดขาวเฉียบพลันจากภาพจอประสาทตา': 'Research on acute leukemia diagnosis from fundus images',
  'ด้วย GANs ร่วมกับ EfficientNet, MaxViT และ ViT': 'using GANs with EfficientNet, MaxViT, and ViT.',
  'นำความรู้ด้าน AI และข้อมูล': 'Applying AI and data expertise', 'มาสร้างระบบในบริบทที่หลากหลาย': 'across diverse real-world contexts.',
  'พัฒนา Multimodal RAG chatbot ครบวงจร (FastAPI + ChromaDB + Gemini) ด้วย hybrid retrieval (dense + BM25 ผ่าน RRF), cross-encoder reranking, Graph-RAG และรองรับรูปภาพกับวิดีโอ พร้อม incremental sync ที่ re-embed เฉพาะเนื้อหาที่เปลี่ยน': 'Built an end-to-end multimodal RAG chatbot (FastAPI + ChromaDB + Gemini) with hybrid retrieval (dense + BM25 via RRF), cross-encoder reranking, Graph-RAG, and image and video ingestion, with incremental sync that re-embeds only changed content.',
  'ออกแบบสถาปัตยกรรมและนำเสนองานประมูล Enterprise LLM Portal ของ สวทช. (NSTDA): AI Portal แบบ multi-tenant ที่สอดคล้อง PDPA (RBAC, document-level security, hybrid LLM pipeline) ตาม TOR ภาครัฐ โดยเป็นผู้นำเสนอหลักของบริษัท และได้คะแนนประเมินทางเทคนิคเหนือผู้เสนอรายอื่น': 'Technical architecture and bidding pitch for the NSTDA Enterprise LLM Portal: a secure, PDPA-compliant multi-tenant AI Portal (RBAC, document-level security, hybrid LLM pipeline) aligned with government TOR specs, as the company lead presenter, outperforming competing vendors on technical evaluation.',
  'พัฒนา NL-to-SQL agent บนฐานข้อมูล HR/KPI ที่ใช้งานจริง พร้อมชั้น AI guardrail: SQLGlot AST validation, table allowlists, PII masking, read-only enforcement และ audit logging รวมถึง threat model สำหรับ prompt injection และ aggregate-inference attacks': 'Engineered a production-safe NL-to-SQL agent over live HR/KPI databases, hardened with an AI guardrail layer: SQLGlot AST validation, table allowlists, PII masking, read-only enforcement, and audit logging, threat-modeled against prompt injection and aggregate-inference attacks.',
  'สร้าง evaluation harness สำหรับ text-to-SQL (ชุด ground truth + deterministic scorer) และเพิ่มความแม่นยำ +33pp (67% เป็น 100% บน benchmark) ด้วย semantic knowledge layer (few-shot SQL, synonyms, schema caveats)': 'Built a text-to-SQL evaluation harness (ground-truth set + deterministic scorer) and raised answer accuracy +33pp (67% to 100% on the benchmark) with a curated semantic knowledge layer (few-shot SQL, synonyms, schema caveats).',
  'ปรับปรุงประสบการณ์สนทนาด้วย SSE token streaming และ multi-turn query rewriting ให้คำถามต่อเนื่องถูกแปลงเป็นคำถามสมบูรณ์ก่อน retrieval': 'Improved conversational UX with SSE token streaming and multi-turn query rewriting, so follow-up questions resolve to standalone queries before retrieval.',
  'พัฒนา admin/observability console สำหรับ SQL agent: ตั้งค่าการเชื่อมต่อฐานข้อมูล, แจ้งเตือน schema drift, audit trail รายเซสชัน และ dashboard ค่าใช้จ่าย token/USD': 'Shipped an admin/observability console for the SQL agent: live DB connection config, schema-drift alerting, per-session audit trail, and a token/USD cost dashboard.',
  'ส่งมอบระบบครบทั้ง stack: React + Vite + TypeScript UI และ deployment ด้วย Docker Compose + Nginx ภายใต้ test-first workflow (285 tests, multi-agent QA audit)': 'Delivered the full stack: React + Vite + TypeScript UI and Docker Compose + Nginx deployment, under a test-first workflow (285 tests, multi-agent QA audit).',
  'พัฒนาต้นแบบ AI assistant ที่ทำงานออฟไลน์ทั้งระบบ สำหรับงานเสนอโครงการของกรมควบคุมโรค (DDC): Ollama + Typhoon 2.5 4B + bge-m3 บนโน้ตบุ๊ก VRAM 6 GB แยกเส้นทางคำถามด้วยกฎระหว่าง Text-to-SQL แบบอ่านอย่างเดียวกับ hybrid RAG (vector + FTS5) บน SQLite พร้อม guardrail ตาม PDPA ผ่าน 47/50 ในการวัดรอบแรก และ 35/40 กับชุดคำถามที่ระบบไม่เคยเห็น เฉลี่ยไม่ถึง 1 วินาทีต่อคำตอบ ไม่มีข้อมูลส่วนบุคคลรั่ว': 'Built a fully offline AI assistant PoC for a Department of Disease Control (DDC) bid: Ollama + Typhoon 2.5 4B + bge-m3 on a 6 GB-VRAM laptop, with rule-based routing between read-only Text-to-SQL and hybrid RAG (vector + FTS5) over SQLite, and PDPA guardrails. Passed 47/50 on the first evaluation run and 35/40 on a blind question set, averaging under 1 s per answer with zero PII leaks.',
  'ที่ปรึกษาด้าน AI ให้สำนักงานเศรษฐกิจการคลัง (สศค.) และงานเสนอ AI Portal ของ กสทช. (NBTC)': 'AI consultant for the Fiscal Policy Office (FPO) and the NBTC AI Portal bid.',
  'พัฒนาเครื่องมือ knowledge base และแบบทดสอบจากเอกสารของธนาคารแห่งประเทศไทย': 'Built a knowledge base and quiz tool over Bank of Thailand documents.',
  'จัดทำคู่มือและสไลด์อบรมจากซอร์สโค้ด': 'Produced manuals and training decks from code.',
  'ระบบถอดเสียงและสรุปการประชุม OCR และ AI automation รวมถึง backend, React frontend และฐานข้อมูล SQL': 'Meeting transcription and summarization, OCR, AI automation, backends, React frontends, and SQL databases.',
  'ระบบ RAG สำหรับเอกสารภาษาไทย ภายใต้โครงการของสำนักงานเลขาธิการสภาการศึกษา': 'RAG systems for Thai documents under an Office of the Education Council project.',
  'พัฒนาระบบสร้าง FAQ ด้วย RAG และระบบค้นหาจาก Knowledge Base สำหรับเจ้าหน้าที่ Call Center': 'Developed RAG-based FAQ generation and knowledge-base search for call center staff.',
};
const translatedNodes = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  if (node.parentElement.closest('script, style')) continue;
  const key = node.textContent.trim();
  if (Object.hasOwn(englishText, key)) {
    translatedNodes.push({node, th: node.textContent, en: node.textContent.replace(key, englishText[key])});
  }
}
const labels = [
  ['.brand','Papinwit หน้าแรก','Papinwit home'],
  ['.nav nav','เมนูหลัก','Main navigation'],
  ['.hero-art','ภาพแนวคิดการเชื่อมข้อมูล โมเดล และแอปพลิเคชัน AI','Concept illustration connecting data, models, and AI applications'],
  ['.filters','กรองผลงาน','Filter projects'],
  ['.language-switch','เลือกภาษา','Choose language'],
];
function updateProjectStatus() {
  const count = document.querySelectorAll('.project:not([hidden])').length;
  document.querySelector('#filter-status').textContent = document.documentElement.lang === 'en'
    ? `Showing ${count} projects` : `แสดง ${count} ผลงาน`;
}
function setLanguage(language) {
  const lang = language === 'en' ? 'en' : 'th';
  document.documentElement.lang = lang;
  translatedNodes.forEach(item => { item.node.textContent = item[lang]; });
  labels.forEach(([selector, th, en]) => document.querySelector(selector).setAttribute('aria-label', lang === 'en' ? en : th));
  document.querySelectorAll('[data-language]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.language === lang));
  });
  updateProjectStatus();
  try { localStorage.setItem('portfolio-language', lang); } catch { /* Storage may be disabled. */ }
}
document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
let initialLanguage = 'th';
try { initialLanguage = localStorage.getItem('portfolio-language') || 'th'; } catch { /* Use Thai by default. */ }
setLanguage(initialLanguage);
