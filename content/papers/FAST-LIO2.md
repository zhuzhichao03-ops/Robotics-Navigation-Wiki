---
id: FAST-LIO2
type: Paper
route: 传统几何导航
title: "FAST-LIO2: Fast Direct LiDAR-inertial Odometry"
authors: Wei Xu, Yixi Cai, Dongjiao He, Jiarong Lin, Fu Zhang
date: 2021-07-14
source: https://arxiv.org/abs/2107.06829
status: abstract
innovation: 直接将激光点与地图配准，融合惯性测量估计运动。
links:
  - target: LiDAR
    relation: related_to
    description: 直接将激光点与地图配准，融合惯性测量估计运动。
    reference: https://arxiv.org/abs/2107.06829
    verification_status: abstract
tags:
  定位与建图 Localization and Mapping:
    - LIO
  感知输入 Sensor Modality:
    - LiDAR
    - IMU
  空间表达 Spatial Representation:
    - Point Cloud
added: 2026-12-16
notes: 重点看点云配准使用的地图如何随运动更新。直接配准减少了对人工几何特征提取的依赖，时间同步仍应单独检查。
ideas: 在走廊与快速转身两类片段分别注入时间偏差，观察位姿漂移和点云重影。
---
