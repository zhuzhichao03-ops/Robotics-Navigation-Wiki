---
{
  "id": "arXiv-2612.46086",
  "type": "Paper",
  "title": "OSM-VSLAM: A General OpenStreetMap-Aided Framework for On-Road Stereo Visual SLAM",
  "source": "https://arxiv.org/abs/2612.46086",
  "route": "传统几何导航",
  "status": "unverified",
  "added": "2026-12-30",
  "tags": {},
  "innovation": "提出OSM-VSLAM框架，用OSM辅助道路立体视觉SLAM；需要里程计相对位姿以便替换前端；实时层利用道路方向、远距离道路点弦和单向行驶走廊，并从地图估计里程计尺度；独立道路约束仅调整发布位姿而不干扰估计器；并行建图层反复求解迄今为止的完整行驶，使后续弯道、回环或形状匹配可修正后方道路，并跟随每次解生成彩色稠密地图；前端为改进的SOFT2，以远点估计的立体偏移替代自由外参。",
  "output": "实时发布位姿；最终地图轨迹和彩色稠密地图；回环检测使用候选关键帧匹配。"
}
---

来源记录见 [科研日报](#p=8&day=2026-12-31)。
