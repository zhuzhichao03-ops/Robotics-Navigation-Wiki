---
id: NavGPT
type: Paper
route: 视觉语言导航
status: abstract
source: https://arxiv.org/abs/2305.16986
tags:
  导航任务 Navigation Task:
    - VLN
  目标来源 Goal Source:
    - Language Goal
  任务适应 Adaptation:
    - Zero-shot
innovation: 把观测与导航历史转写为文本，由大语言模型显式推理并选择下一步。
added: 2026-12-16
title: "NavGPT: Explicit Reasoning in Vision-and-Language Navigation with Large
  Language Models"
authors: Gengze Zhou, Yicong Hong, Qi Wu
date: 2023-05-26
notes: 与 NavGPT-2 对读时先画出视觉信息到语言推理的接口。自然语言描述可能漏掉门的相对位置或相邻路口差异。
ideas: 用人工描述替换自动描述，再固定候选动作集合，区分描述遗漏和规划器选择错误。
---
