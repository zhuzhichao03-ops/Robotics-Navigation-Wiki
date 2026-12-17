---
id: NaVILA
type: Paper
route: 视觉语言导航
title: "NaVILA: Legged Robot Vision-Language-Action Model for Navigation"
authors: An-Chieh Cheng, Yandong Ji, Zhaojing Yang, Zaitian Gongye, Xueyan Zou,
  Jan Kautz, Erdem Bıyık, Hongxu Yin, Sifei Liu, Xiaolong Wang
date: 2024-12-05
source: https://arxiv.org/abs/2412.04453
status: abstract
innovation: 高层模型以语言描述运动方向与距离，由下层运动技能执行。
links:
  - target: VLA
    relation: related_to
    description: 高层模型以语言描述运动方向与距离，由下层运动技能执行。
    reference: https://arxiv.org/abs/2412.04453
    verification_status: abstract
tags:
  系统架构 Architecture:
    - Hierarchical
  导航任务 Navigation Task:
    - VLN
  目标来源 Goal Source:
    - Language Goal
added: 2026-12-16
notes: 中层动作语言连接导航语义和腿足运动技能。距离与方向的离散化会影响短距离纠偏。
ideas: 在相同高层指令下改变地面摩擦和坡度，记录里程误差及下一次高层决策的补偿能力。
---
