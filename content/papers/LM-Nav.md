---
id: LM-Nav
type: Paper
route: 视觉语言导航
title: "LM-Nav: Robotic Navigation with Large Pre-Trained Models of Language,
  Vision, and Action"
authors: Dhruv Shah, Blazej Osinski, Brian Ichter, Sergey Levine
date: 2022-07-10
source: https://arxiv.org/abs/2207.04429
status: abstract
innovation: 组合语言、视觉和动作预训练模型执行语言指令。
links:
  - target: VLN
    relation: related_to
    description: 组合语言、视觉和动作预训练模型执行语言指令。
    reference: https://arxiv.org/abs/2207.04429
    verification_status: abstract
tags:
  目标来源 Goal Source:
    - Language Goal
  训练方式 Training Paradigm:
    - Pretraining
added: 2026-12-16
notes: 沿着地标提取、视觉定位和路段执行三个阶段排查错误。语言模型提取的地标需要能在实际观测中区分。
ideas: 把重复地标替换为唯一标志，判断失败源于语义歧义、匹配错误还是局部策略。
---
