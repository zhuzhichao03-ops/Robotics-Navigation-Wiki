---
id: VLFM
type: Paper
route: 语义空间导航
status: abstract
source: https://arxiv.org/abs/2312.03275
title: "VLFM: Vision-Language Frontier Maps for Zero-Shot Semantic Navigation"
authors: Naoki Yokoyama, Sehoon Ha, Dhruv Batra, Jiuguang Wang, Bernadette Bucher
date: 2023-12-06
tags:
  空间表达 Spatial Representation:
    - Occupancy Map
    - Value Map
  局部子目标:
    - Frontier Goal
  任务适应 Adaptation:
    - Zero-shot
  导航任务 Navigation Task:
    - ObjectNav
innovation: 深度观测用于找出已知空间边界，视觉语言模型为边界赋予语义价值以搜索物体。
added: 2026-12-16
notes: 占据图负责确定可探索边界，价值图提供语义偏好。某处语义得分高，不意味着从当前位置能直接到达。
ideas: 固定前沿集合，用距离排序替换语言价值排序，比较无效搜索路程与回访次数。
---
