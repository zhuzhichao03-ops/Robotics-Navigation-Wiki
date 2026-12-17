---
title: "ViPlanner: Visual Semantic Imperative Learning for Local Navigation"
source: https://arxiv.org/abs/2310.00982
authors: Pascal Roth, Julian Nubert, Fan Yang, Mayank Mittal, Marco Hutter
date: 2023-10-02
id: ViPlanner
problem: 几何上相似但语义不同的区域该如何区别通行？
innovation: 在可微语义代价图上优化局部路径网络，用视觉语义补充纯几何规划。
input: 视觉语义、几何信息与目标
output: 语义感知局部路径
ideas: 对楼梯、草地和路缘分别测试本体相关代价，重点看分割错误后的路径变化。
type: Paper
status: abstract
added: 2026-12-17
route: 语义空间导航
tags:
  空间表达 Spatial Representation:
    - Semantic Cost Map
  路径生成 Path Generation:
    - Learning-based
  导航约束 Navigation Constraints:
    - Traversability-aware
links:
  - target: iPlanner
    relation: related_to
    reference: https://arxiv.org/abs/2310.00982
    description: 主题对读 · 几何上相似但语义不同的区域该如何区别通行？
    verification_status: unverified
---
