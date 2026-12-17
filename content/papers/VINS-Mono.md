---
title: "VINS-Mono: A Robust and Versatile Monocular Visual-Inertial State Estimator"
source: https://arxiv.org/abs/1708.03852
authors: Tong Qin, Peiliang Li, Shaojie Shen
date: 2017-08-13
id: VINS-Mono
problem: 单目视觉缺少直接尺度，怎样融合惯性数据维持连续定位？
innovation: 紧耦合单目视觉与惯性约束，处理初始化、状态优化和失效恢复。
input: 单目图像与惯性测量
output: 带尺度的运动状态
ideas: 对比静止启动与充分激励启动，记录尺度收敛时间和恢复误差。
type: Paper
status: abstract
added: 2026-12-17
route: 传统几何导航
tags:
  定位与建图 Localization and Mapping:
    - VIO
  感知输入 Sensor Modality:
    - Monocular RGB
    - IMU
links:
  - target: Visual SLAM
    relation: related_to
    reference: https://arxiv.org/abs/1708.03852
    description: 主题对读 · 单目视觉缺少直接尺度，怎样融合惯性数据维持连续定位？
    verification_status: unverified
---
