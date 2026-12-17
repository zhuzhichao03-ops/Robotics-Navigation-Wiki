---
title: "LVI-SAM: Tightly-coupled Lidar-Visual-Inertial Odometry via Smoothing
  and Mapping"
source: https://arxiv.org/abs/2104.10831
authors: Tixiao Shan, Brendan Englot, Carlo Ratti, Daniela Rus
date: 2021-04-22
id: LVI-SAM
problem: 视觉或激光单独退化时，另一种测量能否提供约束？
innovation: 结合视觉惯性与激光惯性估计，在平滑与建图框架下协调多传感器状态。
input: 图像、点云和惯性测量
output: 位姿及环境地图
ideas: 分别制造弱纹理与几何退化，评估不同传感器的失效互补性。
type: Paper
status: abstract
added: 2026-12-17
route: 传统几何导航
tags:
  感知输入 Sensor Modality:
    - LiDAR
    - IMU
  定位与建图 Localization and Mapping:
    - Multi-sensor Fusion
links:
  - target: LIO-SAM
    relation: related_to
    reference: https://arxiv.org/abs/2104.10831
    description: 主题对读 · 视觉或激光单独退化时，另一种测量能否提供约束？
    verification_status: unverified
---
