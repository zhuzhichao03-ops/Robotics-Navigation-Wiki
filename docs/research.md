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

只配置一家时，论文阅读、复核与周报共用它。配置多个独立密钥时，阅读与周报按千问、DeepSeek、MiniMax 顺序选择，复核优先 MiniMax，其次 DeepSeek、千问，并尽量避开阅读模型。端点固定在 scripts/model_client.py。各家按实际使用计费，传输内容包括公开论文片段、公开候选元数据及模型草稿。每个 Python 进程最多 16 次云请求，verify 分两次运行。日报最多深入处理五篇论文。手动运行即便不发布 Issue 也可能产生费用。建议在服务商侧设置消费限额。

从下一次运行起生效。查看报告任务记录确认实际使用的模型和接口返回的 token 数量。远程失败则在本次运行中跳过该服务，尝试其他已配置服务，最终退回 Ollama。删除所有相关 Secret 恢复纯本地模式；将仓库 Actions 变量 RESEARCH_MODELS 设为 off 可停止所有推理。没有密钥时筛选、去重和报告仍能运行。

## 模型使用边界

工作流在临时 Linux 运行器启动 Ollama 容器，只向回环地址提供接口，不挂载仓库，不向模型传入 GitHub 令牌。Qwen2.5 1.5B 作为备用，消耗 Actions 资源。设置仓库 Actions 变量 RESEARCH_MODELS 为 off 可关闭。仅对每天最靠前的五条 arXiv 候选抽样正文段落；无 HTML 时使用摘要。模型提取方法、输入、输出和局限，过滤无法逐字匹配的短证据，再按复核优先级二次检查。原文匹配不能证明解释正确，也不能替代阅读全文、核实代码许可和独立评审。周报模型读取候选标题和归档方法或摘要。模型启动失败时仍输出候选和统计，检查任务记录中的警告，不能仅凭工作流绿色状态认定精读成功。

## 从候选到合并

1. 下载指定运行的 research 附件，将 candidates.json、report.md 和可能存在的论文编号 JSON 解压到空的 research-out/。不要混用日期。扫描候选后先检查库里是否已有同名占位条目。
2. npm run check 后，按 candidates.json 顺序从 1 开始选择。示例命令为 node scripts/prepare.js 1 PaperName 视觉语言导航。该命令只在 research-out 写入新草稿，不覆盖文件。项目仓库不能直接当作论文导入。
3. 让 paper-reader 核对原文和技术指标，knowledge-organizer 填写标签、关系和引用。删除原始模型草稿段落，保留自己核实的事实。证据不够时保留 unverified；不允许因模型生成而设置 verified。对已有论文直接编辑其源文件。
4. 在单独分支执行 node scripts/build.js research-out/PaperName.md 导入新论文。knowledge-reviewer 复查后执行 npm test、python -m unittest discover -s tests 和 npm run build。只提交确认过的 content、data 修改。PR 说明附对应 Issue、来源及审核结论。
5. Wiki quality 工作流对 PR 做无写权限检查。由人决定是否合并，合入 main 后 Pages 自动发布。这里没有启用仓库分支保护，拥有写权限的成员仍应遵守人工审核流程。



## 网站科研日报

打开 [科研日报](https://zhuzhichao03-ops.github.io/Robotics-Navigation-Wiki/#p=8)。归档按北京时间日期命名，日期为收录日。首期来自 2026-12-16 真实日报测试附件。后续仅定时日报和手动勾选 publish 的 daily 运行归档，重复日期保留已有文件。工作流只提交 data/daily 下的公开条目和模型复核结果，然后调用 Pages。归档不等于正式论文。若 main 的权限策略禁止机器人写入，需要人工合并归档。

选择日期、候选，展开原文线索和复核意见。对照来源后选择通过、稍后看或略过，审核状态和编辑内容保存在当前浏览器。已通过的论文可编辑简称、方向、方法和标签。请勿填写私人信息。项目不能直接作为论文入库。

点击「提交入库申请」后，在 GitHub 核对预填的公开 Issue 并确认创建，保留标题前缀和正文格式。仅仓库所有者创建的申请会触发工作流。工作流从归档重新读取来源，校验重复项和标签，在 intake/编号 分支创建 Markdown，随后在 Issue 回复比较链接。打开链接、创建 PR、审核并合并。等待 Pages 构建结束后刷新，日报会按来源、DOI 或标题识别正式记录。已入库不表示论文所有事实已经核实。申请失败时按日志修正后提交新申请。

也可下载 Markdown 放入本地 content/papers/，在单独分支校验后提交 PR。不要覆盖已有同名文件。档案转换可在根目录运行 python scripts/archive_daily.py 附件目录 YYYY-MM-DD 运行编号。请确认没有相同日期并先检查公开内容。

## 日报补偿

北京时间 08:17 主任务，09:37、12:23、18:43 补跑。每次读取 main，若 data/daily 下当天非空归档已存在则在检索前跳过。周一 09:17 周报和手动未发布测试不受影响。失败时已有 Issue 仍保留，若归档尚未生成则重试可能再次调用模型。四次计划均依赖 GitHub 调度。已归档但网站未更新请检查 Pages。

## 论文速读与七天对读

每条候选尽量提供中文短标题、一句话说明、方法和阅读关注点。仅有标题时不生成方法。补充速读在正文解读后按每六条一批请求，最多十二条时增加两次批量推理，沿用每个进程十六次云请求上限。推理不可用时保留标题或原始材料短摘。阅读关注点是建议，不代表论文结论。

网站近七天对读以所选日报日期为截止日期，按首个主题分组，按来源去重，点击条目可回原日报审核。GitHub 周报优先采用同一时间范围内的归档速读，并补充历史 Issue 的候选。时间按收录日计算，不代表首次发表日期。

## 全站维护与批量研读

从网站「数据维护」进入 GitHub Actions。仓库所有者在 main 选择 Run workflow。设置仓库变量 RESEARCH_MODELS 为 off 可停用下面两项模型任务。

- Site maintenance 每次改 1 至 4 个已有文件，每文件一段，按同一任务联合生成，任何一项不匹配则整批停止。target 和 anchor 分别用英文逗号按顺序分隔，例如 src/main.js,src/style.css 和 function maintenance(),.reading。target 支持 src 下的 JS、CSS，index.html、README.md、docs 下的 Markdown、data 下的 YAML 和 JSON、content 下的论文与概念 Markdown。大文件在 anchor 填入原文定位，例如 src/main.js 中的 function maintenance()。在 task 明确修改目标，provider 选择 deepseek、qwen 或 minimax。任务说明和目标附近约 7400 个字符会发送给所选服务，请勿输入私密信息。
- 模型只提出替换建议。独立任务检查数据、测试和构建，通过后另一个任务在 codex/site- 分支提交并尝试创建草稿 PR。仓库禁用自动建 PR 时从运行摘要打开比较链接。合并前检查来源、审核状态、代码行为和界面。禁止直接修改工作流、密钥、依赖和生成数据库。主分支合并后由 Pages 发布。
- Library cross-review 按本次构建的论文顺序，从零基 offset 开始取 batch 篇（1 至 35）。每篇通常请求两次，含重试最多四次，DeepSeek 提取，Qwen 或 MiniMax 复核。需要三家独立密钥。下载 reviewed-library，逐条核对来源、片段、协议和单位，删去证据不足的字段。运行 npm run check，接着执行 python scripts/import_annotations.py research-out/review/7.json（换成已筛选的文件，可列多个），再次运行 npm run check、npm test 和 npm run build 后提交差异。已存在的记录需单独对照更新，工具拒绝覆盖。AI 研读保存在 data/annotations.json，不改变正式论文状态。模型复核无法替代人工核实。


## 自动维护

[Library stewardship](https://github.com/zhuzhichao03-ops/Robotics-Navigation-Wiki/actions/workflows/steward.yml) 按北京时间每天 20:19 运行 daily，周日 07:41 运行 audit。手动默认 audit。Actions 实际时间可能延迟。巡检报告在任务摘要和 stewardship 附件中，列出字段、标签和路线缺口、由标题或标签产生的候选关联。建议没有写入正式图谱。检查包括数据校验、自动测试和生产构建。

daily 从缺字段的可读来源中轮转选取最多 3 篇，并从近 7 天日报中选取最多 2 篇未入库且有匹配路线的 arXiv 论文。跳过开放维护 PR 中的 ID。三家密钥都需要配置，最多 20 次云请求，独立于日报 16 次上限。设置 RESEARCH_MODELS=off 保留巡检、暂停模型。临时网络错误和限流重试一次，研读复核格式错误重试一次，明确拒绝不重试。

只有带原文证据且得到另一模型支持的字段可送审。新论文还必须保留架构说明。补充证据按运行分存 data/reviews，入库草稿为 unverified。检查通过后在 codex/library- 分支创建草稿 PR。审核时核对 ID、标签、评测协议和来源，避免一篇论文的不同版本重复入库。若建 PR 被禁止，从 submit 摘要进入分支比较，任务标为失败，不会自动合并。

日报增加 cs.AI、Crossref 期刊和 Europe PMC，以标题、DOI 和来源去重。三家密钥齐备时日报优先分配独立服务。周报按主方向对照前后两个七天窗口，列出输入、方法、输出及局限。覆盖不足时不推算增速。

## 智能体任务中心

打开 [智能体任务中心](https://zhuzhichao03-ops.github.io/Robotics-Navigation-Wiki/#p=9)，指定角色、执行模型和范围。填写任务后，前往 GitHub 核对公开 Issue，保留标题前缀和 JSON 格式，点击 Create issue 才会执行。仅仓库所有者新建的任务有效，编辑、评论或重新打开不会触发。请勿输入密钥、私人资料或未公开的研究材料。前端无需令牌。最近任务读取 GitHub 公开运行记录，限流时请从任务记录进入 Issue。

执行模型可选 deepseek、qwen、minimax。选定服务不可用时不暗中更换主模型。设置 RESEARCH_MODELS 为 off 停止调用。按量计费，限额由服务商控制。任务有 120 分钟执行时限。

| 角色 | 输入和结果 | 模型调用上限 |
|---|---|---|
| 论文研读 | 指定 ID、技术路线或全库，最多 100 篇，每批 5 篇。根据摘要和正文抽样补充核心问题、架构、输入、输出、训练、路径、协议、结果与局限。跳过开放维护 PR 中的论文，另一家模型复核后提交研读记录草稿 PR | 每篇 4 次，需配置三家密钥 |
| 论文发现 | 在本次采集并去重的前 15 条导航候选中按任务筛选，输出报告 | 1 次 |
| 研究分析 | 按所选库内论文分组比较，每组最多 6 篇，输出报告 | 每组 1 次 |
| 知识整理 | 结合路线、标签、已有关系分组提出建议，输出报告 | 每 6 篇 1 次，向上取整 |
| 知识复核 | 最多 5 篇，逐篇对照可访问的来源抽样复查，每篇保存报告，响应不完整时缩短要求重试 | 每篇最多 2 次 |
| 网站维护 | 指定 1–4 个文件，每个文件一处连续替换，遵循 Site maintenance 的路径及定位规则，通过检查后提交草稿 PR | 1 次 |

运行结束后查看 Issue 评论中的链接，在 Actions 下载 task-output（保留 30 天）。任务成功仅表示流程执行完毕，复核未通过或没有可补字段时只生成报告。超时或中断时检查已上传的批次结果。不会自动批准或合并修改。


知识复核失败可在 Agent tasks 选择 main，手动输入原 Issue 编号。按当前 Issue 内容重新执行，仍使用指定模型，会重新计费。部分失败请查看 report.md 中的逐篇原因。
