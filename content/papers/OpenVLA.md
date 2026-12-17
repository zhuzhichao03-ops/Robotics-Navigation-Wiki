---
title: "OpenVLA: An Open-Source Vision-Language-Action Model"
source: https://arxiv.org/abs/2406.09246
authors: Moo Jin Kim, Karl Pertsch, Siddharth Karamcheti, Ted Xiao, Ashwin
  Balakrishna, Suraj Nair, Rafael Rafailov, Ethan Foster, Grace Lam, Pannag
  Sanketi, Quan Vuong, Thomas Kollar, Benjamin Burchfiel, Russ Tedrake, Dorsa
  Sadigh, Sergey Levine, Percy Liang, Chelsea Finn
date: 2024-06-13
id: OpenVLA
problem: 不同机器人示范能否训练共享视觉语言动作模型？
innovation: 在多来源真实机器人示范上学习从视觉和指令到动作的映射，提供开放模型用于适配。
input: 视觉观测与语言指令
output: 机器人操作动作
ideas: 作为导航 VLA 的方法参考，需另行定义移动底盘的动作维度、单位与控制周期。
type: Paper
status: abstract
added: 2026-12-17
route: 视觉语言导航
tags:
  训练方式 Training Paradigm:
    - Pretraining
  机器人本体 Embodiment:
    - Cross-embodiment
links:
  - target: VLA
    relation: related_to
    reference: https://arxiv.org/abs/2406.09246
    description: 主题对读 · 不同机器人示范能否训练共享视觉语言动作模型？
    verification_status: unverified
---
