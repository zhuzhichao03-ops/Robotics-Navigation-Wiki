---
title: History Aware Multimodal Transformer for Vision-and-Language Navigation
source: https://arxiv.org/abs/2110.13309
authors: Shizhe Chen, Pierre-Louis Guhur, Cordelia Schmid, Ivan Laptev
date: 2021-10-25
id: HAMT
problem: 长指令走到一半时，如何记住此前经过的地标？
innovation: 分层编码历史全景与时间信息，使当前动作选择能够检索长程视觉历史。
input: 当前视野、历史全景与指令
output: 下一步导航决策
ideas: 保持总帧数不变，比较均匀采样和按路口保存历史的重复访问率。
type: Paper
status: abstract
added: 2026-12-17
route: 视觉语言导航
tags:
  导航任务 Navigation Task:
    - VLN
  路径生成 Path Generation:
    - Transformer
  记忆机制 Memory:
    - Visual History
links:
  - target: StreamVLN
    relation: related_to
    reference: https://arxiv.org/abs/2110.13309
    description: 主题对读 · 长指令走到一半时，如何记住此前经过的地标？
    verification_status: unverified
---
