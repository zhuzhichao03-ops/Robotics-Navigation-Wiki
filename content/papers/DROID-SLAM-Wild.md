---
title: DROID-SLAM in the Wild
source: https://arxiv.org/abs/2603.19076
authors: Moyang Li, Zihan Zhu, Marc Pollefeys, Daniel Barath
date: 2026-03-19
id: DROID-SLAM-Wild
problem: 运动物体如何干扰相机位姿与几何估计？
innovation: 通过可微的不确定性感知束调整降低动态环境中不可靠观测的影响。
input: 连续 RGB 图像
output: 相机位姿与场景几何
ideas: 保持相机路径一致，改变移动物体遮挡比例，观察关键帧跟踪失败位置。
type: Paper
status: abstract
added: 2026-12-17
route: 传统几何导航
tags:
  定位与建图 Localization and Mapping:
    - Visual SLAM
  应用场景 Environment:
    - Dynamic
  导航约束 Navigation Constraints:
    - Uncertainty-aware
links:
  - target: SLAM
    relation: related_to
    reference: https://arxiv.org/abs/2603.19076
    description: 主题对读 · 运动物体如何干扰相机位姿与几何估计？
    verification_status: unverified
---
