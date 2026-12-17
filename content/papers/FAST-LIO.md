---
title: "FAST-LIO: A Fast, Robust LiDAR-inertial Odometry Package by
  Tightly-Coupled Iterated Kalman Filter"
source: https://arxiv.org/abs/2010.08196
authors: Wei Xu, Fu Zhang
date: 2020-10-16
id: FAST-LIO
problem: 大量激光测量进入滤波器时，如何降低状态更新的计算开销？
innovation: 采用紧耦合迭代卡尔曼滤波，将激光和惯性观测融合并改进增益计算。
input: 激光测量与 IMU
output: 实时里程计状态
ideas: 固定点云与硬件后对照 FAST-LIO2 的直接配准和地图更新，不能只比较总帧率。
type: Paper
status: abstract
added: 2026-12-17
route: 传统几何导航
tags:
  定位与建图 Localization and Mapping:
    - LIO
  感知输入 Sensor Modality:
    - LiDAR
    - IMU
links:
  - target: FAST-LIO2
    relation: related_to
    reference: https://arxiv.org/abs/2010.08196
    description: 主题对读 · 大量激光测量进入滤波器时，如何降低状态更新的计算开销？
    verification_status: unverified
---
