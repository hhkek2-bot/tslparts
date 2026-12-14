import { siteConfig } from "./site";

export type SupportedLocale = "ms" | "zh";

export interface LocalizedContent {
  code: SupportedLocale;
  htmlLang: string;
  ogLocale: "ms_MY" | "zh_MY";
  label: string;
  homePath: string;
  partsPath: string;
  machinesPath: string;
  whatsappPartsUrl: string;
  whatsappMachinesUrl: string;
  nav: Array<{ label: string; href: string }>;
  homeMeta: { title: string; description: string };
  partsMeta: { title: string; description: string };
  machinesMeta: { title: string; description: string };
  hero: {
    eyebrow: string;
    h1: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  partsSection: {
    heading: string;
    intro: string;
    viewAll: string;
  };
  featuredPartsHeading: string;
  machinesSection: {
    heading: string;
    viewAll: string;
  };
  workshopSection: {
    heading: string;
    body: string;
    repairLink: string;
    rentalLink: string;
  };
  guidesSection: {
    heading: string;
    viewAll: string;
  };
  faqHeading: string;
  faqs: Array<{ question: string; answer: string }>;
  categories: Record<string, { shortName: string; sampleComponent: string }>;
  partsPage: {
    eyebrow: string;
    h1: string;
    intro: string;
    yardBannerEyebrow: string;
    yardBannerTitle: string;
    yardBannerBody: string;
    listedHeading: string;
    categoriesHeading: string;
    viewEnglishLink: string;
    askCta: string;
  };
  machinesPage: {
    eyebrow: string;
    h1: string;
    intro: string;
    primaryCta: string;
    inspectCta: string;
    availableHeading: string;
    checklistHeading: string;
    checklistItems: string[];
    viewEnglishDetails: string;
  };
}

const partsPrefillMs = `${siteConfig.contacts.parts.whatsappBaseUrl}?text=${encodeURIComponent(
  "Salam Ah Ming (TSL Parts & Machinery), saya ingin bertanya mengenai alat ganti mini excavator."
)}`;
const machinesPrefillMs = `${siteConfig.contacts.machines.whatsappBaseUrl}?text=${encodeURIComponent(
  "Salam Miss Tan (TSL Parts & Machinery), saya ingin bertanya mengenai mini excavator untuk dijual."
)}`;

const partsPrefillZh = `${siteConfig.contacts.parts.whatsappBaseUrl}?text=${encodeURIComponent(
  "你好 Ah Ming（TSL Parts & Machinery），我想询问小型挖土机（神手）零件现货。"
)}`;
const machinesPrefillZh = `${siteConfig.contacts.machines.whatsappBaseUrl}?text=${encodeURIComponent(
  "你好 Miss Tan（TSL Parts & Machinery），我想询问二手/翻新小型挖土机现货与看车安排。"
)}`;

export const localizedContent: Record<SupportedLocale, LocalizedContent> = {
  ms: {
    code: "ms",
    htmlLang: "ms-MY",
    ogLocale: "ms_MY",
    label: "Bahasa Malaysia",
    homePath: "/ms/",
    partsPath: "/ms/spare-parts/",
    machinesPath: "/ms/used-mini-excavators/",
    whatsappPartsUrl: partsPrefillMs,
    whatsappMachinesUrl: machinesPrefillMs,
    nav: [
      { label: "Alat Ganti", href: "/ms/spare-parts/" },
      { label: "Mini Excavator", href: "/ms/used-mini-excavators/" },
      { label: "Servis & Baiki", href: "/mini-excavator-repair/" },
      { label: "Sewa", href: "/mini-excavator-rental/" },
      { label: "Panduan", href: "/blog/" },
    ],
    homeMeta: {
      title: "Alat Ganti Mini Excavator Terpakai Malaysia | TSL Batu Caves",
      description:
        "Pakar alat ganti mini excavator terpakai & baharu di Batu Caves, Selangor. Komatsu, Kubota, Yanmar, Hitachi. WhatsApp Ah Ming (+60 16-337 1616).",
    },
    partsMeta: {
      title: "Alat Ganti Mini Excavator Terpakai & Baharu Malaysia",
      description:
        "Pam hidraulik, final drive, enjin diesel & trek getah terpakai di Batu Caves. Pertanyaan diterima seluruh Malaysia termasuk Sabah & Sarawak.",
    },
    machinesMeta: {
      title: "Mini Excavator Terpakai & Recond Untuk Dijual | Batu Caves",
      description:
        "Jualan mini excavator terpakai dan recond di Batu Caves, Selangor. WhatsApp Miss Tan (+60 16-216 1988) untuk semak unit semasa dan lawatan yard.",
    },
    hero: {
      eyebrow: "Batu Caves, Selangor · TSL Parts & Machinery",
      h1: "Pakar Mini Excavator & Alat Ganti Terpakai Malaysia",
      subtitle:
        "Alat ganti asal terpakai, alat ganti gantian, jualan mini excavator, servis baiki & sewaan.",
      primaryCta: "WhatsApp Ah Ming (Alat Ganti)",
      secondaryCta: "Lihat Mini Excavator",
    },
    partsSection: {
      heading: "Alat Ganti Mini Excavator Di Yard Kami",
      intro:
        "Menyediakan alat ganti asal terpakai yang lebih jimat serta alat ganti baharu untuk Komatsu, Kubota, Yanmar, Hitachi dan IHI di Batu Caves. Datang bawa contoh alat ganti atau WhatsApp Ah Ming.",
      viewAll: "Semua Alat Ganti →",
    },
    featuredPartsHeading: "Alat Ganti Terkini",
    machinesSection: {
      heading: "Mini Excavator Terpakai & Recond",
      viewAll: "Lihat Semua →",
    },
    workshopSection: {
      heading: "Servis, Pembaikan & Sewaan",
      body: "Pembaikan pam hidraulik, final drive, silinder dan undercarriage serta sewaan mini excavator dari bengkel Batu Caves kami.",
      repairLink: "Servis & Baiki →",
      rentalLink: "Sewa Mini Excavator →",
    },
    guidesSection: {
      heading: "Panduan Praktikal Kontraktor & Bengkel",
      viewAll: "Semua Panduan →",
    },
    faqHeading: "Soalan Lazim",
    faqs: [
      {
        question: "Macam mana nak semak alat ganti jika tidak tahu nombor part?",
        answer:
          "WhatsApp Ah Ming (+60 16-337 1616) gambar plat model jentera dan gambar alat ganti lama bersama pita ukur, atau bawa contoh terus ke yard Batu Caves kami.",
      },
      {
        question: "Adakah TSL menghantar alat ganti ke Sabah, Sarawak dan luar Selangor?",
        answer:
          "Ya. Pertanyaan alat ganti dialu-alukan dari seluruh Malaysia termasuk Sabah dan Sarawak. Kos pos atau penghantaran akan dimaklumkan dalam sebut harga sebelum penghantaran.",
      },
      {
        question: "Apakah perbezaan alat ganti terpakai, recond dan baharu di TSL?",
        answer:
          "Alat ganti terpakai adalah komponen asal daripada jentera yang dileraikan, barangan recond telah melalui pembaikan khusus, manakala alat ganti baharu adalah gantian belum digunakan.",
      },
      {
        question: "Bolehkah saya datang tengok dan uji mini excavator sebelum membeli?",
        answer:
          "Boleh. Hubungi Miss Tan (+60 16-216 1988) di WhatsApp atau telefon untuk sahkan unit sedia ada dan temujanji lawatan di Batu Caves.",
      },
    ],
    categories: {
      "hydraulic-pumps": {
        shortName: "Pam Hidraulik",
        sampleComponent: "Pam utama, gear pump & injap kawalan",
      },
      "final-drives-travel-motors": {
        shortName: "Final Drive & Motor Jalan",
        sampleComponent: "Final drive lengkap, sprocket & gearbox",
      },
      "engines-engine-parts": {
        shortName: "Enjin & Komponen Enjin",
        sampleComponent: "Enjin diesel lengkap, head & radiator",
      },
      "undercarriage-tracks": {
        shortName: "Undercarriage & Trek Getah",
        sampleComponent: "Trek getah, roller bawah & rantai besi",
      },
      "cylinders-seal-kits": {
        shortName: "Silinder & Seal Kit",
        sampleComponent: "Silinder boom, arm, bucket & rod",
      },
      "buckets-pins-attachments": {
        shortName: "Bucket, Pin & Coupler",
        sampleComponent: "Bucket gali, quick hitch & pin keras",
      },
      "booms-arms-structural": {
        shortName: "Boom, Arm & Kabin",
        sampleComponent: "Boom utama, dipper arm & rangka kabin",
      },
      "electrical-cooling-controls": {
        shortName: "Elektrik & Kawalan",
        sampleComponent: "Starter, alternator, joystick & kipas",
      },
    },
    partsPage: {
      eyebrow: `Alat Ganti · ${siteConfig.contacts.parts.contactName} (${siteConfig.contacts.parts.phoneDisplay})`,
      h1: "Alat Ganti Mini Excavator Terpakai & Gantian",
      intro:
        "TSL membekalkan alat ganti asal terpakai yang lebih ekonomi serta alat ganti baharu untuk mini excavator dari yard Batu Caves. Pertanyaan dialu-alukan dari seluruh Semenanjung, Sabah dan Sarawak.",
      yardBannerEyebrow: "Yard Alat Ganti Terpakai Batu Caves",
      yardBannerTitle: "Kebanyakan Alat Ganti Terpakai Disemak Terus Di Rak Yard Kami",
      yardBannerBody:
        "Disebabkan alat ganti terpakai datang daripada pelbagai model dan tahun jentera, sebahagian kecil sahaja dipaparkan online. Datang ke Batu Caves untuk padankan sampel anda atau WhatsApp Ah Ming untuk semakan stok.",
      listedHeading: "Senarai Alat Ganti Pilihan",
      categoriesHeading: "Kategori Alat Ganti Mengikut Sistem (8 Sistem)",
      viewEnglishLink: "Lihat Butiran →",
      askCta: "WhatsApp Ah Ming",
    },
    machinesPage: {
      eyebrow: `Jualan Jentera · ${siteConfig.contacts.machines.contactName} (${siteConfig.contacts.machines.phoneDisplay})`,
      h1: "Mini Excavator Terpakai & Recond Untuk Dijual",
      intro:
        "Semak unit mini excavator terpakai dan recond di yard Batu Caves kami. Hubungi Miss Tan di WhatsApp untuk sahkan unit sedia ada, rekod kerja dan kos pengangkutan low-loader.",
      primaryCta: "WhatsApp Miss Tan",
      inspectCta: "Telefon +60 16-216 1988",
      availableHeading: "Unit Sedia Ada Untuk Pertanyaan",
      checklistHeading: "Semakan Penting Semasa Lawatan Yard Batu Caves",
      checklistItems: [
        "Hidupkan enjin sejuk, periksa asap ekzos dan plat siri enjin",
        "Uji kekuatan hidraulik boom, arm dan swing selepas minyak panas",
        "Periksa ketegangan trek getah, roller, sprocket dan motor jalan",
        "Sahkan kelengkapan bucket, paip breaker dan sebut harga pengangkutan",
      ],
      viewEnglishDetails: "Lihat Spesifikasi →",
    },
  },
  zh: {
    code: "zh",
    htmlLang: "zh-MY",
    ogLocale: "zh_MY",
    label: "中文",
    homePath: "/zh/",
    partsPath: "/zh/spare-parts/",
    machinesPath: "/zh/used-mini-excavators/",
    whatsappPartsUrl: partsPrefillZh,
    whatsappMachinesUrl: machinesPrefillZh,
    nav: [
      { label: "二手零件", href: "/zh/spare-parts/" },
      { label: "小型挖土机", href: "/zh/used-mini-excavators/" },
      { label: "维修服务", href: "/mini-excavator-repair/" },
      { label: "机械出租", href: "/mini-excavator-rental/" },
      { label: "实用指南", href: "/blog/" },
    ],
    homeMeta: {
      title: "马来西亚二手小型挖土机零件 | TSL Parts & Machinery Batu Caves",
      description:
        "雪兰莪 Batu Caves 专业二手原装挖土机（神手）拆车零件与全新替换件。Komatsu、Kubota、Yanmar、Hitachi 现货欢迎 WhatsApp Ah Ming (+60 16-337 1616)，全马及东马砂沙可发货。",
    },
    partsMeta: {
      title: "二手小型挖土机零件目录 | 液压泵、行走马达、引擎与履带",
      description:
        "马来西亚 Batu Caves 供应二手原装及全新小型挖土机零件：液压泵、行走马达牙箱、柴油引擎、橡胶履带、油缸与挖斗。欢迎 WhatsApp Ah Ming 查货。",
    },
    machinesMeta: {
      title: "马来西亚二手与翻新小型挖土机出售 | Batu Caves 看车",
      description:
        "雪兰莪 Batu Caves 供应二手与翻新日本小型挖土机（Komatsu、Kubota、Hitachi、Mitsubishi）。欢迎 WhatsApp Miss Tan (+60 16-216 1988) 查现货与安排看机。",
    },
    hero: {
      eyebrow: "Batu Caves, Selangor · TSL Parts & Machinery",
      h1: "马来西亚小型挖土机（神手）与二手零件专家",
      subtitle: "主打二手原装拆车零件，同时提供全新替换零件、二手及翻新挖机销售、维修与出租。",
      primaryCta: "WhatsApp Ah Ming 查零件",
      secondaryCta: "查看小型挖土机",
    },
    partsSection: {
      heading: "小型挖土机二手零件库存",
      intro:
        "Batu Caves 货场长期备有高性价比二手原装拆车件及全新替换零件，涵盖 Komatsu、Kubota、Yanmar、Hitachi、IHI 等机型。欢迎带旧件来现场比对，或直接 WhatsApp Ah Ming。",
      viewAll: "查看全部零件 →",
    },
    featuredPartsHeading: "热门零件现货",
    machinesSection: {
      heading: "二手与翻新小型挖土机",
      viewAll: "查看全部机型 →",
    },
    workshopSection: {
      heading: "维修厂、保养与挖机出租",
      body: "Batu Caves 维修厂提供液压系统检测、行走马达与牙箱维修、油缸换油封、底盘维修及小型挖土机出租服务。",
      repairLink: "维修与保养 →",
      rentalLink: "挖机出租 →",
    },
    guidesSection: {
      heading: "挖机车主与维修厂实用指南",
      viewAll: "查看全部文章 →",
    },
    faqHeading: "常见问题",
    faqs: [
      {
        question: "不知道零件编号（Part Number）怎么找零件？",
        answer:
          "直接 WhatsApp Ah Ming (+60 16-337 1616) 发送机器铭牌和旧零件带卷尺的照片，或直接把旧零件带来我们 Batu Caves 货场现场核对。",
      },
      {
        question: "沙巴、砂拉越（东马）或外州客户可以订购零件吗？",
        answer:
          "可以。我们欢迎全马来西亚包括沙巴与砂拉越的零件询问，确认尺寸合用后会在报价单列明快递或海运/空运运费。",
      },
      {
        question: "二手原装拆车件、翻新件和全新件有什么区别？",
        answer:
          "二手原装件保留原厂铸件与接口精度，适合旧款日本机器；翻新件指经过特定换封或修复的组件；全新件则适合履带、滚轮、滤芯等易损件。",
      },
      {
        question: "买二手或翻新小型挖土机前可以现场试机吗？",
        answer:
          "可以。请联系 Miss Tan (+60 16-216 1988) 确认目前在场机型，预约到 Batu Caves 货场试车并核对引擎与液压状况。",
      },
    ],
    categories: {
      "hydraulic-pumps": {
        shortName: "液压泵与控制阀",
        sampleComponent: "主油泵、齿轮泵与多路阀",
      },
      "final-drives-travel-motors": {
        shortName: "行走马达与牙箱",
        sampleComponent: "总成马达、链轮与行星齿轮箱",
      },
      "engines-engine-parts": {
        shortName: "柴油引擎与配件",
        sampleComponent: "二手原装柴油引擎、缸盖与水箱",
      },
      "undercarriage-tracks": {
        shortName: "橡胶履带与底盘件",
        sampleComponent: "橡胶履带、底盘滚轮与链条",
      },
      "cylinders-seal-kits": {
        shortName: "液压油缸与油封",
        sampleComponent: "大臂、小臂、挖斗与推土铲油缸",
      },
      "buckets-pins-attachments": {
        shortName: "挖斗、销子与快换",
        sampleComponent: "标准挖斗、快速连接器与硬化销轴",
      },
      "booms-arms-structural": {
        shortName: "大小臂与驾驶室车架",
        sampleComponent: "二手大臂、小臂、转盘架与顶棚",
      },
      "electrical-cooling-controls": {
        shortName: "起动机、发电机与操纵杆",
        sampleComponent: "启动马达、发电机、先导手柄与风扇",
      },
    },
    partsPage: {
      eyebrow: `零件部 · ${siteConfig.contacts.parts.contactName} (${siteConfig.contacts.parts.phoneDisplay})`,
      h1: "二手与全新小型挖土机零件",
      intro:
        "专营日本小型挖土机二手原装拆车零件及全新常用替换件。欢迎全马承包商、维修厂与同业询问，东马沙巴及砂拉越均可安排报价发货。",
      yardBannerEyebrow: "Batu Caves 二手拆车零件货场",
      yardBannerTitle: "大多数二手原装零件需在货架现场核对型号与尺寸",
      yardBannerBody:
        "由于二手零件来自不同年份与型号的拆解机器，网站仅展示部分代表性库存。欢迎亲临 Batu Caves 货场比对实物，或直接 WhatsApp Ah Ming 协助查询货架现货。",
      listedHeading: "线上重点零件展示",
      categoriesHeading: "按挖土机系统分类浏览（8大类）",
      viewEnglishLink: "查看详情 →",
      askCta: "WhatsApp Ah Ming",
    },
    machinesPage: {
      eyebrow: `机器销售 · ${siteConfig.contacts.machines.contactName} (${siteConfig.contacts.machines.phoneDisplay})`,
      h1: "二手与翻新小型挖土机出售",
      intro:
        "所有机型均可前往雪兰莪 Batu Caves 货场实地检查试机。购买前请直接 WhatsApp Miss Tan 确认现货状态、工作小时数与低平板拖车运费。",
      primaryCta: "WhatsApp Miss Tan",
      inspectCta: "致电 +60 16-216 1988",
      availableHeading: "目前线上挂牌机型",
      checklistHeading: "Batu Caves 现场看机建议检查项目",
      checklistItems: [
        "冷车启动表现、排烟情况与引擎铭牌编号",
        "液压油温升高后测试大小臂动作、回转及双速行走力量",
        "检查履带松紧度、底盘滚轮磨损与链轮齿形",
        "核对随车挖斗、破碎锤油路及另计拖车运费报价",
      ],
      viewEnglishDetails: "查看规格详情 →",
    },
  },
};
