/* =========================================================
   GCCCC · Data layer
   Non-technical editors: update the contents of this file to
   change the network nodes, services, steps and contact info.
   Positions on the map are derived automatically from lat/lng.
   ========================================================= */

/* ---- Global cooperation nodes (lat / lng -> map position) ---- */
window.GCCCC_NODES = [
  { zh: "中国",       en: "China",        lat: 35.0,  lng: 104.0, hub: true },
  { zh: "中国香港",   en: "Hong Kong",    lat: 22.3,  lng: 114.2, hub: true },
  { zh: "中国台湾",   en: "Taiwan",       lat: 23.7,  lng: 121.0 },
  { zh: "新加坡",     en: "Singapore",    lat: 1.35,  lng: 103.8 },
  { zh: "日本",       en: "Japan",        lat: 35.7,  lng: 139.7 },
  { zh: "越南",       en: "Vietnam",      lat: 16.0,  lng: 106.0 },
  { zh: "泰国",       en: "Thailand",     lat: 13.7,  lng: 100.5 },
  { zh: "马来西亚",   en: "Malaysia",     lat: 3.1,   lng: 101.7 },
  { zh: "伊朗",       en: "Iran",         lat: 32.4,  lng: 53.7 },
  { zh: "意大利",     en: "Italy",        lat: 42.5,  lng: 12.5 },
  { zh: "法国",       en: "France",       lat: 46.6,  lng: 2.3 },
  { zh: "德国",       en: "Germany",      lat: 51.1,  lng: 10.4 },
  { zh: "比利时",     en: "Belgium",      lat: 50.6,  lng: 4.5 },
  { zh: "荷兰",       en: "Netherlands",  lat: 52.2,  lng: 5.3 },
  { zh: "英国",       en: "United Kingdom", lat: 54.0, lng: -2.5 },
  { zh: "西班牙",     en: "Spain",        lat: 40.2,  lng: -3.7 },
  { zh: "葡萄牙",     en: "Portugal",     lat: 39.6,  lng: -8.0 },
  { zh: "美国",       en: "United States", lat: 39.0, lng: -95.0 }
];

/* ---- Regional groupings shown as cards ---- */
window.GCCCC_REGIONS = [
  {
    zh: "亚洲及中东", en: "Asia & Middle East",
    zhList: "中国 · 中国香港 · 中国台湾 · 新加坡 · 日本 · 越南 · 泰国 · 马来西亚 · 伊朗",
    enList: "China · Hong Kong · Taiwan · Singapore · Japan · Vietnam · Thailand · Malaysia · Iran"
  },
  {
    zh: "欧洲", en: "Europe",
    zhList: "意大利 · 法国 · 德国 · 比利时 · 荷兰 · 英国 · 西班牙 · 葡萄牙",
    enList: "Italy · France · Germany · Belgium · Netherlands · United Kingdom · Spain · Portugal"
  },
  {
    zh: "北美", en: "North America",
    zhList: "美国",
    enList: "United States"
  }
];

/* ---- Six services (icon keys map to inline SVGs in main.js) ---- */
window.GCCCC_SERVICES = [
  { icon: "recover",   zh: "跨境债务追偿",       en: "Cross-Border Debt Recovery",
    zhDesc: "协调多法域资源，推动境外应收债权的合法追偿。", enDesc: "Coordinating multi-jurisdiction resources to pursue lawful recovery of overseas claims." },
  { icon: "counsel",   zh: "境外律师匹配",       en: "Local Counsel Coordination",
    zhDesc: "为案件对接具备相应资格的属地律师与律所。", enDesc: "Matching each matter with qualified local counsel and firms in the relevant jurisdiction." },
  { icon: "search",    zh: "资产调查与线索核实", en: "Asset Tracing & Verification",
    zhDesc: "在当地法律允许范围内，由合资格专业人士开展。", enDesc: "Conducted by qualified professionals within the limits permitted by local law." },
  { icon: "gavel",     zh: "诉讼与仲裁协作",     en: "Litigation & Arbitration Support",
    zhDesc: "协助组织跨境诉讼与仲裁的属地协作与衔接。", enDesc: "Supporting the local coordination of cross-border litigation and arbitration." },
  { icon: "seal",      zh: "判决与裁决承认执行", en: "Recognition & Enforcement",
    zhDesc: "协调判决及仲裁裁决在相关法域的承认与执行。", enDesc: "Coordinating recognition and enforcement of judgments and awards across jurisdictions." },
  { icon: "briefcase", zh: "跨境法律服务采购",   en: "Legal Service Procurement",
    zhDesc: "为跨境需求匹配可靠的属地法律与专业服务。", enDesc: "Sourcing reliable local legal and professional services for cross-border needs." }
];

/* ---- Five-step cooperation flow ---- */
window.GCCCC_STEPS = [
  { zh: "提交基本信息", en: "Submit information", zhDesc: "提供案件背景与协作需求。", enDesc: "Share the case background and needs." },
  { zh: "初步筛选评估", en: "Initial review",    zhDesc: "评估可行性与协作方向。", enDesc: "Assess feasibility and direction." },
  { zh: "匹配属地合作方", en: "Match partners",   zhDesc: "对接相关法域的专业人士。", enDesc: "Connect qualified local professionals." },
  { zh: "确定服务方案", en: "Confirm the plan",  zhDesc: "明确范围、方式与安排。", enDesc: "Define scope, approach and terms." },
  { zh: "开展属地协作", en: "Local cooperation", zhDesc: "由属地专业人士推进执行。", enDesc: "Executed by local professionals." }
];
