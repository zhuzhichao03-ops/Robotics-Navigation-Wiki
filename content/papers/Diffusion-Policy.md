---
title: "Diffusion Policy: Visuomotor Policy Learning via Action Diffusion"
source: https://arxiv.org/abs/2303.04137
authors: Cheng Chi, Zhenjia Xu, Siyuan Feng, Eric Cousineau, Yilun Du, Benjamin
  Burchfiel, Russ Tedrake, Shuran Song
date: 2023-03-07
id: Diffusion-Policy
problem: 同一观察下存在多种合理动作时，如何避免把不同策略平均成无效动作？
innovation: 把视觉运动策略表示为条件去噪过程，生成一段动作并滚动执行。
input: 视觉条件与带噪动作序列
output: 去噪后的动作序列
ideas: 操作任务的结果不能直接外推到导航。可在双侧绕障场景统计多峰样本和控制抖动。
type: Paper
status: abstract
added: 2026-12-17
route: 学习式视觉导航
tags:
  路径生成 Path Generation:
    - Diffusion
    - Learning-based
  执行机制 Execution:
    - Closed-loop
links:
  - target: Diffusion
    relation: related_to
    reference: https://arxiv.org/abs/2303.04137
    description: 主题对读 · 同一观察下存在多种合理动作时，如何避免把不同策略平均成无效动作？
    verification_status: unverified
---
