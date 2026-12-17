---
id: StreamVLN
type: Paper
route: 视觉语言导航
title: "StreamVLN: Streaming Vision-and-Language Navigation via SlowFast Context
  Modeling"
authors: Meng Wei, Chenyang Wan, Xiqian Yu, Tai Wang, Yuqiang Yang, Xiaohan Mao,
  Chenming Zhu, Wenzhe Cai, Hanqing Wang, Yilun Chen, Xihui Liu, Jiangmiao Pang
date: 2025-07-07
source: https://arxiv.org/abs/2507.05240
status: abstract
innovation: 以快慢两种上下文组织交织的视觉、语言与历史动作。
links:
  - target: VLN
    relation: related_to
    description: 以快慢两种上下文组织交织的视觉、语言与历史动作。
    reference: https://arxiv.org/abs/2507.05240
    verification_status: abstract
tags:
  系统架构 Architecture:
    - Slow-Fast
  导航任务 Navigation Task:
    - VLN
  记忆机制 Memory:
    - Visual History
added: 2026-12-16
notes: 快慢上下文的分工在于保留即时细节和长程线索。上下文更新机制与底盘控制频率应分开记录。
ideas: 固定令牌预算，改变历史摘要刷新间隔，测量回访地标识别和单步推理时延。
---
