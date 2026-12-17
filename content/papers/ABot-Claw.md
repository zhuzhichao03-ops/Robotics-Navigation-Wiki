---
id: ABot-Claw
type: Paper
route: Agentic Navigation
status: abstract
source: https://arxiv.org/abs/2604.10096
title: "ABot-Claw: A Foundation for Persistent, Cooperative, and Self-Evolving
  Robotic Agents"
authors: Dongjie Huo, Haoyun Liu, Guoqing Liu, Dekang Qi, Zhiming Sun, Maoguo
  Gao, Jianxin He, Yandan Yang, Xinyuan Chang, Feng Xiong, Xing Wei, Zhiheng Ma,
  Mu Xu
date: 2026-04-11
tags:
  系统架构 Architecture:
    - Agentic
  记忆机制 Memory:
    - Persistent Memory
  执行机制 Execution:
    - Critic-guided
    - Replanning
    - Closed-loop
innovation: 统一异构机器人接口，利用视觉记忆保存上下文，并用评价模型判断进度和触发重规划。
added: 2026-12-16
notes: 将任务进度判定、动作修正和重规划分别记录。多机协作中要保留观测来源和时间，避免把另一台机器的旧记忆当成当前事实。
ideas: 固定执行器，分别关闭跨机记忆与评价器，对比重复搜索和错误恢复次数。
---
