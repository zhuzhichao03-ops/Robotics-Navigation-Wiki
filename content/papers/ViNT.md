---
id: ViNT
type: Paper
route: 学习式视觉导航
status: abstract
source: https://arxiv.org/abs/2306.14846
title: "ViNT: A Foundation Model for Visual Navigation"
authors: Dhruv Shah, Ajay Sridhar, Nitish Dashora, Kyle Stachowicz, Kevin Black,
  Noriaki Hirose, Sergey Levine
date: 2023-06-26
tags:
  路径生成 Path Generation:
    - Transformer
    - Learning-based
  训练方式 Training Paradigm:
    - Pretraining
innovation: 通过统一到达目标的训练任务与 Transformer 架构迁移视觉导航经验。
added: 2026-12-16
notes: 把通用到达目标的预训练目标与下游任务适配分开。与 GNM 对比时需控制可用训练数据与相机历史。
ideas: 固定适配样本数，比较冻结特征、训练输出层和全量微调在未见环境中的差距。
---
