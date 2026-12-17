---
title: "iPlanner: Imperative Path Planning"
source: https://arxiv.org/abs/2302.11434
authors: Fan Yang, Chen Wang, Cesar Cadena, Marco Hutter
date: 2023-02-22
id: iPlanner
problem: 局部规划器能否绕开人工轨迹标注，直接从规划目标学习？
innovation: 用可微代价图为路径预测提供隐式监督，借助双层优化训练规划策略。
input: 局部几何观测和导航目标
output: 局部路径
ideas: 训练使用的代价图和部署输入应分开记录，比较障碍距离与路径曲率。
type: Paper
status: abstract
added: 2026-12-17
route: 学习式视觉导航
tags:
  空间表达 Spatial Representation:
    - Cost Map
  路径生成 Path Generation:
    - Learning-based
links:
  - target: Cost Map
    relation: related_to
    reference: https://arxiv.org/abs/2302.11434
    description: 主题对读 · 局部规划器能否绕开人工轨迹标注，直接从规划目标学习？
    verification_status: unverified
---
