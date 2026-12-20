---
{
  "id": "arXiv-2612.28852",
  "type": "Paper",
  "title": "Timestep Sampling: A Framework for Adding Explicit Time Optimisation to MPPI in Robot Motion Planning",
  "source": "https://arxiv.org/abs/2612.28852",
  "route": "传统几何导航",
  "status": "unverified",
  "added": "2026-12-20",
  "tags": {},
  "innovation": "提出TO-MPPI作为现有MPPI方法的灵活扩展，仅增加一个连续决策变量，通过联合采样控制序列与预测时间步，在同一更新内以固定预测步数实现不同时间范围的rollout，并采用变分推断公式为两个变量生成共享重要性权重",
  "input": "控制序列与预测时间步被联合采样，rollout在固定预测步数下可跨越不同时间范围",
  "output": "输出经优化的控制计划；当优化时间步短于系统控制周期时，执行对齐步骤调整计划以供执行"
}
---

来源记录见 [科研日报](#p=8&day=2026-12-20)。
