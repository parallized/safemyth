export interface BossGuide {
  id: number;
  name: string;
  spotlight?: string; // 关注点
  mechanics: {
    name: string;
    detail: string;
  }[];
  tips?: string[];
}

export interface DungeonGuide {
  id: number;
  name: string;
  href: string;
  description: string;
  difficulties: ("Normal" | "Heroic" | "Mythic" | "MythicPlus")[];
  routeVideoUrl?: string; // 可选 B 站或 YouTube
  skipTrash?: string; // 跳怪技巧
  bosses: BossGuide[];
}
