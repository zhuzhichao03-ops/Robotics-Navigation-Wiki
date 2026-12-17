---
title: Object Goal Navigation using Goal-Oriented Semantic Exploration
source: https://arxiv.org/abs/2007.00643
authors: Devendra Singh Chaplot, Dhiraj Gandhi, Abhinav Gupta, Ruslan Salakhutdinov
date: 2020-07-01
id: SemExp
problem: 不知道目标物体的具体位置时，应先搜索哪些区域？
innovation: 建立单次任务的语义地图，利用目标类别和已观察布局决定搜索位置。
input: 目标类别与在线语义观测
output: 搜索子目标与导航动作
ideas: 比较正确语义标签和预测标签两种条件，量化识别错误导致的绕行。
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
  - target: Semantic Mapping
    relation: related_to
    reference: https://arxiv.org/abs/2007.00643
    description: 主题对读 · 不知道目标物体的具体位置时，应先搜索哪些区域？
    verification_status: unverified
---
