import type { DungeonGuide } from "~/types/wow";

export const DUNGEON_GUIDES: DungeonGuide[] = [
  {
    id: 1,
    name: "水闸行动",
    href: "/dungeon/1",
    description:
      "位于喧鸣深窟，是“地心之战”第2赛季推出的全新地下城，包含四个首领，可挑战英雄、史诗及史诗钥石难度",
    difficulties: ["Heroic", "Mythic", "MythicPlus"],
    routeVideoUrl: "https://www.bilibili.com/video/BV1UX9JY2Em1",
    skipTrash: "大多数开门时机或跳泡泡技巧可以节省进度，详见水闸行动极速教学",
    bosses: [
      {
        id: 1,
        name: "老大娘（首位 Boss）",
        spotlight: "无人机小怪 → 快速启动 → 消电圈",
        mechanics: [
          {
            name: "动员无人机",
            detail:
              "召唤 4 台暗索机械无人机。无论击杀哪一台都会触发老大娘快速启动机制，对所有玩家造成大量伤害。",
          },
          {
            name: "快速启动",
            detail:
              "对所有玩家造成周期性声波伤害（约每 1.5 秒），本体伤害减免 -80%。结束后留下电化区域，每秒对站在其中玩家造成自然伤害。",
          },
          {
            name: "音爆",
            detail:
              "是跳泡泡机制的核心。音爆被障碍物反弹爆炸，对 7 码内玩家造成大量声波伤害并沉默、击退。",
          },
        ],
        tips: [
          "小怪火线点名需打断，否则音速爆伤害很高",
          "冲锋技能可用来一次性踩掉多颗炸弹",
          "补位治疗注意驱散红圈技能再开减伤",
        ],
      },
      // 后续 Boss 可以继续补全
    ],
  },
  {
    id: 2,
    name: "圣焰隐修院",
    href: "/dungeon/2",
    description:
      "适合等级 75–78，坐落于米雷达尔陨圣峪城，是调查帝皇幻象密室的神秘隐修院",
    difficulties: ["Normal", "Heroic", "Mythic", "MythicPlus"],
    routeVideoUrl: "https://www.bilibili.com/video/BV1Bs9oYhEGL",
    bosses: [
      {
        id: 1,
        name: "隐修院长 哈尔希·穆普雷",
        spotlight: "神圣烈焰环圈 → 屏障打破 → 小怪助阵",
        mechanics: [
          {
            name: "神圣烈焰",
            detail:
              "剑形火柱沿路径对玩家造成高额神圣伤害，并留下危险的燃烧区块。",
          },
          {
            name: "圣光屏障",
            detail: "吸收大量伤害，期间无敌，并施放持续伤害的拥抱圣光效果。",
          },
          {
            name: "心灵之光 / 异种虔信者",
            detail: "生命降至 50% 时召唤虔信者帮战，且自身造成的伤害提升 50%。",
          },
        ],
        tips: [
          "尽量集中火柱在清怪路径上，避免分散造成治疗压力",
          "坦克准备打断拥抱圣光，团队须在圣光屏障结束后集中输出",
        ],
      },
    ],
  },
  {
    id: 3,
    name: "伤逝剧场",
    href: "/dungeon/3",
    description:
      "暗影界暗影国度中新增副本，处于玛卓克萨斯，是旅居者支线与成就“此地永恒”的关键地图",
    difficulties: ["Normal", "Mythic", "MythicPlus"],
    routeVideoUrl: "https://www.bilibili.com/video/BV1Ny9aYrEv4",
    bosses: [
      {
        id: 1,
        name: "典狱长的仆从",
        spotlight: "清三加一跳跃走位",
        mechanics: [
          {
            name: "混合清怪布局",
            detail:
              "第1–4 مراحل傲慢/嗜血词缀互相叠加，节奏安排决定塔内流水线。",
          },
        ],
        tips: ["建议先跳幽魂小怪以保留词缀触发顺序"],
      },
    ],
  },
  {
    id: 4,
    name: "驭雷栖巢",
    href: "/dungeon/4",
    description: "暗影界奥术与自然力量交错而成的蜂巢机关，宁静中潜藏危险",
    difficulties: ["Heroic", "Mythic", "MythicPlus"],
    bosses: [
      {
        id: 1,
        name: "凯里欧斯",
        spotlight: "雷暴满电 → 闪电链 + 风暴之心",
        mechanics: [
          {
            name: "闪电涌流",
            detail: "蓄满能量后飞往中央，释放 4 条直线闪电 폭击并昏迷玩家。",
          },
          {
            name: "闪电链",
            detail: "目标间弹射最多 3 次，造成高自然伤害。",
          },
          {
            name: "风暴之心",
            detail:
              "周期性对一名玩家降下雷电路径，并对周围 6 码目标造成自然伤害。",
          },
        ],
        tips: [
          "被标记点名尽量与火圈保持 8 码中心距离，否则难以躲避",
          "输出尽可能多层虚空电荷前转移，避免团灭",
        ],
      },
    ],
  },
];
