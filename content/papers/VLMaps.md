---
id: VLMaps
type: Paper
route: 语义空间导航
title: Visual Language Maps for Robot Navigation
authors: Chenguang Huang, Oier Mees, Andy Zeng, Wolfram Burgard
date: 2022-10-11
source: https://arxiv.org/abs/2210.05714
status: abstract
innovation: 把视觉语言特征融合到空间地图中，使自然语言能够检索目标位置。
links:
  - target: Semantic Mapping
    relation: related_to
    description: 把视觉语言特征融合到空间地图中，使自然语言能够检索目标位置。
    reference: https://arxiv.org/abs/2210.05714
    verification_status: abstract
tags:
  空间表达 Spatial Representation:
    - Semantic Map
  目标来源 Goal Source:
    - Language Goal
added: 2026-12-16
notes: 语义检索给出可能的目标区域。执行时还需从物体所在栅格构造可通行的接近位姿，并考虑最终朝向。
ideas: 用同义词、相似物体和相对位置描述分别查询，分离检索误差与到达误差。
---
