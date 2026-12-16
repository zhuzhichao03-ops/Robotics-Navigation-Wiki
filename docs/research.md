# 科研维护与审核

六个仓库技能供 Codex 按需调用。云端运行的是 Python 采集、规则检查和模型任务，六个技能不会各自常驻运行。入口见 [AGENTS.md](../AGENTS.md)。

## 每日与每周

- [Navigation Research](https://github.com/zhuzhichao03-ops/Robotics-Navigation-Wiki/actions/workflows/research.yml) 在北京时间每天 08:17 计划检索，周一 09:17 计划汇总。Actions 可能延迟。手动选择 daily 或 weekly，默认只生成附件，勾选 publish 才会发公开 Issue。
- 每日读取 arXiv 的 cs.RO、cs.CV RSS，无匹配时尝试 cs.RO Atom。另查 Crossref 最近 14 天被索引的会议记录，以及指定 GitHub 主题最近 14 天更新的非派生仓库。索引日期不代表发表日期，会议覆盖不完整，项目关联和官方身份需要人工确认。
- 在 [data/research.json](../data/research.json) 配置关键词、来源、名额和模型。按标题命中与主题数排序。对照库内和机器人历史 Issue 的 arXiv ID、名称、链接以及已知 DOI 去重，关闭 Issue 不会重收，删除历史记录会失去对应去重依据。每天最多 12 条。相同日期重跑沿用已发布候选，生成新附件，保留原 Issue。
- 周报统计含当天的 7 个自然日的日报，按主题多选计数。首次运行不足一周时只统计已有样本。报告和附件在 [Issues](https://github.com/zhuzhichao03-ops/Robotics-Navigation-Wiki/issues) 与 Actions 中查看。附件保留 30 天，长期存档使用 Issue，勿删除隐藏的 navwiki 元数据。公开仓库的附件也应按公开数据处理。
- 本地直接运行 npm run check，再运行 python scripts/research.py daily。需要 Python 3.10+，标准库即可。无 GH_TOKEN 时不读历史 Issue，不会获得周报的历史输入。不要将任何令牌保存到仓库。

## 只改一个 GitHub Secret

进入 [Actions Secrets](https://github.com/zhuzhichao03-ops/Robotics-Navigation-Wiki/settings/secrets/actions)，新建或修改 API_KEY。值填以下任意一种，把示例中的 KEY 替换为对应平台密钥，保留英文冒号。不要把密钥写进代码、Issue、聊天或网页。

| Secret 值示例 | 模型 | 适用账号 |
| --- | --- | --- |
| deepseek:KEY | deepseek-flash | DeepSeek 官方 |
| minimax:KEY | MiniMax-M4 | MiniMax 中国站 |
| qwen:KEY | qwen4-max | 百炼北京按量付费 |

只更新这个值即可切换。无前缀的 API_KEY 不会被猜测或发往任何平台。想只填原始密钥，可以改用 DEEPSEEK_API_KEY、MINIMAX_API_KEY、DASHSCOPE_API_KEY 中对应的一个。带前缀的 API_KEY 优先于所有独立密钥。

只配置一家时，论文阅读、复核与周报共用它。配置多个独立密钥时，阅读与周报按千问、DeepSeek、MiniMax 顺序选择，复核优先 MiniMax，其次 DeepSeek、千问，并尽量避开阅读模型。端点固定在 scripts/model_client.py。各家按实际使用计费，传输内容包括公开论文片段、公开候选元数据及模型草稿。每个 Python 进程最多 8 次云请求，verify 分两次运行。每日最多处理两篇论文。手动运行即便不发布 Issue 也可能产生费用。建议在服务商侧设置消费限额。

从下一次运行起生效。查看报告任务记录确认实际使用的模型和接口返回的 token 数量。远程失败则在本次运行中跳过该服务，尝试其他已配置服务，最终退回 Ollama。删除所有相关 Secret 恢复纯本地模式；将仓库 Actions 变量 RESEARCH_MODELS 设为 off 可停止所有推理。没有密钥时筛选、去重和报告仍能运行。

## 模型使用边界

工作流在临时 Linux 运行器启动 Ollama 容器，只向回环地址提供接口，不挂载仓库，不向模型传入 GitHub 令牌。Qwen2.5 1.5B 作为备用，消耗 Actions 资源。设置仓库 Actions 变量 RESEARCH_MODELS 为 off 可关闭。仅对每天最靠前的两条 arXiv 候选抽样正文段落；无 HTML 时使用摘要。模型提取方法、输入、输出和局限，过滤无法逐字匹配的短证据，再按复核优先级二次检查。原文匹配不能证明解释正确，也不能替代阅读全文、核实代码许可和独立评审。周报模型只读候选元数据。模型启动失败时仍输出候选和统计，检查任务记录中的警告，不能仅凭工作流绿色状态认定精读成功。

## 从候选到合并

1. 下载指定运行的 research 附件，将 candidates.json、report.md 和可能存在的论文编号 JSON 解压到空的 research-out/。不要混用日期。扫描候选后先检查库里是否已有同名占位条目。
2. npm run check 后，按 candidates.json 顺序从 1 开始选择。示例命令为 node scripts/prepare.js 1 PaperName 视觉语言导航。该命令只在 research-out 写入新草稿，不覆盖文件。项目仓库不能直接当作论文导入。
3. 让 paper-reader 核对原文和技术指标，knowledge-organizer 填写标签、关系和引用。删除原始模型草稿段落，保留自己核实的事实。证据不够时保留 unverified；不允许因模型生成而设置 verified。对已有论文直接编辑其源文件。
4. 在单独分支执行 node scripts/build.js research-out/PaperName.md 导入新论文。knowledge-reviewer 复查后执行 npm test、python -m unittest discover -s tests 和 npm run build。只提交确认过的 content、data 修改。PR 说明附对应 Issue、来源及审核结论。
5. Wiki quality 工作流对 PR 做无写权限检查。由人决定是否合并，合入 main 后 Pages 自动发布。这里没有启用仓库分支保护，拥有写权限的成员仍应遵守人工审核流程。


