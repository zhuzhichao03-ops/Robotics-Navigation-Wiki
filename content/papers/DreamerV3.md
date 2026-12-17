---
title: Mastering Diverse Domains through World Models
source: https://arxiv.org/abs/2301.04104
authors: Danijar Hafner, Jurgis Pasukonis, Jimmy Ba, Timothy Lillicrap
date: 2023-01-10
id: DreamerV3
problem: 如何让智能体通过学习环境动力学减少真实交互需求？
innovation: 学习潜在世界模型并在预测序列中训练决策策略，跨多类任务使用统一算法。
input: 动作、观测和奖励序列
output: 预测状态及策略动作
ideas: 属于通用强化学习方法。用于移动机器人时应特别测量长时滚动预测的几何漂移。
type: Paper
status: abstract
added: 2026-12-17
route: 预测式导航
tags:
  训练方式 Training Paradigm:
    - RL
  路径生成 Path Generation:
    - Learning-based
links:
  - target: World Model
    relation: related_to
    reference: https://arxiv.org/abs/2301.04104
    description: 主题对读 · 如何让智能体通过学习环境动力学减少真实交互需求？
    verification_status: unverified
---
