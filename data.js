// ============================================================================
// M 芯片性能对比 — 数据文件
// ============================================================================
// 说明：这里的数据来自 Apple 官方规格与公开的 Geekbench 6 跑分（近似值）。
//
// ⚠️ 以下数字为公开渠道的参考值，可按需替换成准确数据，页面会自动更新。
//
// 字段说明：
//   name        芯片名称
//   year        发布年份
//   process     制程工艺 (nm)
//   transistors 晶体管数量 (十亿)
//   cpuCores    CPU 核心数 (性能核 + 能效核)
//   pCores      性能核心数
//   eCores      能效核心数
//   gpuCores    GPU 核心数
//   neuralTops  神经网络引擎算力 (TOPS)
//   memMax      最大内存 (GB)
//   memBandwidth 内存带宽 (GB/s)
//   scSingle    Geekbench 6 单核跑分
//   scMulti     Geekbench 6 多核跑分
//   gpuScore    GPU (Metal) 跑分
//   tier        档次: base / pro / max / ultra
// ============================================================================

const CHIPS = [
  {
    // 末代 Intel 13″ MacBook Pro（2020，四雷雳口，10 代 i5-1038NG7）作为性能基准
    name: "Intel 13″",
    year: 2020,
    power: 28,
    process: 10,
    transistors: 0,      // Intel 未公布可比口径，置 0（图表按 0 处理）
    cpuCores: 4,
    pCores: 4,
    eCores: 0,
    gpuCores: 0,         // Iris Plus 为 EU 架构，无「核心」可比口径
    neuralTops: 0,       // 无独立神经网络引擎
    memMax: 32,
    memBandwidth: 60,    // LPDDR4X-3733，约 60 GB/s
    scSingle: 1480,
    scMulti: 4600,
    gpuScore: 8500,
    tier: "intel",
  },
  {
    name: "M1",
    year: 2020,
    power: 15,
    process: 5,
    transistors: 16,
    cpuCores: 8,
    pCores: 4,
    eCores: 4,
    gpuCores: 8,
    neuralTops: 11,
    memMax: 16,
    memBandwidth: 68,
    scSingle: 2350,
    scMulti: 8300,
    gpuScore: 21000,
    tier: "base",
  },
  {
    name: "M1 Pro",
    year: 2021,
    power: 30,
    process: 5,
    transistors: 33.7,
    cpuCores: 10,
    pCores: 8,
    eCores: 2,
    gpuCores: 16,
    neuralTops: 11,
    memMax: 32,
    memBandwidth: 200,
    scSingle: 2400,
    scMulti: 12500,
    gpuScore: 42000,
    tier: "pro",
  },
  {
    name: "M1 Max",
    year: 2021,
    power: 40,
    process: 5,
    transistors: 57,
    cpuCores: 10,
    pCores: 8,
    eCores: 2,
    gpuCores: 32,
    neuralTops: 11,
    memMax: 64,
    memBandwidth: 400,
    scSingle: 2400,
    scMulti: 12600,
    gpuScore: 78000,
    tier: "max",
  },
  {
    name: "M1 Ultra",
    year: 2022,
    power: 60,
    process: 5,
    transistors: 114,
    cpuCores: 20,
    pCores: 16,
    eCores: 4,
    gpuCores: 64,
    neuralTops: 22,
    memMax: 128,
    memBandwidth: 800,
    scSingle: 2400,
    scMulti: 18000,
    gpuScore: 145000,
    tier: "ultra",
  },
  {
    name: "M2",
    year: 2022,
    power: 20,
    process: 5,
    transistors: 20,
    cpuCores: 8,
    pCores: 4,
    eCores: 4,
    gpuCores: 10,
    neuralTops: 15.8,
    memMax: 24,
    memBandwidth: 100,
    scSingle: 2600,
    scMulti: 9700,
    gpuScore: 30000,
    tier: "base",
  },
  {
    name: "M2 Pro",
    year: 2023,
    power: 32,
    process: 5,
    transistors: 40,
    cpuCores: 12,
    pCores: 8,
    eCores: 4,
    gpuCores: 19,
    neuralTops: 15.8,
    memMax: 32,
    memBandwidth: 200,
    scSingle: 2650,
    scMulti: 14300,
    gpuScore: 53000,
    tier: "pro",
  },
  {
    name: "M2 Max",
    year: 2023,
    power: 42,
    process: 5,
    transistors: 67,
    cpuCores: 12,
    pCores: 8,
    eCores: 4,
    gpuCores: 38,
    neuralTops: 15.8,
    memMax: 96,
    memBandwidth: 400,
    scSingle: 2700,
    scMulti: 14800,
    gpuScore: 98000,
    tier: "max",
  },
  {
    name: "M2 Ultra",
    year: 2023,
    power: 65,
    process: 5,
    transistors: 134,
    cpuCores: 24,
    pCores: 16,
    eCores: 8,
    gpuCores: 76,
    neuralTops: 31.6,
    memMax: 192,
    memBandwidth: 800,
    scSingle: 2800,
    scMulti: 21000,
    gpuScore: 185000,
    tier: "ultra",
  },
  {
    name: "M3",
    year: 2023,
    power: 22,
    process: 3,
    transistors: 25,
    cpuCores: 8,
    pCores: 4,
    eCores: 4,
    gpuCores: 10,
    neuralTops: 18,
    memMax: 24,
    memBandwidth: 100,
    scSingle: 3100,
    scMulti: 11700,
    gpuScore: 48000,
    tier: "base",
  },
  {
    name: "M3 Pro",
    year: 2023,
    power: 30,
    process: 3,
    transistors: 37,
    cpuCores: 12,
    pCores: 6,
    eCores: 6,
    gpuCores: 18,
    neuralTops: 18,
    memMax: 36,
    memBandwidth: 150,
    scSingle: 3150,
    scMulti: 15200,
    gpuScore: 76000,
    tier: "pro",
  },
  {
    name: "M3 Max",
    year: 2023,
    power: 45,
    process: 3,
    transistors: 92,
    cpuCores: 16,
    pCores: 12,
    eCores: 4,
    gpuCores: 40,
    neuralTops: 18,
    memMax: 128,
    memBandwidth: 400,
    scSingle: 3200,
    scMulti: 21000,
    gpuScore: 155000,
    tier: "max",
  },
  {
    name: "M3 Ultra",
    year: 2025,
    power: 70,
    process: 3,
    transistors: 184,
    cpuCores: 32,
    pCores: 24,
    eCores: 8,
    gpuCores: 80,
    neuralTops: 36,
    memMax: 512,
    memBandwidth: 800,
    scSingle: 3250,
    scMulti: 27500,
    gpuScore: 260000,
    tier: "ultra",
  },
  {
    name: "M4",
    year: 2024,
    power: 22,
    process: 3,
    transistors: 28,
    cpuCores: 10,
    pCores: 4,
    eCores: 6,
    gpuCores: 10,
    neuralTops: 38,
    memMax: 32,
    memBandwidth: 120,
    scSingle: 3800,
    scMulti: 15000,
    gpuScore: 58000,
    tier: "base",
  },
  {
    name: "M4 Pro",
    year: 2024,
    power: 34,
    process: 3,
    transistors: 44,
    cpuCores: 14,
    pCores: 10,
    eCores: 4,
    gpuCores: 20,
    neuralTops: 38,
    memMax: 64,
    memBandwidth: 273,
    scSingle: 3900,
    scMulti: 22500,
    gpuScore: 110000,
    tier: "pro",
  },
  {
    name: "M4 Max",
    year: 2024,
    power: 55,
    process: 3,
    transistors: 92,
    cpuCores: 16,
    pCores: 12,
    eCores: 4,
    gpuCores: 40,
    neuralTops: 38,
    memMax: 128,
    memBandwidth: 546,
    scSingle: 4000,
    scMulti: 26500,
    gpuScore: 192000,
    tier: "max",
  },
];

// 可对比的指标定义（用于图表切换）
const METRICS = [
  { key: "scSingle", label: "单核跑分", unit: "分", higher: true },
  { key: "scMulti", label: "多核跑分", unit: "分", higher: true },
  { key: "gpuScore", label: "GPU 跑分", unit: "分", higher: true },
  { key: "cpuCores", label: "CPU 核心数", unit: "核", higher: true },
  { key: "gpuCores", label: "GPU 核心数", unit: "核", higher: true },
  { key: "neuralTops", label: "神经引擎", unit: "TOPS", higher: true },
  { key: "memBandwidth", label: "内存带宽", unit: "GB/s", higher: true },
  { key: "memMax", label: "最大内存", unit: "GB", higher: true },
  { key: "transistors", label: "晶体管", unit: "十亿", higher: true },
  { key: "power", label: "典型功耗", unit: "W", higher: false },
  { key: "perfPerWatt", label: "能效比", unit: "分/W", higher: true, derived: true },
];

const TIER_LABELS = {
  intel: "Intel 基准",
  base: "标准版",
  pro: "Pro",
  max: "Max",
  ultra: "Ultra",
};

// ============================================================================
// 搭载机型与发售价格
// ============================================================================
// 说明：价格为各机型「首发价」，单位人民币（¥），来自 Apple 中国官网公开信息（参考值）。
// 字段：
//   model    机型名称（含发布年份）
//   configs  配置数组，每项：{ ram 内存, ssd 硬盘, price 首发价 }
// ============================================================================
const PRICE_CURRENCY = "¥";

const DEVICES = {
  M1: [
    {
      model: "MacBook Air (M1, 2020)",
      configs: [
        { ram: "8GB", ssd: "256GB", price: 7999 },
        { ram: "8GB", ssd: "512GB", price: 9799 },
      ],
    },
    {
      model: "MacBook Pro 13″ (M1, 2020)",
      configs: [
        { ram: "8GB", ssd: "256GB", price: 9999 },
        { ram: "8GB", ssd: "512GB", price: 11499 },
      ],
    },
    {
      model: "Mac mini (M1, 2020)",
      configs: [
        { ram: "8GB", ssd: "256GB", price: 5299 },
        { ram: "8GB", ssd: "512GB", price: 7299 },
      ],
    },
    {
      model: "iMac 24″ (M1, 2021)",
      configs: [
        { ram: "8GB", ssd: "256GB", price: 9999 },
        { ram: "8GB", ssd: "512GB", price: 12499 },
      ],
    },
  ],
  "M1 Pro": [
    {
      model: "MacBook Pro 14″ (2021)",
      configs: [
        { ram: "16GB", ssd: "512GB", price: 14999 },
        { ram: "16GB", ssd: "1TB", price: 16999 },
      ],
    },
    {
      model: "MacBook Pro 16″ (2021)",
      configs: [
        { ram: "16GB", ssd: "512GB", price: 18999 },
        { ram: "16GB", ssd: "1TB", price: 20999 },
      ],
    },
  ],
  "M1 Max": [
    {
      model: "MacBook Pro 14″ (2021)",
      configs: [
        { ram: "32GB", ssd: "1TB", price: 22999 },
        { ram: "64GB", ssd: "2TB", price: 30999 },
      ],
    },
    {
      model: "MacBook Pro 16″ (2021)",
      configs: [
        { ram: "32GB", ssd: "1TB", price: 26999 },
        { ram: "64GB", ssd: "2TB", price: 34999 },
      ],
    },
  ],
  "M1 Ultra": [
    {
      model: "Mac Studio (2022)",
      configs: [
        { ram: "64GB", ssd: "1TB", price: 29999 },
        { ram: "128GB", ssd: "2TB", price: 40999 },
      ],
    },
  ],
  M2: [
    {
      model: "MacBook Air (M2, 2022)",
      configs: [
        { ram: "8GB", ssd: "256GB", price: 9499 },
        { ram: "8GB", ssd: "512GB", price: 11499 },
      ],
    },
    {
      model: "MacBook Air 15″ (M2, 2023)",
      configs: [
        { ram: "8GB", ssd: "256GB", price: 10499 },
        { ram: "8GB", ssd: "512GB", price: 12499 },
      ],
    },
    {
      model: "MacBook Pro 13″ (M2, 2022)",
      configs: [
        { ram: "8GB", ssd: "256GB", price: 9999 },
        { ram: "8GB", ssd: "512GB", price: 11499 },
      ],
    },
    {
      model: "Mac mini (M2, 2023)",
      configs: [
        { ram: "8GB", ssd: "256GB", price: 4499 },
        { ram: "8GB", ssd: "512GB", price: 6499 },
      ],
    },
  ],
  "M2 Pro": [
    {
      model: "MacBook Pro 14″ (2023)",
      configs: [
        { ram: "16GB", ssd: "512GB", price: 15999 },
        { ram: "16GB", ssd: "1TB", price: 17999 },
      ],
    },
    {
      model: "Mac mini (M2 Pro, 2023)",
      configs: [
        { ram: "16GB", ssd: "512GB", price: 9999 },
        { ram: "32GB", ssd: "1TB", price: 13499 },
      ],
    },
  ],
  "M2 Max": [
    {
      model: "MacBook Pro 14″ (2023)",
      configs: [
        { ram: "32GB", ssd: "1TB", price: 22999 },
        { ram: "64GB", ssd: "2TB", price: 30999 },
      ],
    },
    {
      model: "MacBook Pro 16″ (2023)",
      configs: [
        { ram: "32GB", ssd: "1TB", price: 26999 },
        { ram: "96GB", ssd: "2TB", price: 37999 },
      ],
    },
  ],
  "M2 Ultra": [
    {
      model: "Mac Studio (2023)",
      configs: [
        { ram: "64GB", ssd: "1TB", price: 31999 },
        { ram: "128GB", ssd: "2TB", price: 43999 },
      ],
    },
    {
      model: "Mac Pro (2023)",
      configs: [
        { ram: "64GB", ssd: "1TB", price: 55999 },
        { ram: "192GB", ssd: "4TB", price: 79999 },
      ],
    },
  ],
  M3: [
    {
      model: "MacBook Air (M3, 2024)",
      configs: [
        { ram: "8GB", ssd: "256GB", price: 8999 },
        { ram: "16GB", ssd: "512GB", price: 12499 },
      ],
    },
    {
      model: "MacBook Pro 14″ (M3, 2023)",
      configs: [
        { ram: "8GB", ssd: "512GB", price: 12999 },
        { ram: "16GB", ssd: "1TB", price: 16499 },
      ],
    },
    {
      model: "iMac 24″ (M3, 2023)",
      configs: [
        { ram: "8GB", ssd: "256GB", price: 9999 },
        { ram: "8GB", ssd: "512GB", price: 12499 },
      ],
    },
  ],
  "M3 Pro": [
    {
      model: "MacBook Pro 14″ (2023)",
      configs: [
        { ram: "18GB", ssd: "512GB", price: 16999 },
        { ram: "18GB", ssd: "1TB", price: 18999 },
      ],
    },
    {
      model: "MacBook Pro 16″ (2023)",
      configs: [
        { ram: "18GB", ssd: "512GB", price: 20999 },
        { ram: "36GB", ssd: "1TB", price: 25499 },
      ],
    },
  ],
  "M3 Max": [
    {
      model: "MacBook Pro 14″ (2023)",
      configs: [
        { ram: "36GB", ssd: "1TB", price: 25999 },
        { ram: "48GB", ssd: "1TB", price: 29999 },
      ],
    },
    {
      model: "MacBook Pro 16″ (2023)",
      configs: [
        { ram: "48GB", ssd: "1TB", price: 31999 },
        { ram: "128GB", ssd: "2TB", price: 44999 },
      ],
    },
  ],
  "M3 Ultra": [
    {
      model: "Mac Studio (2025)",
      configs: [
        { ram: "96GB", ssd: "1TB", price: 38999 },
        { ram: "256GB", ssd: "2TB", price: 59999 },
        { ram: "512GB", ssd: "4TB", price: 79999 },
      ],
    },
  ],
  M4: [
    {
      model: "MacBook Air (M4, 2025)",
      configs: [
        { ram: "16GB", ssd: "256GB", price: 7999 },
        { ram: "16GB", ssd: "512GB", price: 9999 },
      ],
    },
    {
      model: "MacBook Pro 14″ (M4, 2024)",
      configs: [
        { ram: "16GB", ssd: "512GB", price: 12999 },
        { ram: "24GB", ssd: "1TB", price: 16499 },
      ],
    },
    {
      model: "Mac mini (M4, 2024)",
      configs: [
        { ram: "16GB", ssd: "256GB", price: 4499 },
        { ram: "16GB", ssd: "512GB", price: 6499 },
      ],
    },
    {
      model: "iMac 24″ (M4, 2024)",
      configs: [
        { ram: "16GB", ssd: "256GB", price: 9999 },
        { ram: "16GB", ssd: "512GB", price: 12499 },
      ],
    },
  ],
  "M4 Pro": [
    {
      model: "MacBook Pro 14″ (2024)",
      configs: [
        { ram: "24GB", ssd: "512GB", price: 16999 },
        { ram: "24GB", ssd: "1TB", price: 18999 },
      ],
    },
    {
      model: "Mac mini (M4 Pro, 2024)",
      configs: [
        { ram: "24GB", ssd: "512GB", price: 10999 },
        { ram: "48GB", ssd: "1TB", price: 15999 },
      ],
    },
  ],
  "M4 Max": [
    {
      model: "MacBook Pro 14″ (2024)",
      configs: [
        { ram: "36GB", ssd: "1TB", price: 26999 },
        { ram: "48GB", ssd: "1TB", price: 30999 },
      ],
    },
    {
      model: "MacBook Pro 16″ (2024)",
      configs: [
        { ram: "36GB", ssd: "1TB", price: 29999 },
        { ram: "128GB", ssd: "2TB", price: 45999 },
      ],
    },
  ],
};
