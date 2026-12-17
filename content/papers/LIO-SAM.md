---
id: LIO-SAM
type: Paper
route: 传统几何导航
title: "LIO-SAM: Tightly-coupled Lidar Inertial Odometry via Smoothing and Mapping"
authors: Tixiao Shan, Brendan Englot, Drew Meyers, Wei Wang, Carlo Ratti, Daniela Rus
date: 2020-07-01
source: https://arxiv.org/abs/2007.00258
status: abstract
innovation: 利用因子图平滑和建图实现激光雷达与惯性测量的紧耦合。
links:
  - target: SLAM
    relation: related_to
    description: 利用因子图平滑和建图实现激光雷达与惯性测量的紧耦合。
    reference: https://arxiv.org/abs/2007.00258
    verification_status: abstract
tags:
  定位与建图 Localization and Mapping:
    - LIO
  感知输入 Sensor Modality:
    - LiDAR
    - IMU
added: 2026-12-16
notes: 将局部里程计约束和全局修正分开理解。局部轨迹平滑并不保证长期地图一致，单次回环也可能引入错误约束。
ideas: 复用同一段数据，比较有无回环时的闭合误差、局部跳变和优化耗时。
---
