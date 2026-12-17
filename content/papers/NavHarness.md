---
id: NavHarness
type: Paper
route: Agentic Navigation
status: abstract
source: https://arxiv.org/abs/2609.34276
title: "NavHarness: Towards Lifelong Embodied Navigation"
authors: Xunyi Zhao, Jian Zhou, Sihao Lin, Gengze Zhou, Zerui Li, Xinyu Yan,
  Jiajun Liu, Anton van den Hengel, Qi Wu
date: 2026-09-28
tags:
  系统架构 Architecture:
    - Harness
    - Agentic
  训练方式 Training Paradigm:
    - Training-free Integration
  记忆机制 Memory:
    - Map Memory
  执行机制 Execution:
    - Closed-loop
innovation: 在连续任务中用观测核对地图和历史搜索记录，纠正过时记忆。
added: 2026-12-16
notes: 多轮任务中的记忆修正比单次读取更值得跟踪。记录地图、任务历史和当前观测相互矛盾时采用了哪条证据。
ideas: 在两次任务间移动目标，比较清空记忆、只读记忆和允许写回时的首次发现耗时。
---
