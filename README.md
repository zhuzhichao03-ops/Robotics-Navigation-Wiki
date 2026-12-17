# Robotics Navigation Wiki

[在线访问](https://zhuzhichao03-ops.github.io/Robotics-Navigation-Wiki/)

本地科研导航索引。运行环境为 Node.js 24 和 npm。初次安装执行下列命令。

```sh
npm install
npm run dev
```

以终端打印的本机网址为准。当前工作机的 Codex 环境未找到全局 npm，已在忽略目录 package/ 放置 npm 11.6.2。可以把上述 npm 换成 node package/bin/npm-cli.js。安装过依赖后也可直接执行 node scripts/build.js 再执行 node node_modules/vite/bin/vite.js。

- npm run check 校验并重建 src/db.json。
- npm test 检查组合筛选、重复记录、关系和内部引用。
- npm run build 输出 dist/。用 npx vite preview 在本机通过 HTTP 浏览，不需要外网。直接双击 HTML 可能受浏览器模块限制。
- 构建后可运行 node scripts/smoke.js，通过已安装的 Microsoft Edge 和临时回环端口 4187 测试，截图保存在 home.png。

## 设计取舍

[参考仓库](https://github.com/ImChong/Robotics_Notebooks) 的 README 展示了按学习目标分流的首页、主路线与纵深路线、即时关键词检索、知识页互联和图谱入口。在线首页未能直接读取，未验证其搜索算法和内部数据流水线。本项目以论文为检索单位，研究方向用于浏览，标签用于交叉查询，技术关系单独说明。侧栏切换工作区，图右侧检查来源与邻接记录。

小规模静态集合采用 Vite、原生 ES 模块和 CSS，Cytoscape 统一提供预设位置、分层和力导向布局。src/main.js 管理哈希路由、检索、详情和导出，src/filter.js 实现组合逻辑，src/graph.js 生成节点和边。全文搜索使用本地记录和别名做大小写无关子串匹配，按 / 聚焦后回车。没有远程搜索服务。标记正文经 marked 和 DOMPurify 渲染，支持行内 $f=g+h$、围栏代码和 mermaid 代码块。

## 新增论文

在 content/papers/ 中新建唯一文件名的 .md。以下仅为格式示例。

```yaml
---
id: Example-01
type: Paper
title: unknown
route: 视觉语言导航
added: "2026-12-16"
source: unknown
status: unverified
tags:
  导航任务 Navigation Task: [VLN]
  局部子目标: [Pixel Goal]
links:
  - target: VLN
    relation: related_to
    description: 编辑归类
    reference: unknown
    verification_status: unverified
---
阅读问题见 [[VLN]]。
```

开发服务监听 content 和 data。新增后执行 npm run check 可明确查看校验错误。索引文件由构建生成，不要手改。正文双括号链接使用精确 ID。命令 node scripts/build.js a.md b.json c.yaml 支持多文件导入，JSON/YAML 使用同结构对象或数组，正文放 body 字段，导入只新建。编辑旧记录请直接修改源文件。数据维护页可下载整库 JSON，重新导入时需取 items 数组并去除已有记录。网页收藏、组合、对比、主题、私人笔记保存在当前浏览器 localStorage，换域名或清除站点数据会丢失，不包含在整库导出中。

## 数据约定

- 必填 id、type、status、source。id 兼作简称，禁止以 @ 开头。type 支持 Paper、Concept、Algorithm、Model、Framework、Dataset、Benchmark、Robot、Institution、Hardware、Tag。非论文记录放 content/concepts/，可用 zh 写中文名。概念正文建议按原理、上下游、实现与来源组织。
- 日期用 YYYY-MM-DD。date 是原始来源首次公开日，updated 为版本日期，added 为收录日期。初始论文使用 arXiv 元数据和摘要，abstract 状态仅表示摘要级核对。unverified 为待核，verified 留给全文和官方资料核实后的条目。标签为编辑解读。缺失信息按 unknown 处理。results 配套填写 protocol，注明数据集、划分、指标、传感器与设置。
- 发表信息用 title、authors、org、venue、doi。链接用 project、github、weights、dataset，开放程度用 open。方法用 abstract、background、problem、innovation、architecture、input、output、training、scale、origin、supervision、path。部署用 hardware、parameters、frequency、latency、platform。其余用 limits、ideas、notes。这些字段均用字符串，避免在源文件写入私人信息。
- data/taxonomy.yaml 每个键对应一个维度，值为字符串列表。添加维度或标签后在条目 tags 下引用完全一致的名称。删除前先清理引用。data/aliases.yaml 将标签映射到中文名、同义词与说明。相同拼写在不同维度分别计数。目标来源表示最终目标，局部子目标另记。感知输入表示模型输入，整机传感器另记。训练与任务适应独立。
- 默认同维 OR、跨维 AND，严格模式全部 AND。标签数字是全库计数。筛选保存在 URL。从左栏切换论文库、技术路线和图谱可沿用筛选。图上点击分支折叠或展开，节点可拖动，点击空白取消高亮。时间轴按首次公开年份分组，未知单列。DAG 使用有向关系分层，有环时提示并将剩余节点放在旁边。
- data/routes.yaml 指定方向与概念 ID，论文 route 选择一个展示入口。跨方向、多父关系通过论文 links 或 data/relations.yaml 表达，后者还须写 source。relation 可取 prerequisite、uses、extends、inspired_by、same_family、related_to、contrasts_with。方向归类和自动标签边不作为继承证据。原文未明确扩展关系时禁止推断 extends。

## 发布

使用 GitHub Pages 时将仓库 Settings → Pages 的来源设为 GitHub Actions，手动触发 Pages 工作流。工作流执行 npm ci、测试、构建并发布 dist。Vite 使用相对资源路径与哈希路由。推送至 main 也会自动发布。

## 已知限制

初始条目中存在未核实记录，概念以简明释义为主。别名字典只覆盖部分标签。全文检索是线性扫描，力导向大图可能拥挤，建议先选方向或限定节点类型。Mermaid 按需加载，部分压缩前包体超过 500 kB。源文件维护以本地编辑器和命令行为主。


## 自动科研调研

[研究报告与候选清单](https://github.com/zhuzhichao03-ops/Robotics-Navigation-Wiki/issues?q=is%3Aissue+author%3Aapp%2Fgithub-actions) · [手动运行与历史记录](https://github.com/zhuzhichao03-ops/Robotics-Navigation-Wiki/actions/workflows/research.yml) · [使用与维护指南](docs/research.md)

定时发现候选、生成周报，审核通过后通过 PR 录入。配置见 data/research.json，六个技能位于 .agents/skills。

[科研日报与审核入口](https://zhuzhichao03-ops.github.io/Robotics-Navigation-Wiki/#p=8) 支持按日期浏览、核对模型依据、编辑标签和通过 GitHub 提交入库申请。审核状态保存在浏览器，合并到主分支后才会进入论文库。详见 [日报使用指南](docs/research.md#网站科研日报)。

多维标签在筛选区展开后显示中文释义，可切换紧凑模式。新增标签时同步 data/glossary.yaml 的维度与标签名称，缺失解释会阻止构建。论文 notes 为编辑评注，ideas 为建议实验，不代表作者报告的结果。arXiv 条目可直接跳转 alphaXiv 阅读。
