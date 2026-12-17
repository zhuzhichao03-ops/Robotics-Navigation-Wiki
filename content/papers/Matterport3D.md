---
title: "Matterport3D: Learning from RGB-D Data in Indoor Environments"
source: https://arxiv.org/abs/1709.06158
authors: Angel Chang, Angela Dai, Thomas Funkhouser, Maciej Halber, Matthias
  Nießner, Manolis Savva, Shuran Song, Andy Zeng, Yinda Zhang
date: 2017-09-18
id: Matterport3D
problem: 室内三维理解与导航需要可复用的真实建筑数据。
innovation: 组织建筑尺度扫描、全景 RGB-D 视图及几何标注，为多视角空间理解提供数据。
input: 建筑内部多视点采集
output: 带空间对齐的室内场景数据
ideas: 按建筑划分训练测试集，避免同一房间的邻近视点泄漏。
type: Paper
status: abstract
added: 2026-12-17
route: 传统几何导航
tags:
  感知输入 Sensor Modality:
    - RGB-D
  应用场景 Environment:
    - Indoor
links:
  - target: Habitat
    relation: related_to
    reference: https://arxiv.org/abs/1709.06158
    description: 主题对读 · 室内三维理解与导航需要可复用的真实建筑数据。
    verification_status: unverified
---
