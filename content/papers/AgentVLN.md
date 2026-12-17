---
id: AgentVLN
type: Paper
route: Agentic Navigation
title: "AgentVLN: Towards Agentic Vision-and-Language Navigation"
authors: Zihao Xin, Wentong Li, Yixuan Jiang, Ziyuan Huang, Bin Wang, Piji Li,
  Jianke Zhu, Jie Qin, Shengjun Huang
date: 2026-03-18
source: https://arxiv.org/abs/2603.17670
status: abstract
innovation: 以视觉语言模型承担高层推理，将其与执行分离。
links:
  - target: VLM
    relation: related_to
    description: 以视觉语言模型承担高层推理，将其与执行分离。
    reference: https://arxiv.org/abs/2603.17670
    verification_status: abstract
tags:
  系统架构 Architecture:
    - Agentic
    - Hierarchical
  导航任务 Navigation Task:
    - VLN
added: 2026-12-16
notes: 将一次高层决策与多次底层控制区分开。边缘部署时，平均推理时长无法说明观测到控制之间最坏情况下的等待。
ideas: 注入不同程度的通信抖动，记录旧指令继续执行的时间与错过路口的次数。
---
