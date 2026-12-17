---
id: RoAM
type: Paper
route: 语义空间导航
status: unverified
source: https://arxiv.org/abs/2611.25215
tags:
  空间表达 Spatial Representation:
    - Risk Map
  VLM 职责 VLM Role:
    - Risk Reasoning
  应用场景 Environment:
    - Outdoor
  训练方式 Training Paradigm:
    - RL
innovation: ROAM 由视觉语言模型给出语义标签和导航代价，开放词汇分割生成稠密风险图，供强化学习局部导航与运动策略使用。
added: 2026-12-16
title: Bridging vision-language reasoning and learned control for legged
  navigation in the wild
authors: Takahiro Miki, Robin Schmid, Manthan Patel, Turcan Tuna, Julia Richter,
  Julian Nubert, Joonho Lee, Matthias Müller, Marco Hutter
date: 2026-11-18
project: https://roam-hiking.github.io/
github: https://github.com/leggedrobotics/roam
notes: 当前按足式户外导航与风险地图主题关联 ROAM（Robust Open-world Autonomous Mobility）。原占位名 RoAM
  与该项目的对应关系仍待确认。
ideas: 与 [[CATNAV]] 对比时分开测语义更新、分割刷新与动作控制频率，观察语义过期是否造成局部策略误判。
---
