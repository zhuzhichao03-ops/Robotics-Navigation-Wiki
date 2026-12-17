---
title: Learning to Explore using Active Neural SLAM
source: https://arxiv.org/abs/2004.05155
authors: Devendra Singh Chaplot, Dhiraj Gandhi, Saurabh Gupta, Abhinav Gupta,
  Ruslan Salakhutdinov
date: 2020-04-10
id: Active-Neural-SLAM
problem: 怎样让机器人主动探索未知空间并减少重复覆盖？
innovation: 把学习式建图定位、全局目标决策和局部执行拆开，使探索策略可以依赖累积地图。
input: 在线视觉观测与运动信息
output: 探索子目标和局部动作
ideas: 固定探索预算，分别替换定位、建图和选点模块，观察覆盖面积的变化。
type: Paper
status: abstract
added: 2026-12-17
route: 传统几何导航
tags:
  导航任务 Navigation Task:
    - Exploration
  系统架构 Architecture:
    - Hierarchical
    - Modular
  记忆机制 Memory:
    - Map Memory
links:
  - target: SLAM
    relation: related_to
    reference: https://arxiv.org/abs/2004.05155
    description: 主题对读 · 怎样让机器人主动探索未知空间并减少重复覆盖？
    verification_status: unverified
---
