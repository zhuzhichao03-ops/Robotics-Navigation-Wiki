---
id: Qwen-RobotNav
type: Paper
route: 视觉语言导航
status: abstract
source: https://arxiv.org/abs/2606.18112
tags:
  记忆机制 Memory:
    - Visual History
  系统架构 Architecture:
    - Agentic
innovation: 通过任务模式与可调观测参数控制导航行为、视觉历史预算和不同摄像头的权重。
added: 2026-12-16
title: "Qwen-RobotNav Technical Report: A Scalable Navigation Model Designed for
  an Agentic Navigation System"
authors: Jiazhao Zhang, Gengze Zhou, Hale Yin, Yiyang Huang, Zixing Lei, Qihang
  Peng, Haoqi Yuan, Jie Zhang, Xudong Guo, Xiaoyue Chen, An Yang, Fei Huang,
  Junyang Lin, Dayiheng Liu, Jingren Zhou, Zhuoyuan Yu, Jingyang Fan, Zhixuan
  Liang, Pei Lin, Ye Wang, Anzhe Chen, Kun Yan, Xiao Xu, Jiahao Li, Lulu Hu,
  Minying Zhang, Shurui Li, Wenhu Xiao, Shuai Bai, Xuancheng Ren, Chenxu Lv,
  Chenfei Wu, Xiong-Hui Chen
date: 2026-06-16
notes: 把历史长度和每帧令牌数作为两个独立变量。固定总预算时，长程回访需要保留早期地标，近场避障更依赖当前细节。
ideas: 比较等预算下均匀采样与按相机分配权重的效果，记录延迟和错过转弯的比例。
---
