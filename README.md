# 课程网站编辑指南

在 gh-pages 分支修改 Markdown 并提交，GitHub Pages 自动生成网页。

- 首页介绍：index.md
- 两讲的介绍：_lessons/1.md 和 _lessons/2.md 中的 description
- 七讲安排：_lessons/，每讲一篇，可改标题、正文和课件链接 slides、OJ 题单 oj 和 B 站回放 replay。冒号后粘贴完整网址，留空则隐藏；order 控制展示顺序
- 听课须知：_faq/，每个问题一篇
- 练习：_problems/，每题一篇。新增题目可复制一篇并换文件名和 number；group 可填 lesson、practice、extend。
- 替换课件：上传到 materials/，沿用原文件名即可。

本地完整预览需 Jekyll，运行 jekyll serve。
