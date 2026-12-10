---
layout: exercise-list
title: 第二讲题单
permalink: /practice-02.html
---
1.  [P8218 【深进1.例1】求区间和 - 洛谷](https://www.luogu.com.cn/problem/P8218) 
2.  [3427. 变长子数组求和 - 力扣（LeetCode）](https://leetcode.cn/problems/sum-of-variable-length-subarrays/description/) 
3.  [2559. 统计范围内的元音字符串数 - 力扣（LeetCode）](https://leetcode.cn/problems/count-vowel-strings-in-ranges/description/) 
4.  [Codeforces1539B ](https://codeforces.com/problemset/problem/1539/B) 
5.  [1310. 子数组异或查询 - 力扣（LeetCode）](https://leetcode.cn/problems/xor-queries-of-a-subarray/) 
6.  [3152. 特殊数组 II - 力扣（LeetCode）](https://leetcode.cn/problems/special-array-ii/description/) 
7.  [矩形区域求和](#rectangle)
8.  [3070. 元素和小于等于 k 的子矩阵的数目 - 力扣（LeetCode）](https://leetcode.cn/problems/count-submatrices-with-top-left-element-and-sum-less-than-k/description/) 
9.  [P2367 语文成绩 - 洛谷](https://www.luogu.com.cn/problem/P2367) 
10.  [1893. 检查是否区域内所有整数都被覆盖 - 力扣（LeetCode）](https://leetcode.cn/problems/check-if-all-the-integers-in-a-range-are-covered/description/) 
11.  [35. 搜索插入位置 - 力扣（LeetCode）](https://leetcode.cn/problems/search-insert-position/description/) 
12.  [34. 在排序数组中查找元素的第一个和最后一个位置 - 力扣（LeetCode）](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/description/) 
13.  [1385. 两个数组间的距离值 - 力扣（LeetCode）](https://leetcode.cn/problems/find-the-distance-value-between-two-arrays/description/) （n增大到1e5）
14.  [2300. 咒语和药水的成功对数 - 力扣（LeetCode）](https://leetcode.cn/problems/successful-pairs-of-spells-and-potions/description/) 
15.  [1283. 使结果不超过阈值的最小除数 - 力扣（LeetCode）](https://leetcode.cn/problems/find-the-smallest-divisor-given-a-threshold/description/) 
16. [H 指数 II](https://leetcode.cn/problems/h-index-ii/)
17. [分割数组的最大值](https://leetcode.cn/problems/split-array-largest-sum/)
18.  [3281. 范围内整数的最大得分 - 力扣（LeetCode）](https://leetcode.cn/problems/maximize-score-of-numbers-in-ranges/description/)

## 第 7 题 · 矩形区域求和
{: #rectangle}

给定一个整数矩阵。每次询问给出一个矩形的左上角和右下角，求矩形内所有元素之和，包含边界。

**输入**　第一行输入行数 n、列数 m、询问数 q。接下来 n 行各有 m 个整数。最后 q 行各有四个整数 r1、c1、r2、c2，行列从 1 开始编号。两个角均在矩阵内，且 r1 ≤ r2、c1 ≤ c2。

**输出**　每次询问输出一行，表示该矩形的元素和。

**范围**　1 ≤ n, m ≤ 1000，1 ≤ q ≤ 100000，元素绝对值不超过 1000000。

**样例输入**

    2 3 2
    1 2 3
    4 5 6
    1 2 2 3
    2 1 2 1

**样例输出**

    16
    4
