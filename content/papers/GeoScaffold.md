---
id: GeoScaffold
type: Paper
route: 视觉语言导航
status: abstract
source: https://arxiv.org/abs/2610.02697
tags:
  导航任务 Navigation Task:
    - VLN
  空间表达 Spatial Representation:
    - Implicit Feature
innovation: 训练时从深度轨迹学习紧凑表示并冻结编码器，以几何查询令牌监督导航策略。
added: 2026-12-16
title: "GeoScaffold: Learning Compact Geometric Latents via Reconstruction for
  Efficient Vision-Language Navigation"
authors: Yixuan Jiang, Wentong Li, An Liu, Zihao Xin, Fulin Tang, Cong Leng,
  Yang Gao, Jian Cheng
date: 2026-10-02
notes: 把训练时的几何监督与部署时的传感器需求分开标注。重点追踪查询令牌的监督目标，以及部署时保留的网络分支。
ideas: 固定推理输入和计算量，比较无几何监督、显式深度和潜变量监督在楼梯与窄门上的误差。
---
