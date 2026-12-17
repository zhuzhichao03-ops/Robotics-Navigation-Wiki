---
title: "Room-Across-Room: Multilingual Vision-and-Language Navigation with Dense
  Spatiotemporal Grounding"
source: https://arxiv.org/abs/2010.07954
authors: Alexander Ku, Peter Anderson, Roma Patel, Eugene Ie, Jason Baldridge
date: 2020-10-15
id: RxR
problem: 如何知道多语言指令中的某个词对应路线的哪个时刻？
innovation: 把多语言路线描述与带时间的运动轨迹密集对齐，支持细粒度语言定位研究。
input: 不同语言的指令与室内路线
output: 时空对齐的导航数据
ideas: 按语言和路径长度分层统计，检查长描述是否被截断。
type: Paper
status: abstract
added: 2026-12-17
route: 视觉语言导航
tags:
  导航任务 Navigation Task:
    - VLN
  目标来源 Goal Source:
    - Language Goal
  应用场景 Environment:
    - Indoor
links:
  - target: R2R
    relation: related_to
    reference: https://arxiv.org/abs/2010.07954
    description: 主题对读 · 如何知道多语言指令中的某个词对应路线的哪个时刻？
    verification_status: unverified
---
