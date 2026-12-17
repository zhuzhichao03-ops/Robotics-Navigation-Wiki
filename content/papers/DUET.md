---
title: "Think Global, Act Local: Dual-scale Graph Transformer for
  Vision-and-Language Navigation"
source: https://arxiv.org/abs/2202.11742
authors: Shizhe Chen, Pierre-Louis Guhur, Makarand Tapaswi, Cordelia Schmid, Ivan Laptev
date: 2022-02-23
id: DUET
problem: 局部看清下一扇门与全局决定回到哪个路口需要不同尺度的信息。
innovation: 双尺度图网络结合全局拓扑规划和局部跨模态细节，在两种尺度间融合决策。
input: 指令、已探索拓扑与当前视野
output: 下一导航节点
ideas: 单独测量错误分支后的回退代价和最后几米的定位偏差。
type: Paper
status: abstract
added: 2026-12-17
route: 视觉语言导航
tags:
  导航任务 Navigation Task:
    - VLN
  路径生成 Path Generation:
    - Transformer
  空间表达 Spatial Representation:
    - Topological Map
links:
  - target: Topological Map
    relation: related_to
    reference: https://arxiv.org/abs/2202.11742
    description: 主题对读 · 局部看清下一扇门与全局决定回到哪个路口需要不同尺度的信息。
    verification_status: unverified
---
