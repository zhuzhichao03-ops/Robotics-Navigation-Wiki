---
title: "PONI: Potential Functions for ObjectGoal Navigation with
  Interaction-free Learning"
source: https://arxiv.org/abs/2201.10029
authors: Santhosh Kumar Ramakrishnan, Devendra Singh Chaplot, Ziad Al-Halah,
  Jitendra Malik, Kristen Grauman
date: 2022-01-25
id: PONI
problem: 能否不依赖大量在线交互，先学会哪里值得搜索？
innovation: 在部分观测地图上预测潜势函数，把寻找目标的区域选择与到达该区域的控制解耦。
input: 局部语义地图和目标类别
output: 候选区域的潜势估计
ideas: 固定局部规划器，对比潜势选点与最近前沿的首次发现距离。
type: Paper
status: abstract
added: 2026-12-17
route: 语义空间导航
tags:
  导航任务 Navigation Task:
    - ObjectNav
  空间表达 Spatial Representation:
    - Semantic Map
  系统架构 Architecture:
    - Modular
links:
  - target: SemExp
    relation: related_to
    reference: https://arxiv.org/abs/2201.10029
    description: 主题对读 · 能否不依赖大量在线交互，先学会哪里值得搜索？
    verification_status: unverified
---
