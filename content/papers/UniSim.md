---
title: Learning Interactive Real-World Simulators
source: https://arxiv.org/abs/2310.06114
authors: Sherry Yang, Yilun Du, Kamyar Ghasemipour, Jonathan Tompson, Leslie
  Kaelbling, Dale Schuurmans, Pieter Abbeel
date: 2023-10-09
id: UniSim
problem: 如何对相同场景施加不同动作并预测后续视觉变化？
innovation: 用生成模型学习交互式模拟器，按动作条件合成未来观测。
input: 当前视觉上下文和交互条件
output: 后续视觉序列
ideas: 视觉逼真度与动力学一致性应分开检验，尤其关注转弯后遮挡物是否保持位置。
type: Paper
status: abstract
added: 2026-12-17
route: 预测式导航
tags:
  实验验证 Evaluation:
    - Simulation
links:
  - target: Future Observation Prediction
    relation: related_to
    reference: https://arxiv.org/abs/2310.06114
    description: 主题对读 · 如何对相同场景施加不同动作并预测后续视觉变化？
    verification_status: unverified
---
