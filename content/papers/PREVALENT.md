---
title: Towards Learning a Generic Agent for Vision-and-Language Navigation via
  Pre-training
source: https://arxiv.org/abs/2002.10638
authors: Weituo Hao, Chunyuan Li, Xiujun Li, Lawrence Carin, Jianfeng Gao
date: 2020-02-25
id: PREVALENT
problem: 如何把不同导航任务共享的视觉语言对应关系迁移到新任务？
innovation: 先学习视觉、语言与行动之间的对应关系，再面向具体任务微调。
input: 视觉观测与语言指令
output: 可迁移的多模态表征
ideas: 对比同等数据量下冻结骨干和全量微调，避免把数据规模误当结构收益。
type: Paper
status: abstract
added: 2026-12-17
route: 视觉语言导航
tags:
  导航任务 Navigation Task:
    - VLN
  训练方式 Training Paradigm:
    - Pretraining
links:
  - target: VLN
    relation: related_to
    reference: https://arxiv.org/abs/2002.10638
    description: 主题对读 · 如何把不同导航任务共享的视觉语言对应关系迁移到新任务？
    verification_status: unverified
---
