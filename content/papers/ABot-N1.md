---
id: ABot-N1
type: Paper
route: 视觉语言导航
status: abstract
source: https://arxiv.org/abs/2607.10383
title: "ABot-N1: Toward a General Visual Language Navigation Foundation Model"
authors: Ruiyan Gong, Yingnan Guo, Junjun Hu, Jintao Kong, Xiaoxu Leng, Tianlun
  Li, Weize Li, Fei Liu, Zhicheng Liu, Jia Lu, Minghua Luo, Chenlin Ming, Yanfen
  Shen, Jiyue Tao, Zhengbo Wang, Mingyang Yin, Minqi Gu, Zihao Guan, Wei Guo,
  Guoqing Liu, Huachong Pang, Menglin Yang, Zeqian Ye, Xiaoxiao Geng, Zhining
  Gu, Honglin Han, Di Jing, Hongyu Pan, Mingchao Sun, Kuan Yang, Jianfang Zhang,
  Yanghong Chen, Ye He, Wei Mei, Jiahao Shi, Xiangpo Yang, Yanqing Zhu, Zedong
  Chu, Xiaolong Wu, Mu Xu
date: 2026-07-11
tags:
  系统架构 Architecture:
    - Hierarchical
    - Slow-Fast
  局部子目标:
    - Pixel Goal
  VLM 职责 VLM Role:
    - Pixel Goal Generation
  导航任务 Navigation Task:
    - VLN
    - PointNav
    - ObjectNav
    - POINav
    - Person-Following
innovation: 慢速视觉语言推理器生成像素目标，快速动作专家结合语言和图像锚点执行任务。
added: 2026-12-16
architecture: 慢速推理器 + 快速动作专家
output: 中间表示为像素目标
problem: 端到端黑箱策略的坐标漂移与长尾语义问题
notes: 像素锚点把高层决策变成可视化中间量，但同一像素射线不能唯一确定距离。可把锚点叠加在相机图像上逐帧检查。
ideas: 用理想像素目标替换模型输出，比较慢速目标更新时的跟踪误差与终点成功率。
---
