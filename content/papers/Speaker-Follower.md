---
title: Speaker-Follower Models for Vision-and-Language Navigation
source: https://arxiv.org/abs/1806.02724
authors: Daniel Fried, Ronghang Hu, Volkan Cirik, Anna Rohrbach, Jacob Andreas,
  Louis-Philippe Morency, Taylor Berg-Kirkpatrick, Kate Saenko, Dan Klein,
  Trevor Darrell
date: 2018-06-07
id: Speaker-Follower
problem: 配对指令太少，而且同一指令可能对应多条路线。
innovation: 说话者模型为路线生成描述，并从反方向检查候选路线能否解释原指令。
input: 路线与指令
output: 候选路线的对应性评分
ideas: 分别关闭合成指令和候选重排，识别收益来自数据还是推理。
type: Paper
status: abstract
added: 2026-12-17
route: 视觉语言导航
tags:
  导航任务 Navigation Task:
    - VLN
  目标来源 Goal Source:
    - Language Goal
links:
  - target: R2R
    relation: related_to
    reference: https://arxiv.org/abs/1806.02724
    description: 主题对读 · 配对指令太少，而且同一指令可能对应多条路线。
    verification_status: unverified
---
