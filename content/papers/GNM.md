---
id: GNM
type: Paper
route: 学习式视觉导航
status: abstract
source: https://arxiv.org/abs/2210.03370
title: "GNM: A General Navigation Model to Drive Any Robot"
authors: Dhruv Shah, Ajay Sridhar, Arjun Bhorkar, Noriaki Hirose, Sergey Levine
date: 2022-10-07
tags:
  路径生成 Path Generation:
    - Learning-based
  机器人本体 Embodiment:
    - Cross-embodiment
innovation: 合并多种结构相似机器人的导航数据，学习共享的目标条件策略。
added: 2026-12-16
notes: 跨平台共享数据时先核对动作尺度、相机安装高度与预测时域。相似的图像变化在不同尺寸底盘上可能对应不同位移。
ideas: 按机器人平台留一验证，对比同平台新场景和新平台同场景，区分场景迁移与本体迁移。
---
