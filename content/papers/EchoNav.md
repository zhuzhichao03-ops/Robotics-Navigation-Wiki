---
id: EchoNav
type: Paper
route: 语义空间导航
title: "EchoNav: Evidential BEV Completion from Historical Observations for
  Visual Navigation"
authors: Diwen Liu, Yiyang Shao, Borui Wang, Chi Zhang, Yunhui Liu
date: 2026-10-20
source: https://arxiv.org/abs/2610.27616
status: abstract
innovation: 用短 RGB 序列补全当前坐标系的局部占据图，区分自由区域与证据不足区域。
links:
  - target: BEV
    relation: related_to
    description: 用短 RGB 序列补全当前坐标系的局部占据图，区分自由区域与证据不足区域。
    reference: https://arxiv.org/abs/2610.27616
    verification_status: abstract
tags:
  空间表达 Spatial Representation:
    - BEV
    - Occupancy Map
  记忆机制 Memory:
    - Visual History
added: 2026-12-16
input: 短 RGB 序列
notes: 历史证据用于补齐当前鸟瞰图。注意区分曾经可见、当前可见以及从未观测三个状态，尤其是遮挡后重新出现的区域。
ideas: 用行人突然进入已有自由区域的序列，检查历史证据被新观测覆盖需要多少帧。
---
