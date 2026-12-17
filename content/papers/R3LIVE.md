---
title: "R3LIVE: A Robust, Real-time, RGB-colored, LiDAR-Inertial-Visual
  tightly-coupled state Estimation and mapping package"
source: https://arxiv.org/abs/2109.07982
authors: Jiarong Lin, Fu Zhang
date: 2021-09-10
id: R3LIVE
problem: 机器人能否一边估计运动，一边建立具有真实颜色的三维地图？
innovation: 融合激光、惯性和视觉测量，用几何和光度信息更新运动状态与彩色地图。
input: 同步点云、惯性和图像数据
output: 运动状态与彩色三维点云
ideas: 单独评估几何漂移和颜色重影，区分定位问题与相机外参问题。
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
  空间表达 Spatial Representation:
    - Point Cloud
links:
  - target: FAST-LIO2
    relation: related_to
    reference: https://arxiv.org/abs/2109.07982
    description: 主题对读 · 机器人能否一边估计运动，一边建立具有真实颜色的三维地图？
    verification_status: unverified
---
