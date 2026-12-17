---
title: "Code as Policies: Language Model Programs for Embodied Control"
source: https://arxiv.org/abs/2209.07753
authors: Jacky Liang, Wenlong Huang, Fei Xia, Peng Xu, Karol Hausman, Brian
  Ichter, Pete Florence, Andy Zeng
date: 2022-09-16
id: Code-as-Policies
problem: 语言模型怎样将抽象指令变成可以执行的机器人控制逻辑？
innovation: 生成组合感知与控制接口的程序，用逻辑分支和反馈表达策略。
input: 语言命令和机器人接口定义
output: 控制程序与航点逻辑
ideas: 迁移到导航时用仿真白名单接口验证调用参数和终止条件，隔离真实执行器。
type: Paper
status: abstract
added: 2026-12-17
route: Agentic Navigation
tags:
  目标来源 Goal Source:
    - Language Goal
  VLM 职责 VLM Role:
    - Tool Calling
links:
  - target: Tool Calling
    relation: related_to
    reference: https://arxiv.org/abs/2209.07753
    description: 主题对读 · 语言模型怎样将抽象指令变成可以执行的机器人控制逻辑？
    verification_status: unverified
---
