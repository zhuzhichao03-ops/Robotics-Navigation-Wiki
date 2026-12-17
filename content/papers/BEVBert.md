---
title: "BEVBert: Multimodal Map Pre-training for Language-guided Navigation"
source: https://arxiv.org/abs/2212.04385
authors: Dong An, Yuankai Qi, Yangguang Li, Yan Huang, Liang Wang, Tieniu Tan, Jing Shao
date: 2022-12-08
id: BEVBert
problem: 多次观察同一区域会重复记录目标，如何得到一致的空间表示？
innovation: 局部鸟瞰图聚合重复观测，全局拓扑图保留路线依赖，并在混合地图上预训练。
input: 全景观测、空间关系与语言
output: 用于动作选择的多模态地图特征
ideas: 扰动相机位姿，观察局部投影误差是否改变全局节点排序。
type: Paper
status: abstract
added: 2026-12-17
route: 视觉语言导航
tags:
  导航任务 Navigation Task:
    - VLN
  空间表达 Spatial Representation:
    - BEV
    - Topological Map
  训练方式 Training Paradigm:
    - Pretraining
links:
  - target: BEV
    relation: related_to
    reference: https://arxiv.org/abs/2212.04385
    description: 主题对读 · 多次观察同一区域会重复记录目标，如何得到一致的空间表示？
    verification_status: unverified
---
