---
title: "中四 DSE ICT：Python While 與 For 迴圈演算法精析"
date: 2026-12-21
category: "DSE ICT 必修"
dse_module: "Module D 演算法"
difficulty: "實戰進階 ★★☆"
is_protected: false
summary: "詳細解析計數迴圈與條件迴圈的考評陷阱，包含旗標變數與無窮迴圈的關鍵除錯技巧。"
---

# 課題重點概述

在 DSE ICT 考試中，迴圈演算法是每年必考的核心觀念。

## 1. 核心觀念比對

| 迴圈種類 | 適用場景 | 終止條件控制機制 |
|---|---|---|
| **For Loop** | 已知執行次數（如遍歷陣列或字串） | 計數器抵達上限值自動終止 |
| **While Loop** | 未知執行次數（依賴輸入狀態或特定條件） | 狀態變更使布林條件變為 `False` |

## 2. 演算法範例

```python
# 輸入正整數求總和，輸入負數即終止
def sum_positive_numbers():
    total = 0
    while True:
        val = int(input("請輸入正整數: "))
        if val < 0:
            break
        total += val
    return total

print("累計總和為:", sum_positive_numbers())
