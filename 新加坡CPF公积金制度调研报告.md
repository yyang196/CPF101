# 新加坡中央公积金（CPF）制度调研报告

> **适用口径**：本报告数据以新加坡公积金局（CPF Board）官方公布为准，多数参数为 **2026 年 1 月 1 日生效**版本；退休与重新雇佣年龄为人力部（MOM）**2026 年 7 月 1 日生效**版本。报告日期：2026-07-02。
> **读者定位**：面向中国新移民及理财从业者的教育性研究文档，专业术语首次出现附新加坡官方中文名 + 英文。
> **结构说明**：第一–四章为制度基础；第五–九章按 CPF 官网五大支柱（退休·医疗·住房·增值·家人保障）归类各项 scheme；第十–十一章为新移民专章。

---

## 一、制度定位与设立初衷

中央公积金（**Central Provident Fund, CPF**）是新加坡的**强制性、完全积累制（fully funded）个人储蓄账户体系**，由公积金局（隶属人力部 MOM）管理。它与多数国家「现收现付」（pay-as-you-go）的社保不同——**每个人的钱进自己的账户，政府保证利率，不存在代际转移的资金池**。

设立逻辑（政府三大政策意图）：

1. **退休保障**：以个人储蓄替代国家养老金，避免财政负担。
2. **住房自有**：1968 年起允许用 CPF 买组屋（HDB），把强制储蓄转化为「居者有其屋」，自有住房率超 90%。
3. **医疗自付**：以个人医疗账户（MediSave）+ 全民保险为核心，控制医疗财政支出。

一句话定位：**CPF 是把退休、医疗、住房三大民生需求「一个账户体系打通」的强制储蓄机制**——这是它与中国「五险一金」分立设计最根本的差异。

---

## 二、历史沿革（政策演进时间轴）

```mermaid
timeline
    title CPF 制度关键演进
    1955 : CPF 设立（殖民时期）退休储蓄 缴费率 5%+5%
    1968 : 公共住房计划 可用 CPF 购组屋
    1984 : MediSave 保健储蓄账户 设立
    1990 : MediShield 健保双全（重疾住院保险）
    1990s : CPF 投资计划（CPFIS）
    2002 : ElderShield 乐龄健保（长期护理）
    2009 : CPF LIFE 公积金终身入息计划
    2015 : MediShield Life 终身健保（全民、保终身）
    2020 : CareShield Life 终身护保（取代 ElderShield）
    2025 : 55 岁起关闭 SA（余额转 RA/OA） : 平台工作者纳入 CPF
```

主线逻辑：从单一退休储蓄 → 叠加住房 → 叠加医疗储蓄与保险 → 叠加退休年金与长期护理，**几十年间从「储蓄」演化为「储蓄 + 保险 + 年金」的综合社会保障骨架**。

---

## 三、账户结构与用途

55 岁前有三个账户，55 岁时新设退休账户（RA）。

```mermaid
flowchart TD
    W[工资缴款] --> OA[普通账户 OA<br/>2.5%]
    W --> SA[特别账户 SA<br/>4%]
    W --> MA[保健储蓄 MA<br/>4%]
    OA -->|住房·教育·投资·保险| H[组屋/公寓<br/>子女学费<br/>CPFIS 投资<br/>人寿保险]
    SA -->|退休专用| RA[55岁→退休账户 RA<br/>4%]
    MA -->|医疗专用| M[住院/门诊<br>住院保险<br>看护保险]
    OA -.补充.-> RA
    RA --> LIFE[65岁→CPF LIFE <br>公积金终身入息]
```

| 账户 | 主要用途 | 基准利率(年) |
|---|---|---|
| 普通账户 OA | 买房、教育、保险、投资、退休 | **2.5%** |
| 特别账户 SA | 退休相关投资 | **4.0%** |
| 保健储蓄 MA | 住院费、MediShield Life / CareShield Life 保费、部分门诊 | **4.0%** |
| 退休账户 RA（55岁起设） | 形成退休金本金，对接 CPF LIFE | **4.0%** |

**重大变化（2025 年 1 月起）**：年满 **55 岁的会员，特别账户（SA）被关闭**，余额转入 RA（最多至全额退休存款），超出部分转入 OA。原因：SA 与 OA 都可随时支取却享 4% 高息，被视为「套利」，政策予以收口。

**额外利息**（叠加在基准利率上）：
- 55 岁以下：合并余额首 6 万新元 **+1%**（其中 OA 计息部分上限 2 万）；
- 55 岁及以上：首 3 万 **+2%**、次 3 万 **+1%**（其中 OA 计息部分上限 2 万）。
- OA 部分赚取的额外利息存入 SA（55 岁前）或 RA（55 岁后）；已投入 CPF LIFE 的保费仍计入合并余额享额外利息。

**利率如何形成**（每季度检讨公布；[利率如何决定](https://www.cpf.gov.sg/service/article/how-are-cpf-interest-rates-determined) ｜ [2026 Q1 利率新闻稿](https://www.cpf.gov.sg/member/infohub/news/news-releases/cpf-interest-rates-from-1-january-to-31-march-2026-and-basic-healthcare-sum-for-2026)）：

| 账户 | 挂钩基准 | 法定下限 | 现状 |
|---|---|---|---|
| OA | 本地主要银行利率（3 个月均值） | **2.5%** | 挂钩值长期低于下限，实际按 2.5% 执行 |
| SA / MA / RA（SMRA） | **10 年期新加坡政府债券（10YSGS）12 个月平均收益率 + 1%** | **4%** | 挂钩值低于下限，实际按 4% 执行 |

> 附带关系：HDB 优惠房贷利率 = OA 利率 + 0.1%（现为 2.6%）。下限机制意味着 CPF 利率**只会高于、不会低于**表中数字——这是「政府保证利率」的具体含义。

---

## 四、缴纳与分配规定

> 本章 4.1–4.3 为**雇员（Employee）**口径（4.1 含新 PR 首两年的递减费率）；4.4–4.6 分述自雇人士（SEP）、平台工作者与雇主义务。

### 4.1 缴费率（月薪 > 750 新元，2026 年 1 月起）

| 年龄段 | 合计 | 雇主 | 雇员 |
|---|---|---|---|
| **55 岁及以下** | **37%** | 17% | 20% |
| ＞55–60 岁 | 34% | 16% | 18% |
| ＞60–65 岁 | 25% | 12.5% | 12.5% |
| ＞65–70 岁 | 16.5% | 9% | 7.5% |
| ＞70 岁 | 12.5% | 7.5% | 5% |

> 2026 年起 55–65 岁缴费率再上调（强化年长者退休储备），新增部分全数进 RA。
> **2027 年 1 月前瞻**：55–60 岁再升至 **35.5%**（雇主 16.5 / 雇员 19），60–65 岁升至 **26%**（13 / 13）；65 岁以上、55 岁以下维持不变，新增部分仍续入 RA。

**新 PR 首两年：递减缴费率（Graduated Rates）**

上表全额费率适用于公民及 **PR 第三年起**。成为 PR 的**首两年默认按递减费率**缴纳（月薪 > $750，2026 年表；该递减费率自 2016 年 1 月 1 日以来未变）：

| PR 年资 | 年龄段 | 合计 | 雇主 | 雇员 |
|---|---|---|---|---|
| 第 1 年 | 55 岁及以下 | **9%** | 4% | 5% |
| 第 1 年 | ＞55–60 岁 | 9% | 4% | 5% |
| 第 1 年 | ＞60 岁 | 8.5% | 3.5% | 5% |
| 第 2 年 | 55 岁及以下 | **24%** | 9% | 15% |
| 第 2 年 | ＞55–60 岁 | 18.5% | 6% | 12.5% |
| 第 2 年 | ＞60–65 岁 | 11% | 3.5% | 7.5% |
| 第 2 年 | ＞65 岁 | 8.5% | 3.5% | 5% |

- 雇主与雇员可**联合申请**（经公积金局批准）提前按更高费率缴：**F/G**（雇主全额 + 雇员递减：≤55 岁第 1 年合计 22%、第 2 年 32%）或 **F/F**（双方全额，即按上方全额表）。
- **对新移民的含义**：默认档前两年到手现金更多，但 CPF（尤其购房要用的 OA）累积明显更慢；若近期计划用 OA 购房或想尽早享受账户计息，可与雇主评估联合申请全额缴纳。
- 出处：本仓库官方 PDF《CPF Contribution Rate Table from 1 January 2026》Table 2–5。

### 4.2 缴费上限

| 项目 | 2026 年 |
|---|---|
| 普通工资月薪顶限（OW Ceiling） | **8,000 新元/月**（2023–2026 分四年从 6,000 逐步提至 8,000） |
| 额外工资顶限（AW Ceiling） | 102,000 − 当年计入 CPF 的 OW 总额 |
| CPF 年度缴款上限 | **37,740 新元** |

### 4.3 账户分配（占工资比例，2026 年）

**55 岁以下**（合计 37%）：

| 年龄段 | OA | SA | MA |
|---|---|---|---|
| ≤35 岁 | 23% | 6% | 8% |
| 35–45 岁 | 21% | 7% | 9% |
| 45–50 岁 | 19% | 8% | 10% |
| 50–55 岁 | 15% | 11.5% | 10.5% |

**55 岁及以上**（SA 已关闭，原 SA 份额改入 **RA**；合计随缴费率递减，MA 稳定在约 10.5%）：

| 年龄段 | 合计 | OA | RA | MA |
|---|---|---|---|---|
| ＞55–60 岁 | 34% | 12% | 11.5% | 10.5% |
| ＞60–65 岁 | 25% | 3.5% | 11% | 10.5% |
| ＞65–70 岁 | 16.5% | 1% | 5% | 10.5% |
| ＞70 岁 | 12.5% | 1% | 1% | 10.5% |

> 官方表以「缴款比例（ratio of contribution）」给出，上表已换算为占工资百分比；计提顺序为 **先 MA → 再 SA/RA → 余额归 OA**。55 岁起进 RA 的部分，至全额退休存款（FRS）为止，超出则转入 OA。

**分配原则**：越年轻越多进 OA（支持购房）；年纪越大越多进 SA/RA、MA（退休与医疗需求上升）。

> **关键提示**：CPF **只覆盖新加坡公民（SC）与永久居民（PR）**。持工作准证（EP/SP/WP）的外籍人士**不缴也不享 CPF**——中国新移民通常要等到拿 PR 后才开始有 CPF。

### 4.4 自雇人士（Self-Employed Person, SEP）

SEP（自由职业者、个体户、合伙人等 SC/PR）**不强制缴 OA/SA**，但**年净贸易收入（NTI）超过 6,000 新元即须缴 MediSave（MA）**。费率按年龄与 NTI 分档（2025 年收入 / 估税年 YA2026）：

| 2025 年 NTI | <35 岁 | 35–<45 岁 | 45–<50 岁 | ≥50 岁 |
|---|---|---|---|---|
| $6,000–$12,000 | 4% | 4.5% | 5% | 5.25% |
| $12,000–$18,000 | 4%–8% | 4.5%–9% | 5%–10% | 5.25%–10.5% |
| 超过 $18,000 | 8% | 9% | 10% | 10.5% |
| **年缴上限** | **$7,104** | **$7,992** | **$8,880** | **$9,324** |

> 实缴 = 「NTI × 适用费率」与上方年缴上限两者取低。

- 强制 MediSave 缴款可**全额享税务减免**。
- 可自愿缴入三账户（VC，受 CPF 年度上限 $37,740 约束）以增厚退休/医疗储蓄。

> 参考：[自雇缴款](https://www.cpf.gov.sg/member/growing-your-savings/cpf-contributions/saving-as-a-self-employed-person) ｜ [自雇 MediSave 计算器](https://www.cpf.gov.sg/member/tools-and-services/calculators/self-employed-medisave-contribution-calculator) ｜ [IRAS：强制与自愿 MediSave 缴款（费率表）](https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-reliefs-rebates-and-deductions/tax-reliefs/compulsory-and-voluntary-medisave-contributions)

### 4.5 平台工作者（Platform Workers，2025 新政）

《平台工作者法令》自 **2025 年 1 月 1 日**生效，平台公司（Platform Operators）须像雇主一样为平台工作者（SC/PR）缴 CPF：

- **1995 年 1 月 1 日及以后出生**者：**强制**缴三账户（OA/SA/MA）；更年长者可**自愿加入**（opt-in，不可逆），否则仅缴 MA。
- 费率分 **5 年（2025–2029）逐步提高**至与雇员/雇主齐平（**工作者 20% + 平台 17% = 37%**）：工作者份额每年最多 +2.5%、平台份额每年最多 +3.5%。2025 年起始（≤35 岁）：平台 3.5% + 工作者 10.5% = **14%**（年龄越大工作者份额略高）。
- 平台公司按月**代扣**工作者份额并连同自身份额上缴；缴款基于净收入（毛收入扣除固定开支比例 FEDA）。
- **平台工作者 CPF 过渡补助（PCTS）**：2025 年全额抵消低收入者份额增幅，2026–2028 递减。

> 参考：[平台工作者缴款](https://www.cpf.gov.sg/member/growing-your-savings/cpf-contributions/saving-as-a-platform-worker) ｜ [平台缴费率](https://www.cpf.gov.sg/employer/platform-operators/obligations/how-much-cpf-contributions-to-pay-platform-workers) ｜ [法令重点](https://www.cpf.gov.sg/member/infohub/news/cpf-related-announcements/platform-workers-bill-highlights)

### 4.6 雇主义务（Employer Obligations）

| 事项 | 规定 |
|---|---|
| 缴纳对象 | 月薪 > $50 的 SC/PR 雇员 |
| 缴纳内容 | 须上缴**雇主 + 雇员两部分**，可从雇员工资中扣回雇员份额 |
| 截止 | 每月最后一日为到期日；**次月 14 日前**未缴即被执法（遇周末/公假顺延） |
| 逾期利息 | **每月 1.5%**（年化 18%），最低 $5 |
| 技能发展征费 SDL | CPF 之外另须为所有在新雇员缴 Skills Development Levy（用于职训基金） |
| 违规 | 公积金局追缴欠款 + 利息，并可处以罚款或起诉 |

> 参考：[雇主义务](https://www.cpf.gov.sg/employer/employer-obligations) ｜ [缴款到期日](https://www.cpf.gov.sg/service/article/when-is-the-due-date-to-submit-cpf-contributions) ｜ [逾期利息计算](https://www.cpf.gov.sg/service/article/how-does-cpf-board-calculate-interest-on-late-payment)

---

## 五、退休收入（Retirement Income）

### 5.1 三档退休存款（2026 年，适用 55 岁会员）

| 档位 | 2026 金额 | 65 岁起约月领* |
|---|---|---|
| 基本退休存款 BRS | **110,200 新元** | 约 950 新元 |
| 全额退休存款 FRS | **220,400 新元** | 约 1,780 新元 |
| 超额退休存款 ERS | **440,800 新元**（= 4×BRS） | 约 3,440 新元 |

> *月领为 CPF LIFE 标准计划（Standard Plan）估算，以男性会员、2026 年满 55 岁为口径，实际依计划、性别与利率而异；自 2025 年起 ERS 上调至 4 倍 BRS，鼓励自愿补足以提高月领。BRS 适用于「有自住房产可作退休抵押」者；无房者需备足 FRS。（[每月可领多少 CPF](https://www.cpf.gov.sg/service/article/how-much-cpf-payouts-can-i-get-every-month) ｜ [退休存款说明](https://www.cpf.gov.sg/service/article/what-are-the-retirement-sums-basic-retirement-sum-brs-full-retirement-sum-frs-and-enhanced-retirement-sum-ers) ｜ [月领估算器](https://www.cpf.gov.sg/payoutestimator)）

```
退休存款逐年增长（55岁会员）
2025  BRS 106,500 │ FRS 213,000 │ ERS 426,000
2026  BRS 110,200 │ FRS 220,400 │ ERS 440,800
```

> 提高退休月领的**自愿填补（RSTU）、政府配对（MRSS）、退休补贴（Silver Support、Majulah）** 见第八章。

### 5.2 55 岁起的提取规则（Retirement Withdrawals）

预留退休存款并非「钱被锁死」——55 岁起有三条提取通道（[55–64 岁可提取多少](https://www.cpf.gov.sg/service/article/how-much-cpf-savings-can-i-withdraw-from-age-55-to-64) ｜ [65 岁起可提取多少](https://www.cpf.gov.sg/service/article/how-much-cpf-savings-can-i-withdraw-from-age-65)）：

1. **无条件 $5,000**：55 岁起可提取最多 **$5,000**（即使存款不足 FRS）。
2. **超出 FRS 的部分**：55 岁转 RA 预留 FRS 后，剩余余额可随时提取；有屋契可住至 95 岁的自住房产者，RA 中超过 **BRS** 的部分亦可提取。
3. **65 岁再开一扇门**（1958 年及以后出生）：可额外提取最多 **RA 储蓄的 20%**（不含填补、CPF 转移与政府补助，并扣除 55 岁起已取的 $5,000）；不提取则自动转入 OA 或用于提高月领。

> 未提取的储蓄继续按 CPF 利率计息；提取是权利而非义务。

### 5.3 CPF LIFE（公积金终身入息计划）

55 岁 RA 累积、65 岁起转为**终身按月领取**的年金（活多久领多久），三种计划（[计划详情](https://www.cpf.gov.sg/service/article/what-are-the-cpf-life-plans-available-and-which-is-the-right-plan-for-me)）：

| 计划 | 特点 | 适合 |
|---|---|---|
| 标准 Standard（默认） | 月领固定、起付较高 | 多数人 |
| 基本 Basic | 月领较低，余额降至 6 万以下后递减 | 想多留遗产 |
| 递增 Escalating | 起付低，每年 **+2%** 抗通胀 | 长寿/担心物价 |

> **可延迟领取至最迟 70 岁**：每延一年月领约 **+7%**（延满 65→70 最多约 **+35%**）；70 岁仍未申领则自动开始发放。适合 65 岁后仍有收入者。（[65 岁里程碑](https://www.cpf.gov.sg/member/retirement-income/milestones/reaching-age-65)）

### 5.4 容易混淆的四个年龄

| 年龄 | 含义 | 归属 |
|---|---|---|
| **55 岁** | RA 设立、SA 关闭；可开始部分提取（见 5.2） | CPF |
| **64 岁** | 法定最低退休年龄（**2026.7.1 起**，此前 63；政府既定目标 2030 年前提至 65） | MOM《退休与重新雇佣法令》 |
| **65 岁** | CPF LIFE 默认起领年龄；可延至 70（见 5.3） | CPF |
| **69 岁** | 雇主须向合资格雇员提供重新雇佣至此年龄（**2026.7.1 起**，此前 68；2030 目标 70） | MOM《退休与重新雇佣法令》 |

> 常见误区：「退休年龄」与「领钱年龄」无关——64/69 岁管的是**雇佣关系**（雇主何时可让你退休、须重新雇佣到几岁），55/65 岁管的是**自己的钱**（何时可提取、何时起领）。（[MOM 退休年龄](https://www.mom.gov.sg/employment-practices/retirement) ｜ [MOM 重新雇佣](https://www.mom.gov.sg/employment-practices/re-employment)）

### 5.5 其他退休与以房养老计划

| 计划 | 说明 |
|---|---|
| [退休存款计划 RSS](https://www.cpf.gov.sg/member/retirement-income) | CPF LIFE 之前的旧机制，按月支取至 RA 用尽（非终身），适用特定群体 |
| [屋契回购计划 LBS](https://www.cpf.gov.sg/member/infohub/educational-resources/boost-your-retirement-by-monetising-your-flat) | 年长者将组屋部分屋契卖回 HDB，款项入 RA 换取 CPF LIFE 公积金终身入息，仍可继续居住 |
| [银发安居花红 SHB](https://www.cpf.gov.sg/member/infohub/educational-resources/boost-your-retirement-by-monetising-your-flat) | 换购 3 房或更小单位并以售屋款填补 RA，最高 **$30,000** 现金花红 |

---

## 六、医疗保障（Healthcare Financing）

### 6.1 三支柱核心

```mermaid
flowchart LR
    A[MediSave MA<br/>个人医疗储蓄] --> B[MediShield Life<br/>全民终身健保]
    A[MediSave MA<br/>个人医疗储蓄] --> C[CareShield Life<br/>终身护保]
    A -.付保费.-> B
    A -.付保费.-> C
```

- **MediSave（保健储蓄）**：个人账户，付住院、保费、特定门诊。**基本保健存款（BHS）2026 年 = 79,000 新元**（65 岁后封顶不变），超额自动转其他账户。（[医疗融资总览](https://www.cpf.gov.sg/member/healthcare-financing)）
- **MediShield Life（终身健保）**：**全民强制、保终身、保既往症**的大病住院保险，保费按年龄、可用 MA 支付。（[详情](https://www.cpf.gov.sg/member/healthcare-financing/medishield-life)）
- **CareShield Life（终身护保）**：重度失能时**终身每月现金给付**；保费缴至 **67 岁**或**缴满 10 年**（以较迟为准——59 岁及以后才加入者适用，中年入籍/入 PR 的新移民尤需留意）；取代旧的 ElderShield（乐龄健保）。（[详情](https://www.cpf.gov.sg/member/healthcare-financing/careshield-life) ｜ [保费与年期](https://www.cpf.gov.sg/member/healthcare-financing/careshield-life/careshield-premiums-and-subsidies)）

### 6.2 补充与延伸计划

| 计划 | 说明 |
|---|---|
| [ElderShield（乐龄健保，旧）](https://www.cpf.gov.sg/member/healthcare-financing/careshield-life) | 2002–2020 长期护理险，已由 CareShield Life 取代，旧保单可保留 |
| [ElderFund（乐龄基金）](https://www.cpf.gov.sg/member/healthcare-financing) | 对重度失能、不符 CareShield Life 且经济困难的公民提供援助 |
| [MediSave Care](https://www.cpf.gov.sg/member/healthcare-financing) | 重度失能者每月从本人/配偶 MA 提取现金，补充护理开支 |
| [Flexi-MediSave](https://www.cpf.gov.sg/member/healthcare-financing) | 60 岁+可用本人/配偶 MA 付门诊，年限额 **$400**（2025.10 起） |
| [综合健保计划 IP](https://www.cpf.gov.sg/member/healthcare-financing/getting-supplementary-coverage) | 在 MediShield Life 之上的私人附加险（私院/高等级病房），保费可部分用 MA、附加部分须现金 |
| MediFund（保健基金）※MOH 管理，非 CPF 计划 | 政府医疗安全网：对经补贴、MediSave、MediShield Life 后仍无力支付账单的困难患者提供援助，经公立医疗机构申请 |

> MediSave 增值与政府配对（**MMSS**）见第八章。

---

## 七、住房与教育（Home Ownership & Education）

### 7.1 计划总览

| 计划 | 性质 | 要点 |
|---|---|---|
| **[公共住房计划（Housing Scheme）](https://www.cpf.gov.sg/member/home-ownership/using-your-cpf-to-buy-a-home)** | 用 OA 购组屋/还房贷 | 自有住房政策核心 |
| **[私人住宅产业计划](https://www.cpf.gov.sg/member/home-ownership)** | 用 OA 购私宅/还房贷 | 与 Housing Scheme 同一框架 |
| **[房屋保障计划 HPS](https://www.cpf.gov.sg/member/home-ownership/protecting-against-losing-your-home)** | 房贷递减保险 | 投保人身故/绝症/全残时代偿组屋房贷，保至 65 岁或贷清；用组屋 CPF 还贷者强制 |
| **[CPF 教育计划](https://www.cpf.gov.sg/service/article/what-is-the-cpf-education-loan-scheme)** | OA 付学费 | 付本人/子女/配偶本地全日制大专学费，毕业后一年起以现金分期（最长 12 年）连本带利偿还 |

### 7.2 房屋保障计划 HPS 详解

（[官方页面](https://www.cpf.gov.sg/member/home-ownership/protecting-against-losing-your-home)）

- **性质**：房贷递减保险（mortgage-reducing insurance）。投保人**身故、患绝症（terminal illness）或完全永久残疾（total permanent disability）**时，公积金局以投保额为限，直接向 HDB 或贷款银行**清偿未还组屋房贷**，家人无需变卖住房。
- **强制性**：凡**用 CPF 支付组屋每月房贷**者必须投保（HDB 贷款或银行贷款均适用）；须健康状况良好，可能需体检，承保以公积金局批准为准。**只保组屋**——私宅、执行共管公寓（EC）、私有化 HUDC 均不在范围。
- **保障期限**：至 **65 岁**或**贷款还清**，以较早者为准。若贷款要到 65 岁后才还清，官方提醒应自行安排商业保险衔接 65 岁后的缺口。
- **保额份额**：每位屋主的投保份额至少须等于其以 CPF/现金承担的月供比例，**全户合计不低于 100%**；每人也可自愿提高份额（最高各 100%），为家庭留出冗余。
- **保费**：每年从本人 **OA 自动扣除**；OA 不足时可授权共同屋主从其 OA 补足或以现金缴付。
- **豁免**：已持有等效商业保单（终身寿险、定期寿险、储蓄保险、寿险附加险或房贷递减险 MRTA），且保障覆盖未偿贷款**至贷款期满或 65 岁（较早者）**的，可申请豁免 HPS。
- **与 DPS 的分工**：HPS 只管「房贷清零」，赔款直接付给债权方；DPS（见 9.1）是付给家属的定期寿险现金。两者事件触发条件相同（身故/绝症/全残），但用途互补，评估家庭保障缺口时应分开计算。

### 7.3 用 CPF 购房的两道限额与卖房退款机制

（[购房可用多少 CPF（VL/WL）](https://www.cpf.gov.sg/member/infohub/educational-resources/how-much-cpf-savings-you-can-use-for-your-home-purchase) ｜ [卖房/转让时的 CPF 退款](https://www.cpf.gov.sg/member/home-ownership/using-your-cpf-to-buy-a-home/cpf-refund-when-selling-or-transferring-property)，核实于 2026-07-05）

**两道限额由「贷款类型」决定，不是「房产类型」**——私宅在新加坡只能配银行贷款，所以私宅必然吃 120% WL；但组屋若也配银行贷款（而非 HDB 贷款），同样能用到 120%：

| 房产 + 贷款组合 | 估值限额 VL | 提取限额 WL（120%） |
|---|---|---|
| 新组屋（直接向 HDB 购买，如 BTO）+ HDB 贷款 | 不适用——屋契覆盖买家至 95 岁时，OA 可用到全部购买价 | 不适用 |
| 转售组屋 + HDB 贷款 | 适用 | **不适用**——用到 VL 即封顶，超出部分只能现金还贷 |
| 组屋（新/转售）或私宅 + 银行贷款 | 适用 | **适用**——用到 VL 后须先在 CPF 里凑够 **BRS**（55 岁以下看 OA+SA 合计，55 岁及以上看 RA），才能继续用到 VL 的 120%；超过 WL 后同样只能现金 |

- **估值限额（Valuation Limit, VL）**：购买价与购买时估值的**较低者**。
- **提取限额（Withdrawal Limit, WL）**：仅在配银行贷款时适用，= VL 的 **120%**，是 CPF 动用的硬顶——触顶后房贷只能以现金偿还。
- **屋契年限**：所购房产屋契须能覆盖最年轻买家至 **95 岁**才可足额使用 CPF，否则可用额度按比例缩减。
- **卖房必须退款**：出售/转让时须将动用的 CPF **本金 + 应计利息（P+I）**退回——这是「卖房到手现金比预期少」的最常见原因。55 岁以下退回 OA；55 岁及以上先补 RA 至其退休存款，余额留 OA。第八章 8.1 的 VHR 即「卖房前自愿提前退款」。

> **关联津贴（HDB 管理，非 CPF 计划）**：首次购屋者可申请 [CPF 购屋津贴（Enhanced CPF Housing Grant, EHG）](https://www.cpf.gov.sg/member/infohub/educational-resources/a-guide-to-enhanced-cpf-housing-and-proximity-grant)——家庭最高 **$120,000**、单身最高 **$60,000**（按收入分档），SC 与 PR 首购者均可申请；另有近居津贴（Proximity Housing Grant, PHG，限转售组屋）。
>
> **以房养老变现**（屋契回购 LBS、银发安居花红 SHB）属退休收入范畴，见第五章 5.5；**提前退回购房动用的 CPF（自愿房屋退款 VHR）** 见第八章 8.1。

---

## 八、增值储蓄、政府配对与支持（Growing Your Savings）

除强制缴款外，CPF 提供多条「自愿增值 + 政府加码」路径。

> **对新移民关键提示**：政府配对与补贴类（MRSS、MMSS、WIS、Silver Support、Majulah）**绝大多数仅限新加坡公民**，PR 一般不适用；自愿增值与投资类（RSTU 含现金填补与 CPF 转移、VC、VHR、CPFIS）PR 可参与。

### 8.1 自愿增值（个人与家庭）

| 计划 | 作用 | 2026 关键参数 |
|---|---|---|
| [退休填补存款计划 RSTU](https://www.cpf.gov.sg/member/growing-your-savings/saving-more-with-cpf/top-up-to-enjoy-higher-retirement-payouts) | 填补本人/家人 SA(55前)或 RA(55后)，两种方式：**①现金填补**（享减税）或 **②[CPF  Transfer CPF 转移](https://www.cpf.gov.sg/member/tools-and-services/forms-e-applications/cash-top-ups-and-cpf-transfers-for-retirement)**（OA→自己/家人 SA/RA，不享减税） | 现金填补税务减免每年最高 **$8,000(本人)+$8,000(家人)**；填至 FRS(55前)/ERS(55后)；均不可逆 |
| [自愿缴款 VC](https://www.cpf.gov.sg/member/growing-your-savings/saving-more-with-cpf/top-up-your-medisave-savings) | 额外缴入三账户(VC-3A)或单缴 MediSave(VC-MA) | 受 CPF 年度上限 **$37,740**、BHS 约束 |
| [自愿房屋退款 VHR](https://www.cpf.gov.sg/member/growing-your-savings/saving-more-with-cpf/make-a-voluntary-housing-refund) | 卖房前**提前**把购房动用的 OA 本金 + 应计利息退回 CPF | 恢复账户计息、增厚退休金；55 岁以上先补 RA 至退休存款、余额留 OA |

### 8.2 政府配对补助（1:1 dollar-for-dollar，仅限公民）

| 计划 | 对象 | 配对 |
|---|---|---|
| [配对退休存款计划 MRSS](https://www.cpf.gov.sg/member/growing-your-savings/government-support/matching-grant-for-retirement) | 低退休存款公民；**2026 起扩至各年龄残障人士** | RA 现金填补 1:1，**每年最高 $2,000、终身 $20,000** |
| [配对保健储蓄计划 MMSS](https://www.cpf.gov.sg/member/growing-your-savings/government-support/medisave-matching) | 55–70 岁、MA < 半个 BHS 的公民（2026–2030 试点） | MediSave 填补 1:1，**每年最高 $1,000** |

> 注意：享 MRSS 配对的填补**不可再享税务减免**（二选一）。

### 8.3 政府收入与退休补贴（仅限公民）

| 计划 | 对象 | 额度（最新） |
|---|---|---|
| [就业入息补助 WIS](https://www.cpf.gov.sg/member/growing-your-savings/government-support/workfare-income-supplement) | **30 岁+**（残障者不限龄）低收入在职者，月入 $500–$3,000 | 每年最高 **$4,900**（4 成现金 + 6 成入 CPF） |
| [银发补贴 Silver Support](https://www.cpf.gov.sg/member/retirement-income/government-support/silver-support-scheme) | 65 岁+低收入年长者 | 按住房类型分档**季度发放**，2025 起上调约 20%、人均家庭月入门槛升至 $2,300 |
| [Majulah 配套](https://www.cpf.gov.sg/content/dam/web/member/faq/majulah-package/documents/FAQs%20Majulah%20Package.pdf) | 「年长者」（1973 年或之前出生公民） | 在职花红每年最高 $1,000；退休/保健花红一次性各约 $1,000–$1,500 |

### 8.4 投资增值

| 计划 | 要点 |
|---|---|
| [公积金投资计划 CPFIS](https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/investing-your-cpf-savings) | 满足门槛（OA 留 $20,000、SA 留 $40,000）后投资基金、股票、债券等，自负盈亏；目标是跑赢账户基准利率 |

> **容易与 CPF 混淆：SRS（Supplementary Retirement Scheme）**——财政部体系下的**自愿**税优退休储蓄计划，由私营银行运营，**不属于 CPF**。年缴上限：SC/PR **$15,300**、外国人 **$35,700**（缴款全额抵税，受个税减免总额 $80,000 上限约束）；法定退休年龄后提取仅 50% 计税（按**首次缴款时**的法定退休年龄锁定）。对新移民的意义：**拿 PR 前（如持 EP 阶段）即可开户**，是 CPF 之外唯一的官方税优储蓄通道。（[IRAS：SRS 缴款与税务减免](https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/special-tax-schemes/srs-contributions) ｜ [MOF：SRS](https://www.mof.gov.sg/news-resources/supplementary-retirement-scheme/)）

---

## 九、保障与身后规划（Providing for Loved Ones）

### 9.1 家属保障计划 DPS

[家属保障计划 DPS（Dependants' Protection Scheme）](https://www.cpf.gov.sg/service/article/what-is-the-dependants-protection-scheme)是一份**定期寿险**：21–65 岁 SC/PR 自动纳保；身故/绝症/全残赔付，**60 岁前最高 7 万、60–65 岁最高 5.5 万新元**，保费可用 CPF 支付（年保费约 18–298 新元）。

DPS 自 **由 [Great Eastern Life（大东方人寿）](https://www.greateasternlife.com/sg/en/personal-insurance/our-products/life-insurance/dependants-protection-scheme.html) 独家承保与管理**（取代此前的 NTUC Income/Great Eastern Life 双承保格局；合约已续至 2028 年 9 月 30 日）。

> 注：DPS、HPS 等为可选/特定条件强制，需留意保障缺口（单边风险、保额是否充足）。

### 9.2 公积金受益人提名（CPF Nomination）

CPF 提名决定会员**身故后公积金如何分配**——常被忽视、却对家庭至关重要。

1. **覆盖范围**：提名涵盖 OA、SA/RA、MA 全部账户余额，以及未用完的 CPF LIFE 年金保费。
2. **不在覆盖内**（归入遗产，另循遗嘱/遗产法处理）：用 CPF 购买的房产、CPFIS 投资及投资账户现金余额、DPS 理赔金。
3. **遗嘱管不了 CPF**：提名**独立于遗嘱**——遗嘱无法分配 CPF 存款，只有提名（或法定继承）决定其归属。
4. **不提名的后果**：存款转交[公共信托局（PTO）](https://www.cpf.gov.sg/member/account-services/providing-for-your-loved-ones/making-a-cpf-nomination)，按无遗嘱继承法（穆斯林按继承证书）分配，**扣行政费、耗时更长**。
5. **两种方式**：现金提名（默认，受益人领现金）；[强化提名计划 ENS](https://www.cpf.gov.sg/member/infohub/cpf-clarifies/clarifications/your-cpf-savings-will-be-distributed-to-your-nominees-in-cash)（款项直接存入受益人 CPF 账户）。
6. **结婚自动撤销提名**：婚后原提名[自动失效](https://www.cpf.gov.sg/service/article/what-happens-to-my-cpf-nomination-upon-marriage)、须重做；离婚则不影响。人生大事后应复核。
7. **特别需求储蓄计划 [SNSS](https://www.cpf.gov.sg/member/account-services/providing-for-your-loved-ones/making-a-cpf-nomination/special-needs-savings-scheme)**：可指定残障子女身故后**按月**领取（而非一次性），保障长期照护。
8. **办理**：年满 16 岁会员凭 Singpass [在线办理/更改](https://www.cpf.gov.sg/member/account-services/providing-for-your-loved-ones/making-a-cpf-nomination)，需两名见证人（非受益人）。

> **对新移民提示**：成为 PR/公民、有 CPF 后即应尽早提名；提名覆盖范围、不覆盖项可参阅[《提名覆盖什么》](https://www.cpf.gov.sg/member/infohub/educational-resources/what-does-your-cpf-nomination-cover)。

---

## 十、专章：从「五险一金」到 CPF——制度对照与落地实务

### 10.1 制度对照

| 维度 | 新加坡 CPF | 中国五险一金 |
|---|---|---|
| 性质 | 完全积累制，纯个人账户 | 社会统筹 + 个人账户，部分现收现付 |
| 覆盖 | 退休/医疗/住房**一体打通** | 养老·医疗·失业·工伤·生育 + 住房公积金**分立** |
| 缴纳对象 | **仅 SC/PR**；外籍工作准证不缴 | 城镇职工强制（含部分外籍） |
| 所有权 | 全部归个人、可继承 | 个人账户归己；**统筹部分进社会池，不归个人** |
| 利率 | 政府保证 2.5%–4% + 额外利息 | 个人账户按政策记账利率 |
| 失业/工伤/生育险 | **无对应项**（另有就业相关补助） | 有 |

### 10.2 缴费率粗略对照

| | 新加坡 CPF（≤55 岁） | 中国（概数，各城市不同） |
|---|---|---|
| 雇主 | 17% | 养老 16% + 医疗约 6–9% + 失业/工伤/生育 + 公积金 5–12% |
| 雇员 | 20% | 养老 8% + 医疗 2% + 失业 0.5% + 公积金 5–12% |
| 合计 | **37%** | 约 40%–50%（雇主端更重） |

> ⚠ 未核实：中国五险一金费率各城市差异大、且随政策调整，上表为量级参考，落地以参保地社保局口径为准。

### 10.3 关键差异提示
- **「住房公积金」≈ CPF 的 OA**：两者都可买房，理念相近；但 CPF 把医疗、退休年金也纳入同一体系，整合度更高。
- **统筹 vs 全自有**：中国养老金有「社会统筹」部分实质是互济资金池；CPF **没有统筹，全是自己的钱**，因此放弃身份时可全额取走（见下章）——这是结构性差异。

### 10.4 拿 PR 之后：自动发生什么（新移民第一年清单）

从五险一金体系转入 CPF 体系，以下事项在拿到 PR 后**自动触发**，无需申请、也无法回避：

| 触发点 | 自动生效事项 |
|---|---|
| 获 PR 身份 | **MediShield Life 自动纳保**（保既往症）；有严重既往症者首 10 年保费 **+30%**，之后与同龄人相同；注意 PR 的保费津贴仅为公民的**一半** |
| 获 PR 身份 | **CareShield Life 强制纳入**——2020 年 10 月 1 日起成为 SC/PR 者**无论出生年份**均强制（2020.10.1–2025.12.31 获身份：未重度失能即纳入；2026.1.1 起获身份：须无失能）。结合保费规则：中年拿 PR 者按「67 岁或缴满 10 年取较迟」缴费 |
| 首月工资缴 CPF | 按**递减费率**入账（见 4.1）；**21–65 岁者随首次工作缴款自动纳入 DPS** 定期寿险（见 9.1） |
| 有 CPF 后尽早 | **CPF 提名不自动**——须主动办理（见 9.2），是清单中唯一需要自己动手、也最常被遗忘的一项 |

以上保险保费均可用 MediSave 支付。（[MediShield Life 保费与津贴](https://www.cpf.gov.sg/member/healthcare-financing/medishield-life/medishield-life-premiums-and-subsidies) ｜ [新 SC/PR 须加入 MediShield Life（MOH）](https://ask.gov.sg/moh/questions/cm2vs61ob001xnhmpyc9qdb3s) ｜ [新 SC/PR 强制加入 CareShield Life（MOH）](https://ask.gov.sg/moh/questions/clpjhuuof001ohipnhae6skqs)）

### 10.5 情景案例：35 岁拿 PR，账户如何滚起来（教学演示）

**设定**：35 岁获 PR，月薪 $8,000（恰为 OW 顶限）、无花红，工作至 55 岁（缴款 20 年）。

**关键假设（全部冻结在 2026 口径，仅为展示机制，非预测）**：
①费率、分配比例、BHS（$79,000）、FRS（$220,400）、利率（OA 2.5% / SMRA 4%）均不随年份调整——现实中 BHS/FRS 每年上调、缴费率有既定上调计划，实际数字必然不同；
②不含额外利息（+1%，实际结果会略高）；利息按年初余额年计、当年缴款年末入账（偏保守）；
③PR 首两年递减费率按全额分配比例等比缩放（官方递减档分配略有差异）；
④**全程未动用 OA 购房**——实际动用后 55 岁余额将大幅低于下表（并触发第七章 7.3 的 P+I 退款机制）。

| 时点 | OA | SA | MA | 说明 |
|---|---|---|---|---|
| 36 岁末（PR 第 1 年） | ~$4,900 | ~$1,600 | ~$2,100 | 递减费率 9%，全年仅缴约 $8,600 |
| 37 岁末（PR 第 2 年） | ~$18,100 | ~$6,100 | ~$7,800 | 递减费率 24% |
| 45 岁末 | ~$198,000 | ~$81,000 | **$79,000（触顶）** | MA 达 BHS，此后每年约 $10,000 溢出自动转 SA |
| 50 岁末 | ~$320,000 | ~$210,000 | $79,000 | SA 因 MA 溢出而加速 |
| 55 岁 | **OA+SA 合计 ~$825,000** | | $79,000 | SA 关闭：**RA 注满 FRS $220,400**，余约 $60 万留 OA 可提取 |

**三个机制性观察**：
1. **前两年是「慢启动」**：递减费率下首两年合计仅缴约 $3.2 万（全额档同期约 $7.1 万）——这就是 4.1 中「是否联合申请全额」的实际差距。
2. **MA 触顶是隐形加速器**：约 45 岁起 MediSave 缴款自动溢出转 SA，医疗账户「满了」反而加快退休储蓄。
3. **此设定下 FRS 轻松达标**：55 岁 RA 注满后对应 65 岁起约 **$1,780/月**（CPF LIFE 标准计划、2026 口径估算，见 5.1 注）；且仍有约 $60 万可自由支配——但请记住这是**未买房**的理想化路径。

> 本案例为教学演示，基于上述冻结假设的算术推演，**不构成对任何实际结果的预测或保证**；个人实际累积取决于工资轨迹、政策调整、购房决策等因素。

---

## 十一、专章：放弃 PR/公民身份、离开新加坡后 CPF 如何处理

### 11.1 决策路径

```mermaid
flowchart TD
    Q{身份状态?} -->|仅持工作准证 EP/SP/WP| N[从未缴 CPF<br/>无可提取]
    Q -->|仍是 SC/PR 但人在海外| K[不能提前取<br/>须真正放弃身份才可]
    Q -->|已放弃公民/PR 身份| C[可关闭账户<br/>全额提取至银行]
    C --> D[OA+SA/RA+MA 全部可取<br/>含 55 岁以下]
```

### 11.2 要点（自 2024 年 4 月 1 日起规则）

1. **可全额提取**：正式放弃公民或 PR 身份后，可关闭 CPF 账户，将 OA、SA/RA、MA **全部余额转入银行账户**——**即使未满 55 岁也可取**。这是 CPF「纯个人账户」属性的直接体现，多数国家养老金做不到。
2. **必须真正放弃身份**：仅长期离境但保留 SC/PR 身份，**不能**提前支取，仍按 55 岁等正常规则。
3. **关户后利率骤降**：账户关闭后未转出的余额停发 CPF 利率，仅按三大本地银行储蓄均值计息——**2024 年 4 月起约 0.05%**（锁定至 2027-03-31）；**2027 年 4 月 1 日起不再计息**。建议尽快转出。
4. **可能被先行扣抵**：公积金局可从余额中**追回欠缴的 MediShield Life / CareShield Life / HPS 等保费或其他欠款**后再发放。
5. **保险随之终止**：放弃身份后，MediShield Life、CareShield Life、DPS、HPS 等保障**全部失效**。
6. **税务**：新加坡对 CPF 提取**不征税**；资金汇入中国**同样无需缴税**（已确认）；外汇申报等具体手续仍建议另行了解。
7. **日后回流**：若日后再成为 SC/PR，**已取出的款项无需退回**。

---

## 十二、要点速览（可直接转演讲提纲）

1. **一句话**：CPF = 强制 + 完全积累 + 个人账户，打通退休·医疗·住房三大需求。
2. **三个账户**：OA（2.5%）管房与投资、SA/RA（4%）管退休、MA（4%）管医疗；55 岁起 SA 关闭、RA 上场。
3. **三个数字（2026）**：缴费率 37%、月薪顶限 8,000、FRS 220,400。
4. **不同身份缴法**：雇员 37%（雇主 17 + 雇员 20）；自雇仅强制 MediSave（NTI > $6,000）；平台工作者 2025 起纳入、5 年过渡至 37%；雇主须按月代缴、次月 14 日前。
5. **退休**：BRS/FRS/ERS 三档 → CPF LIFE 公积金终身入息（可延至 70 岁领，月领最多约 +35%）；55 岁起可无条件提取 $5,000、65 岁起可再取 RA 的 20%；RSS、以房养老（LBS/SHB）补充。
6. **医疗**：MediSave + MediShield Life + CareShield Life 三支柱，外加 IP、ElderFund、Flexi-MediSave。
7. **住房**：OA 购组屋/私宅、HPS 房贷保障、CPF 教育计划。
8. **增值与支持**：RSTU 税减（$8k+$8k）；MRSS/MMSS 政府 1:1 配对；WIS/Silver Support/Majulah 补贴（多限公民）；CPFIS 自主投资。
9. **保障与身后**：DPS 定期寿险；CPF 提名独立于遗嘱、不提名交公共信托局并扣费、结婚自动撤销。
10. **新移民入门**：拿 PR 前不缴 CPF（该阶段唯一官方税优通道是 SRS，非 CPF）；首两年按递减费率（≤55 岁：9% → 24%，第三年 37%）；MediShield Life/CareShield Life/DPS 随身份与首次缴款自动生效，唯 CPF 提名须自己办。
11. **与中国的结构性差异**：多数政府补贴/配对仅限公民、PR 一般不适用；CPF「全自有」、放弃身份可全额取走，与「五险一金」有统筹、不可全取截然不同。

---

## 数据来源（官方来源，截至 2026-07-02 核实）

**缴纳与分配（第四章）**
- [CPF 缴费率变化（2026.1.1）](https://www.cpf.gov.sg/service/article/what-are-the-changes-to-the-cpf-contribution-rates-for-senior-workers-from-1-january-2026) / [普通工资顶限提至 8,000](https://www.cpf.gov.sg/member/infohub/news/media-news/budget-2023-cpf-monthly-salary-ceiling-to-be-raised-to-8000-by-2026)
- PR 递减缴费率：本仓库 PDF《CPFcontributionratesfrom1Jan2026.pdf》Table 2–5（2026.1.1 生效；递减档自 2016.1.1 未变）
- [自雇人士缴款](https://www.cpf.gov.sg/member/growing-your-savings/cpf-contributions/saving-as-a-self-employed-person) / [自雇 MediSave 费率表](https://www.cpf.gov.sg/service/article/what-are-the-medisave-contribution-rates-for-self-employed-persons-seps) / [平台工作者缴款](https://www.cpf.gov.sg/member/growing-your-savings/cpf-contributions/saving-as-a-platform-worker) / [平台缴费率](https://www.cpf.gov.sg/employer/platform-operators/obligations/how-much-cpf-contributions-to-pay-platform-workers)
- [雇主义务](https://www.cpf.gov.sg/employer/employer-obligations) / [缴款到期日](https://www.cpf.gov.sg/service/article/when-is-the-due-date-to-submit-cpf-contributions) / [逾期利息计算](https://www.cpf.gov.sg/service/article/how-does-cpf-board-calculate-interest-on-late-payment)

**账户与利率（第三章）**
- [CPF 利率如何决定](https://www.cpf.gov.sg/service/article/how-are-cpf-interest-rates-determined) / [2026 Q1 利率与 BHS 新闻稿（含挂钩公式）](https://www.cpf.gov.sg/member/infohub/news/news-releases/cpf-interest-rates-from-1-january-to-31-march-2026-and-basic-healthcare-sum-for-2026)

**退休（第五章）**
- [退休存款 BRS/FRS/ERS](https://www.cpf.gov.sg/service/article/what-are-the-retirement-sums-basic-retirement-sum-brs-full-retirement-sum-frs-and-enhanced-retirement-sum-ers) / [ERS 2026 变化](https://www.cpf.gov.sg/service/article/what-is-the-change-to-the-enhanced-retirement-sum-in-2026)
- [55–64 岁提取规则](https://www.cpf.gov.sg/service/article/how-much-cpf-savings-can-i-withdraw-from-age-55-to-64) / [65 岁起提取 20%](https://www.cpf.gov.sg/service/article/how-much-cpf-savings-can-i-withdraw-from-age-65) / [延迟领取至 70 岁（65 岁里程碑）](https://www.cpf.gov.sg/member/retirement-income/milestones/reaching-age-65)
- [CPF LIFE 计划](https://www.cpf.gov.sg/service/article/what-are-the-cpf-life-plans-available-and-which-is-the-right-plan-for-me) / [屋契回购 LBS 与以房变现](https://www.cpf.gov.sg/member/infohub/educational-resources/boost-your-retirement-by-monetising-your-flat)

**医疗（第六章）**
- [MediShield Life](https://www.cpf.gov.sg/member/healthcare-financing/medishield-life) / [CareShield Life](https://www.cpf.gov.sg/member/healthcare-financing/careshield-life) / [医疗融资总览（含 Flexi-MediSave / IP / MediSave Care）](https://www.cpf.gov.sg/member/healthcare-financing)
- [CareShield Life 保费与缴费年期](https://www.cpf.gov.sg/member/healthcare-financing/careshield-life/careshield-premiums-and-subsidies) / [MediShield Life 保费与津贴（含新 SC/PR 附加保费）](https://www.cpf.gov.sg/member/healthcare-financing/medishield-life/medishield-life-premiums-and-subsidies)

**住房与教育（第七章）**
- [公共住房计划（用 CPF 购房）](https://www.cpf.gov.sg/member/home-ownership/using-your-cpf-to-buy-a-home) / [HPS 房屋保障计划](https://www.cpf.gov.sg/member/home-ownership/protecting-against-losing-your-home) / [CPF 教育计划](https://www.cpf.gov.sg/service/article/what-is-the-cpf-education-loan-scheme)
- [购房可用多少 CPF（VL/WL）](https://www.cpf.gov.sg/service/article/how-much-cpf-savings-can-i-use-for-my-property-purchase) / [卖房/转让时的 CPF 退款（P+I）](https://www.cpf.gov.sg/member/home-ownership/using-your-cpf-to-buy-a-home/cpf-refund-when-selling-or-transferring-property)
- [EHG 购屋津贴与 PHG 指南（CPF Board，2025-05-09）](https://www.cpf.gov.sg/member/infohub/educational-resources/a-guide-to-enhanced-cpf-housing-and-proximity-grant)

**增值与政府支持（第八章）**
- [RSTU 退休填补与税务减免](https://www.cpf.gov.sg/member/growing-your-savings/saving-more-with-cpf/top-up-to-enjoy-higher-retirement-payouts) / [MRSS 配对退休存款](https://www.cpf.gov.sg/member/growing-your-savings/government-support/matching-grant-for-retirement) / [MMSS 配对保健储蓄](https://www.cpf.gov.sg/member/growing-your-savings/government-support/medisave-matching)
- [更多人合资格 MRSS/MMSS（新闻稿）](https://www.cpf.gov.sg/member/infohub/news/news-releases/more-singaporeans-eligible-for-matching-government-grants-for-cash-top-ups-to-boost-retirement-and-healthcare-savings) / [WIS 就业入息补助](https://www.cpf.gov.sg/member/growing-your-savings/government-support/workfare-income-supplement) / [Silver Support 银发补贴](https://www.cpf.gov.sg/member/retirement-income/government-support/silver-support-scheme) / [Budget 2026 重点](https://www.cpf.gov.sg/member/infohub/news/cpf-related-announcements/budget-highlights-2026)
- [CPFIS 公积金投资计划](https://www.cpf.gov.sg/member/growing-your-savings/earning-higher-returns/investing-your-cpf-savings) / [自愿房屋退款 VHR](https://www.cpf.gov.sg/member/growing-your-savings/saving-more-with-cpf/make-a-voluntary-housing-refund)

**保障与身后（第九章）**
- [DPS 家属保障计划](https://www.cpf.gov.sg/service/article/what-is-the-dependants-protection-scheme) / [DPS 承保方 Great Eastern Life（大东方人寿）](https://www.greateasternlife.com/sg/en/personal-insurance/our-products/life-insurance/dependants-protection-scheme.html) / [CPF 续约 Great Eastern 至 2028（新闻稿）](https://www.cpf.gov.sg/member/infohub/news/news-releases/cpf-board-extends-great-eastern-lifes-contract-dependants-protection-scheme-administrator-to-2028)
- [公积金受益人提名 CPF Nomination](https://www.cpf.gov.sg/member/account-services/providing-for-your-loved-ones/making-a-cpf-nomination) / [提名覆盖什么](https://www.cpf.gov.sg/member/infohub/educational-resources/what-does-your-cpf-nomination-cover) / [SNSS 特别需求储蓄](https://www.cpf.gov.sg/member/account-services/providing-for-your-loved-ones/making-a-cpf-nomination/special-needs-savings-scheme)

**新移民与离境（第十、十一章）**
- [新 SC/PR 须加入 MediShield Life（MOH ask.gov.sg）](https://ask.gov.sg/moh/questions/cm2vs61ob001xnhmpyc9qdb3s) / [新 SC/PR 强制加入 CareShield Life（MOH ask.gov.sg）](https://ask.gov.sg/moh/questions/clpjhuuof001ohipnhae6skqs)
- [离开新加坡关闭账户](https://www.cpf.gov.sg/member/account-services/account-closure/closing-your-account-when-you-leave-singapore) / [放弃身份后 CPF 处理](https://www.cpf.gov.sg/service/article/what-happens-to-my-cpf-account-if-i-am-no-longer-a-singapore-citizen-or-permanent-resident)

**CPF 体系之外（MOM / IRAS / MOF）**
- [MOM 退休年龄（64 岁，2026.7.1 起）](https://www.mom.gov.sg/employment-practices/retirement) / [MOM 重新雇佣（69 岁，2026.7.1 起）](https://www.mom.gov.sg/employment-practices/re-employment)（2026-07-02 核实）
- [IRAS：SRS 缴款与税务减免（非 CPF）](https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/special-tax-schemes/srs-contributions) / [MOF：SRS 计划](https://www.mof.gov.sg/news-resources/supplementary-retirement-scheme/)
