---
id: NaVid
type: Paper
route: 视觉语言导航
title: "NaVid: Video-based VLM Plans the Next Step for Vision-and-Language Navigation"
authors: Jiazhao Zhang, Kunyu Wang, Rongtao Xu, Gengze Zhou, Yicong Hong,
  Xiaomeng Fang, Qi Wu, Zhizheng Zhang, He Wang
date: 2024-02-24
source: https://arxiv.org/abs/2402.15852
status: abstract
innovation: 从视频和语言指令推断下一步导航动作。
links:
  - target: VLM
    relation: related_to
    description: 从视频和语言指令推断下一步导航动作。
    reference: https://arxiv.org/abs/2402.15852
    verification_status: abstract
tags:
  导航任务 Navigation Task:
    - VLN
  记忆机制 Memory:
    - Visual History
  目标来源 Goal Source:
    - Language Goal
added: 2026-12-16
notes: 视频提供运动方向和经过地标的顺序。评估时应区分历史帧带来的时序线索与单纯增加可见区域的收益。
ideas: 在固定帧数下打乱顺序或改变采样频率，比较转弯与停止判断的错误分布。
---
