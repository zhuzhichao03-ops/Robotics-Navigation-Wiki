---
title: "C²Nav: Compare Before You Commit for Zero-Shot Vision-and-Language Navigation"
source: https://arxiv.org/abs/2609.15142
authors: Runtian Zheng, Congpeng Zhang, Ying Liu
date: 2026-09-14
id: C2Nav
problem: 如何在连续环境里避免一次错误的视觉判断直接变成不可撤销的移动？
innovation: 在几何筛过的候选视角间比较，保留路线草图，结合回看和可撤销回退判断到达。
input: 候选视野、当前指令段与路线历史
output: 动作选择、回退或停止
ideas: 把错误提前停止和过度犹豫分开记录，同时统计决策调用次数。
type: Paper
status: abstract
added: 2026-12-17
route: Agentic Navigation
tags:
  任务适应 Adaptation:
    - Zero-shot
  导航任务 Navigation Task:
    - VLN
  训练方式 Training Paradigm:
    - Training-free Integration
links:
  - target: Navigation Harness
    relation: related_to
    reference: https://arxiv.org/abs/2609.15142
    description: 主题对读 · 如何在连续环境里避免一次错误的视觉判断直接变成不可撤销的移动？
    verification_status: unverified
---
