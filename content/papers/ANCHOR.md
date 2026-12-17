---
id: ANCHOR
type: Paper
route: Agentic Navigation
status: abstract
source: https://arxiv.org/abs/2612.02981
tags:
  系统架构 Architecture:
    - Harness
  导航任务 Navigation Task:
    - VLN
  任务适应 Adaptation:
    - Zero-shot
  执行机制 Execution:
    - Closed-loop
innovation: 执行框架在规划器提出动作后处理几何适配、执行前检查与执行后验证。
added: 2026-12-16
title: "ANCHOR: An Executive Runtime Harness for Zero-Shot Vision-Language
  Navigation and Mobile Manipulation"
date: 2026-12-02
authors: Aathman Tharmasanthiran, Robin M. A. Eshraghi, Jayanth Srinivasa,
  Akshay Jajoo, Upinder Kaur
notes: 把规划错误和执行错误分开记录。对照论文图 2，在每一步保存原提案、实际动作和执行后观测，便于追踪运行时修正。
ideas: 到达率与路线一致性可能反向变化。复现时在同一组指令上同时报告 SR 和 nDTW，检查是否靠抄近路到达。
---
