---
title: "VoxPoser: Composable 3D Value Maps for Robotic Manipulation with
  Language Models"
source: https://arxiv.org/abs/2307.05973
authors: Wenlong Huang, Chen Wang, Ruohan Zhang, Yunzhu Li, Jiajun Wu, Li Fei-Fei
date: 2023-07-12
id: VoxPoser
problem: 能否把空间约束翻译成运动规划器可以优化的量？
innovation: 利用语言模型与视觉语言模型组合三维价值图，将操作任务中的目标与避让偏好空间化。
input: 操作指令与场景视觉信息
output: 用于合成运动的三维价值场
ideas: 原任务为机械臂操作。迁移到底盘前应明确奖励与代价的符号及不可通行区域的定义。
type: Paper
status: abstract
added: 2026-12-17
route: Agentic Navigation
tags:
  空间表达 Spatial Representation:
    - Value Map
  目标来源 Goal Source:
    - Language Goal
links:
  - target: Value Map
    relation: related_to
    reference: https://arxiv.org/abs/2307.05973
    description: 主题对读 · 能否把空间约束翻译成运动规划器可以优化的量？
    verification_status: unverified
---
