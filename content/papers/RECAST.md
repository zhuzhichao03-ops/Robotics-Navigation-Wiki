---
id: RECAST
type: Paper
route: 语义空间导航
status: abstract
source: https://arxiv.org/abs/2609.32595
title: "RECAST: Recasting Vision-Language Semantics into an Actionable Cost Map
  for Robot Navigation"
authors: Incheol Cho, Jintae Park, Jinkyu Kim, Jungbeom Lee, Jaegul Choo, Seokha Moon
date: 2026-09-26
tags:
  空间表达 Spatial Representation:
    - Semantic Cost Map
  VLM 职责 VLM Role:
    - Traversability Reasoning
    - Risk Reasoning
innovation: 从前视图和指令判断地面、风险物、朝向与间隙，将判断投影到统一代价图中引导轨迹解码。
added: 2026-12-16
input: 前视图、用户指令
notes: 沿着语义判断、像素定位、代价投影和轨迹解码追踪误差。正确识别障碍却投影到错误位置时，轨迹仍会偏移。
ideas: 固定场景只修改通行偏好，检查代价图变化是否落在正确区域，以及解码轨迹是否随之改变。
---
