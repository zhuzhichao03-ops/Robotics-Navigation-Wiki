---
id: SG-Nav
type: Paper
route: 语义空间导航
title: "SG-Nav: Online 3D Scene Graph Prompting for LLM-based Zero-shot Object
  Navigation"
authors: Hang Yin, Xiuwei Xu, Zhenyu Wu, Jie Zhou, Jiwen Lu
date: 2024-10-10
source: https://arxiv.org/abs/2410.08189
status: abstract
innovation: 在线构建三维场景图，通过语言模型推理物体位置。
links:
  - target: Spatial Memory
    relation: related_to
    description: 在线构建三维场景图，通过语言模型推理物体位置。
    reference: https://arxiv.org/abs/2410.08189
    verification_status: abstract
tags:
  空间表达 Spatial Representation:
    - Scene Graph
  导航任务 Navigation Task:
    - ObjectNav
  任务适应 Adaptation:
    - Zero-shot
added: 2026-12-16
notes: 场景图将物体关系变成搜索线索。要留意同一物体多次观测被创建为多个节点时，推理是否重复计入证据。
ideas: 对图注入漏检、重复节点和错误房间归属，比较搜索距离与目标发现率。
---
