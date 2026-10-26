# 数学资料与演示边界

核对日期：2026-10-26（Asia/Shanghai）。原始来源链接需联网；页面运行不依赖它们。

## 来源

- [Clay 千禧年七题清单](https://www.claymath.org/millennium-problems/)：七题集合、每题奖金与分类。当前页面将庞加莱列为 Solved、Navier–Stokes 列为 Active，其他五题为 Unsolved。按这个明确分类呈现，不能把 Active 自动写成已获认可的解决。
- [Clay 黎曼猜想](https://www.claymath.org/millennium/riemann-hypothesis/)：非平凡零点、临界线与素数分布的关联。
- [LMFDB 零点数据库](https://www.lmfdb.org/zeros/zeta/)：进一步查阅零点数据的入口；本页前 8 个正虚部零点为手工内置的标准舍入值，探针不调用数据库、不实时计算 ζ。
- [Clay P vs NP](https://www.claymath.org/millennium/p-vs-np/)：易验证与易求解的区别；页面用子集和做有限实例。
- [Clay Navier–Stokes](https://www.claymath.org/millennium/navier-stokes-equation/)：Active 状态，页面附官方 Fefferman 正式题述入口。
- [Clay 霍奇猜想](https://www.claymath.org/millennium/hodge-conjecture/)：代数循环与有理霍奇类的关系。
- [Clay BSD](https://www.claymath.org/millennium/birch-and-swinnerton-dyer-conjecture/)：椭圆曲线、有理点与分析函数的联系。页面采用标准 L(E,s) 与秩的表述，不将有限域点数混同于秩。
- [Clay 杨–米尔斯](https://www.claymath.org/millennium/yang-mills-the-maths-gap/)：严格量子理论构造与正质量间隙两个要求。
- [Clay 庞加莱](https://www.claymath.org/millennium/poincare-conjecture/)：已解状态，佩雷尔曼与 Ricci 流路线。
- [Helfgott, The ternary Goldbach conjecture is true](https://arxiv.org/abs/1312.7748)：弱哥德巴赫（奇数大于 5 的三素数表示）的证明。
- [陈景润，1966 年原始公告](https://www.sciengine.com/doi/pdf/8663c8f4bb65481c80325a4101d215ac)：充分大的偶数为一个素数与至多两个素数之积的和。1973 年完整论文 DOI 为 10.1360/YA1973-16-2-157；其站点本轮读取失败，页面改用可读取的原始公告。
- [Polymath, Variants of the Selberg sieve…](https://arxiv.org/abs/1407.4897)：无条件 H₁≤246，及筛法的奇偶障碍；并不证明孪生素数。
- [Maynard, Small gaps between primes](https://annals.math.princeton.edu/wp-content/uploads/annals-v181-n1-p07-p.pdf)：有界素数间距研究原论文。
- [陶哲轩，Almost all Collatz orbits attain almost bounded values](https://terrytao.wordpress.com/2019/09/10/almost-all-collatz-orbits-attain-almost-bounded-values/)：2019 年结果及对数密度限定；不能改写成所有轨道到达 1。

## 页面原创组织与推演

通俗比喻、实验布局、互动程序与 AI 研究路线为本项目组织编写。研究路线借鉴圆法、筛法、正性与谱模型、下降证书、复杂度下界、先验估计、代数循环、Selmer 方法和量子场连续极限等已知方向；不声称提出原创突破或证明。

## 不可混用的证据

1. 哥德巴赫、孪生素数、考拉兹、子集和、模 p 点计数：有限范围真实计算。
2. 黎曼：已知零点的舍入坐标展示，不是 ζ 数值求根器。
3. Navier–Stokes：二维人为解析向量场，不是三维 PDE 模拟。
4. 霍奇：预设类别与几何图案的概念对应，不是真实上同调。
5. 杨–米尔斯：人为设置的能级，不是量子场论计算。
6. 庞加莱：二维球面/环面上的缩圈隐喻，不是三维流形证明。

AI 不能从这些演示中推出一般结论；正式证明还要覆盖无限情形、全部允许输入或严格极限。


## 已解难题展区 · 2026-10-26 扩展

- [Wiles, Modular elliptic curves and Fermat’s Last Theorem (1995)](https://annals.math.princeton.edu/1995/141-3/p01) 与 [Taylor–Wiles 配套论文](https://annals.math.princeton.edu/1995/141-3/p02)：费马大定理的模性路线。页面只给出 Frey / Ribet / 半稳定模性反证链的概括，不声称复现技术证明。
- [Gonthier, A computer-checked proof of the Four Colour Theorem](https://www.microsoft.com/en-us/research/wp-content/uploads/2012/10/4colproof.pdf) 与 [Appel–Haken 原证明专著](https://doi.org/10.1090/conm/098)：最小反例、放电法、不可避免构形、可约性及机器验证。历史上初始证明于 1976 年完成；文献有后续出版时间。页面四区地图的邻接图是 K₄；计算仅核验这一实例。
- [Hales, The Kepler conjecture (1998)](https://arxiv.org/abs/math/9811078) 与 [Hales 等, A formal proof of the Kepler conjecture (2017)](https://doi.org/10.1017/fmp.2017.1)：上密度 π/√18 与 Flyspeck（2014 年完成，2017 年论文发表）。几何评分与全局界不可误写为“每个局部 Voronoi 单元都不超过晶格密度”；页面已避免这种简化。球堆投影是展示，不执行严格区间算术或形式化证明。
- [Mihăilescu, Primary cyclotomic units and a proof of Catalan’s conjecture (2004)](https://doi.org/10.1515/crll.2004.048) 与 [作者 2002 年解题报告摘要](https://www.math.mcgill.ca/darmon/qvnts/2002/mihailescu.html)：唯一相邻非平凡正整数幂 8、9。双 Wieferich 条件只是必要约束，不单独等价于完成证明；解法讲解只给出归约、约束与分圆单位方法的高层逻辑。
- [Matiyasevich, Scholarpedia: Matiyasevich theorem](https://www.scholarpedia.org/article/Matiyasevich_theorem) 与 [Martin Davis 为原著所写序言](https://logic.pdmi.ras.ru/~yumat/H10Pbook/foreword.htm)：DPRM 定理与 1970 年否定解答。页面只讨论整数解。有限网格空搜索为“未判定”；x²+y²=3 的模 4 证明另行给出，不能被误认为普适判定器。
- [Helfgott, The ternary Goldbach conjecture is true](https://arxiv.org/abs/1312.7748)：所有奇整数 N>5 的三素数表示、圆法、主弧/次弧估计与严格有限核验。页面不模拟主次弧误差数字，不把演示到 501 称为完整证明。
- [Clay 庞加莱与原始论文入口](https://www.claymath.org/millennium/poincare-conjecture/)：Perelman 2002—2003、Hamilton 的 Ricci 流背景及相关解释。页面新增有限时间消失与拓扑追踪的概括。二维缩圈仍只是一种入口，不是真正的三维 Ricci 流求解。

所有解法导览标为人类已知证明的科普概括。AI 负责拆解讲解、编写有限实验，不冒称这些定理的新发现或完整机器检验证书。
