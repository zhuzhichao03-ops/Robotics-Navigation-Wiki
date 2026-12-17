---
id: NoMaD
type: Paper
route: 学习式视觉导航
status: abstract
source: https://arxiv.org/abs/2310.07896
title: "NoMaD: Goal Masked Diffusion Policies for Navigation and Exploration"
authors: Ajay Sridhar, Dhruv Shah, Catherine Glossop, Sergey Levine
date: 2023-10-11
tags:
  路径生成 Path Generation:
    - Diffusion
    - Learning-based
  导航任务 Navigation Task:
    - Exploration
innovation: 通过目标掩码让同一扩散策略兼顾无目标探索和有目标导航。
added: 2026-12-16
notes: 目标掩码允许同一策略在有目标和无目标条件间切换。多条扩散样本的差异需要结合环境可行性解释。
ideas: 在岔路口比较采样数量、轨迹多样性及有效通行比例，同时记录去噪推理延迟。
---
