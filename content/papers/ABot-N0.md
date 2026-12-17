---
id: ABot-N0
type: Paper
route: 视觉语言导航
status: abstract
source: https://arxiv.org/abs/2602.11598
title: "ABot-N0: Technical Report on the VLA Foundation Model for Versatile
  Embodied Navigation"
authors: Zedong Chu, Shichao Xie, Xiaolong Wu, Yanfen Shen, Minghua Luo, Zhengbo
  Wang, Fei Liu, Xiaoxu Leng, Junjun Hu, Mingyang Yin, Jia Lu, Yingnan Guo, Kai
  Yang, Jiawei Han, Xu Chen, Yanqing Zhu, Yuxiang Zhao, Xin Liu, Yirong Yang, Ye
  He, Jiahang Wang, Yang Cai, Tianlin Zhang, Li Gao, Liu Liu, Mingchao Sun, Fan
  Jiang, Chiyu Wang, Zhicheng Liu, Hongyu Pan, Honglin Han, Zhining Gu, Kuan
  Yang, Jianfang Zhang, Di Jing, Zihao Guan, Wei Guo, Guoqing Liu, Di Yang,
  Xiangpo Yang, Menglin Yang, Hongguang Xing, Weiguo Li, Mu Xu
date: 2026-02-12
tags:
  系统架构 Architecture:
    - Hierarchical
  路径生成 Path Generation:
    - Flow Matching
  导航任务 Navigation Task:
    - PointNav
    - ObjectNav
    - VLN
    - POINav
    - Person-Following
innovation: 语言模型负责高层语义推理，动作专家通过流匹配生成连续轨迹，统一五类目标。
added: 2026-12-16
architecture: 认知模块 + 动作专家
scale: 16.9M 专家轨迹，5.0M 推理样本
path: Flow Matching
output: 连续轨迹
notes: 按目标类型检查认知模块向动作专家传递的条件。语言理解正确但轨迹不可行时，应先检查动作条件与本体约束。
ideas: 固定起终点并改变目标表达方式，测量轨迹一致性；再固定语义条件改变底盘运动约束。
---
