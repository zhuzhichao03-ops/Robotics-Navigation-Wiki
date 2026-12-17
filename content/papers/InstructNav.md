---
id: InstructNav
type: Paper
route: 语义空间导航
title: "InstructNav: Zero-shot System for Generic Instruction Navigation in
  Unexplored Environment"
authors: Yuxing Long, Wenzhe Cai, Hongcheng Wang, Guanqi Zhan, Hao Dong
date: 2024-06-07
source: https://arxiv.org/abs/2406.04882
status: abstract
innovation: 在无预建地图的环境中处理多类导航指令。
links:
  - target: VLN
    relation: related_to
    description: 在无预建地图的环境中处理多类导航指令。
    reference: https://arxiv.org/abs/2406.04882
    verification_status: abstract
tags:
  目标来源 Goal Source:
    - Language Goal
  任务适应 Adaptation:
    - Zero-shot
  应用场景 Environment:
    - Unknown Environment
added: 2026-12-16
notes: 把复杂指令拆成语义目标、沿途约束和停止条件。无预建地图并不意味着执行时不能积累空间状态。
ideas: 对同一目标改写顺序约束和否定条件，检查最终到达是否掩盖中途违背指令。
---
