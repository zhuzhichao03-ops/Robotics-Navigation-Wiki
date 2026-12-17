---
title: "NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis"
source: https://arxiv.org/abs/2003.08934
authors: Ben Mildenhall, Pratul P. Srinivasan, Matthew Tancik, Jonathan T.
  Barron, Ravi Ramamoorthi, Ren Ng
date: 2020-03-19
id: NeRF
problem: 如何从少量已知视角合成新位置的图像？
innovation: 以连续辐射场表示空间密度和视角相关颜色，通过体渲染生成新视图。
input: 已知相机位姿的场景图像
output: 新视角渲染结果
ideas: 此处用于视角预测方法对照。渲染准确并不能证明相机位置可通行。
type: Paper
status: abstract
added: 2026-12-17
route: 预测式导航
tags:
  空间表达 Spatial Representation:
    - Implicit Feature
links:
  - target: Future Observation Prediction
    relation: related_to
    reference: https://arxiv.org/abs/2003.08934
    description: 主题对读 · 如何从少量已知视角合成新位置的图像？
    verification_status: unverified
---
