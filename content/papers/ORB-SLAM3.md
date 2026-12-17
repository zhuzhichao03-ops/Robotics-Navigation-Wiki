---
id: ORB-SLAM3
type: Paper
route: 传统几何导航
title: "ORB-SLAM3: An Accurate Open-Source Library for Visual, Visual-Inertial
  and Multi-Map SLAM"
authors: Carlos Campos, Richard Elvira, Juan J. Gómez Rodríguez, José M. M.
  Montiel, Juan D. Tardós
date: 2020-07-23
source: https://arxiv.org/abs/2007.11898
status: abstract
innovation: 在同一系统中支持视觉、视觉惯性定位与多地图管理。
links:
  - target: SLAM
    relation: related_to
    description: 在同一系统中支持视觉、视觉惯性定位与多地图管理。
    reference: https://arxiv.org/abs/2007.11898
    verification_status: abstract
tags:
  定位与建图 Localization and Mapping:
    - Visual SLAM
    - VIO
added: 2026-12-16
notes: 多地图管理适合研究跟踪中断后的恢复。要分清恢复当前位姿与把两张局部地图对齐这两个结果。
ideas: 构造遮挡后回到旧地点的序列，分别统计恢复时间、误匹配与地图合并后的尺度偏差。
---
