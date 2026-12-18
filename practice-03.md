---
layout: exercise-list
title: 第三讲题单
permalink: /practice-03.html
anchor: third
oj: https://oj.wust-acm.top/contest/702/problems
---

共 20 题。点击题名可查看题意或原题，提交时请以本讲 OJ 的输入输出格式和数据范围为准。

[下载全部 20 篇题解（Markdown 压缩包）](materials/solutions-43-62.zip)

1. <span id="q43"></span>[买商品](#shopping)　·　[查看题解](solutions-03/43.html)
2. <span id="q44"></span>[排队接水](#water)　·　[查看题解](solutions-03/44.html)
3. <span id="q45"></span>[活动安排](#activities)　·　[查看题解](solutions-03/45.html)
4. <span id="q46"></span>[3074. 重新分装苹果 - 力扣（LeetCode）](https://leetcode.cn/problems/apple-redistribution-into-boxes/description/)　·　[查看题解](solutions-03/46.html)
5. <span id="q47"></span>[3627. 中位数之和的最大值 - 力扣（LeetCode）](https://leetcode.cn/problems/maximum-median-sum-of-subsequences-of-size-3/description/)　·　[查看题解](solutions-03/47.html)
6. <span id="q48"></span>[561. 数组拆分 - 力扣（LeetCode）](https://leetcode.cn/problems/array-partition/description/)　·　[查看题解](solutions-03/48.html)
7. <span id="q49"></span>[2037. 使每位学生都有座位的最少移动次数 - 力扣（LeetCode）](https://leetcode.cn/problems/minimum-number-of-moves-to-seat-everyone/description/)　·　[查看题解](solutions-03/49.html)
8. <span id="q50"></span>[20. 有效的括号 - 力扣（LeetCode）](https://leetcode.cn/problems/valid-parentheses/description/)　·　[查看题解](solutions-03/50.html)
9. <span id="q51"></span>[844. 比较含退格的字符串 - 力扣（LeetCode）](https://leetcode.cn/problems/backspace-string-compare/description/)　·　[查看题解](solutions-03/51.html)
10. <span id="q52"></span>[好串](https://ac.nowcoder.com/acm/problem/21874)　·　[查看题解](solutions-03/52.html)
11. <span id="q53"></span>[P4387 【深基15.习9】验证栈序列 - 洛谷](https://www.luogu.com.cn/problem/P4387)　·　[查看题解](solutions-03/53.html)
12. <span id="q54"></span>[P1996 约瑟夫问题 - 洛谷](https://www.luogu.com.cn/problem/P1996)　·　[查看题解](solutions-03/54.html)
13. <span id="q55"></span>[NOIP 2010 提高组 机器翻译 - 洛谷](https://www.luogu.com.cn/problem/P1540) · [简明题意](#translation)　·　[查看题解](solutions-03/55.html)
14. <span id="q56"></span>[集合操作](#set)　·　[查看题解](solutions-03/56.html)
15. <span id="q57"></span>[P5250 【深基17.例5】木材仓库 - 洛谷](https://www.luogu.com.cn/problem/P5250)　·　[查看题解](solutions-03/57.html)
16. <span id="q58"></span>[合并表记录](https://www.nowcoder.com/practice/de044e89123f4a7482bd2b214a685201)　·　[查看题解](solutions-03/58.html)
17. <span id="q59"></span>[P5266 【深基17.例6】学籍管理 - 洛谷](https://www.luogu.com.cn/problem/P5266)　·　[查看题解](solutions-03/59.html)
18. <span id="q60"></span>[P3378 【模板】堆 - 洛谷](https://www.luogu.com.cn/problem/P3378)　·　[查看题解](solutions-03/60.html)
19. <span id="q61"></span>[NOIP 2004 提高组 合并果子 - 洛谷](https://www.luogu.com.cn/problem/P1090)　·　[查看题解](solutions-03/61.html)
20. <span id="q62"></span>[P1168 中位数 - 洛谷](https://www.luogu.com.cn/problem/P1168)　·　[查看题解](solutions-03/62.html)

## 第 1 题 · 买商品
{: #shopping}

商店里有 n 件商品，第 i 件售价为 aᵢ 元。你有 m 元，每件商品最多买一次。总价不超过 m 元，最多能买几件？

n ≤ 10⁵，m 和每件商品的价格均不超过 10⁹ 元。

例如，有 10 元，四件商品分别卖 6、2、3、4 元。买下 2、3、4 元的三件商品共花 9 元，四件全买需要 15 元，所以答案是 3。

## 第 2 题 · 排队接水
{: #water}

n 个人同时到达，只有一个水龙头。第 i 个人接水需要 aᵢ 分钟。每人从到达到开始接水的这段时间算作等待时间。怎样排队，才能让所有人的等待时间之和最小？求这个最小值。

n ≤ 10⁵，每人接水时间不超过 10⁹ 分钟。

例如，三个人按 1、2、4 分钟的顺序接水，分别等待 0、1、3 分钟，共等 4 分钟。

## 第 3 题 · 活动安排
{: #activities}

有 n 场活动，每场活动从 l 时刻开始，到 r 时刻结束。你一次只能参加一场活动，选中的活动必须全程参加。上一场结束时可以立刻参加下一场。最多能参加几场？开始和结束时间均不超过 10⁹。

例如，三场活动的时间分别为 1～4、3～5、4～7。可以参加第一场和第三场，共 2 场。

## 第 13 题 · 机器翻译
{: #translation}

翻译程序最多记住 m 个不同的单词。按顺序读入单词，记得的词直接翻译，忘了或没见过的词要查一次词典再记住。如果已满，先移除最早记住的词。直接翻译不会改变顺序。翻译完全文，一共查了几次词典？

## 第 14 题 · 集合操作
{: #set}

从一个空集合开始，依次处理四种操作。插入、删除和查询针对整数 x。

- `insert` 插入 x。如果 x 已在集合中，集合保持不变。
- `erase` 删除 x。如果 x 不在集合中，集合保持不变。
- `count` 查询 x 是否在集合中。在则输出 1，否则输出 0。
- `size` 输出集合中不同整数的个数。

例如，依次插入 5、5、8，此时集合大小为 2。删除 5 后再查询 5，结果为 0，集合大小为 1。
