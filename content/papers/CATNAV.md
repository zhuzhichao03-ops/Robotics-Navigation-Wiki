---
id: CATNAV
type: Paper
route: 语义空间导航
status: abstract
source: https://arxiv.org/abs/2603.22800
title: "CATNAV: Cached Vision-Language Traversability for Efficient Zero-Shot
  Robot Navigation"
authors: Aditya Potnis, Francisco Affonso, Shreya Gummadi, Naveen Kumar
  Uppalapati, Girish Chowdhary
date: 2026-03-24
tags:
  应用场景 Environment:
    - Unstructured
  任务适应 Adaptation:
    - Zero-shot
  导航约束 Navigation Constraints:
    - Embodiment-aware
  空间表达 Spatial Representation:
    - Semantic Cost Map
  执行机制 Execution:
    - Cached Reasoning
  VLM 职责 VLM Role:
    - Trajectory Selection
innovation: 根据本体能力评估风险，按场景新颖度复用判断，再从候选轨迹中选择路线。
added: 2026-12-16
path: 基于视觉语言模型选择候选轨迹
notes: 缓存的关键是判定场景是否仍可复用。外观相似的路面可能因湿滑或本体不同而改变通行代价。
ideas: 保持候选轨迹不变，对比每帧调用与缓存复用，联合报告调用次数、漏检危险区域和轨迹切换率。
---
