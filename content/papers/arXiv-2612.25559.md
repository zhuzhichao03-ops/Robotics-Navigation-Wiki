---
{
  "id": "arXiv-2612.25559",
  "type": "Paper",
  "title": "Stereo Visual Navigation for Global Displacement Prediction of Autonomous Vehicles in GNSS-Compromised Environments",
  "source": "https://arxiv.org/abs/2612.25559",
  "route": "学习式视觉导航",
  "status": "unverified",
  "added": "2026-12-17",
  "tags": {},
  "innovation": "使用SIFT建立双目点对应、链式KLT跟踪时序对应，形成101维紧凑几何特征；用XGBoost分类器分别判定全局纵向和横向位移方向，再用专门的XGBoost预测模型",
  "input": "同步双目图像对及双目与时序点对应，转换为紧凑几何特征表示",
  "output": "全局纵向和横向位移分量dx_g和dy_g的方向分类及位移预测",
  "limits": "每次位移估计约需216.8毫秒，相当于每秒4.6次更新"
}
---

来源记录见 [科研日报](#p=8&day=2026-12-17)。
