---
{
  "id": "arXiv-2612.35640",
  "type": "Paper",
  "title": "Reactive Control for Discrete Action Vision-Language Navigation: Bridging CoT-VLN Planners and Safe Execution",
  "source": "https://arxiv.org/abs/2612.35640",
  "route": "视觉语言导航",
  "status": "unverified",
  "added": "2026-12-23",
  "tags": {},
  "innovation": "分层架构，在冻结的VLM规划器FantasyVLN与Habitat模拟器之间插入学习到的低层控制器",
  "input": "控制器每步接收深度观测和VLM命令，并包含4维命令独热向量和3维本体感知向量，融合为135维表示",
  "output": "控制器决定执行、覆盖或保持位置，actor头输出5动作空间的对数几率",
  "limits": "消融显示碰撞惩罚和接近塑形奖励项都必不可少：移除碰撞惩罚使碰撞增加96倍，移除接近塑形导致过度保守并拒绝71%前进命令"
}
---

来源记录见 [科研日报](#p=8&day=2026-12-24)。
