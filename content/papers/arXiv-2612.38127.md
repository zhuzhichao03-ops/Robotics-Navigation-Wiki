---
{
  "id": "arXiv-2612.38127",
  "type": "Paper",
  "title": "Propose, then Execute: A Fine-Tuned VLM Navigator with a Lattice Map Executor for Human-Aware VLN",
  "source": "https://arxiv.org/abs/2612.38127",
  "route": "视觉语言导航",
  "status": "unverified",
  "added": "2026-12-27",
  "tags": {},
  "innovation": "将路线理解与运动规划分离；Qwen3-VL-4B导航器提出短动作，地图执行器基于RGB-D和位姿用lattice A*规划并考虑附近人和学习到的碰撞风险",
  "input": "导航器输入路线指令和RGB图像；深度与位姿仅用于执行器；RGB历史保留最近200个视图并均匀采样最多8个早期视图，当前视图追加",
  "output": "导航器提出短动作，执行器将其转化为局部目标并用A*在动作格网上规划",
  "limits": "最终提交使用look-around，而复现包默认关闭；最终RFT被报告因为组织者用它验证系统"
}
---

来源记录见 [科研日报](#p=8&day=2026-12-25)。
