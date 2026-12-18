---
title: KeyTrace
subtitle: 基于科学算法和日常记录的打字练习工具
status: stable
order: 2
icon: ''
summary: 在 keyre 基础引擎之上扩展中文双拼与全拼学习；进一步自研 Windows 键盘监控程序，通过算法分析日常真实打字中的弱键，生成针对性训练。
tags:
  - 效率
  - 打字练习
  - 自适应算法
architecture: ''
repoUrl: https://github.com/428581985-cyber/keytrace
demoUrl: ''
cover: ''
updatedAt: 2026-12
featured: true
---

## 为什么做

我真正使用电脑的时间不算长，我是等到我高中毕业以后（2026-06）才拥有的个人笔记本电脑真正的去使用，在这之前我都没有高强度的使用实体键盘过，所以我对于打字还是相对生疏的。

我曾经尝试过主流的练习打字的网站和服务，比如说[打字鸭](https://daziya.com/)，还有口碑一直很好的一个开源产品[Keybr](https://www.keybr.com)。但是他们都有问题：

先说打字鸭，它界面偏旧，不够简约现代；算法也偏机械，只是集中重复少量按键的排列组合，不符合日常打字的真实频率。还有不用多说的一些广告和付费功能。我选择它的理由是它可以练习双拼。

Keybr，我其实挺喜欢的，因为它的界面美观简洁，而且有一套强大的算法使得你可以对一个按键形成肌肉记忆，就是不断地练习其中一个按键直到你足够熟悉它。但是这个产品也是有缺点的，它也有广告，而且不可以练习中文和双拼。

| 产品 | KeyTrace | Keybr | 打字鸭 |
| --- | --- | --- | --- |
| 开源 | ✓ | ✓ | ✗ |
| 支持中文 | ✓ | ✗ | ✓ |
| 算法科学 | ✓ | ✓ | ✗ |
| 界面美观 | ✓ | ✓ | ✗ |
| 无广告 | ✓ | ✗ | ✗ |
| 日常打字反馈 | ✓ | ✗ | ✗ |

所以我就基于 Keybr 的框架做了 KeyTrace：加入中文和双拼，并自研了日常打字监控程序来动态调整训练队列，无广告，界面简洁。

## 实机演示

### 英文练习页面

<figure><img src="/images/keytrace%E8%8B%B1%E6%96%87%E7%BB%83%E4%B9%A0.webp" alt=""><figcaption>英文练习展示</figcaption></figure>

### 中文练习页面（小鹤双拼）

<figure><img src="/images/keytrace%E4%B8%AD%E6%96%87%E9%A1%B5%E9%9D%A2.webp" alt=""><figcaption>中文练习展示</figcaption></figure>

### 键盘监控功能

<figure><img src="/images/demo-mini-hud.gif" alt=""><figcaption>日常打字迷你悬浮监控</figcaption></figure>

## 设计亮点

1. **全场景练习**：支持中文、英文、双拼、代码、数字键全场景练习。
2. **Windows 底层输入采集**：自研 Windows 键盘监控程序，从真实日常打字流中收集击键表现；仅在本地统计单键耗时与出错率，不记录明文内容、不上传云端。
3. **高效算法反哺练习**：通过算法识别日常高频出错或迟滞的弱键，动态反馈到练习队列中，实现“缺什么练什么”。
