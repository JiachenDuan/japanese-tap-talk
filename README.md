# 片假名点读

手机友好的片假名点读学习网页。点击每个片假名听发音，每个片假名配 3 个常用词例。

## 本地启动

```bash
cd /Users/keki/.openclaw/workspace/japanese-tap-talk
python3 -m http.server 4173
```

然后打开 <http://localhost:4173>。

## 功能

- 基础片假名、浊音、半浊音分组
- 每个片假名 3 个常用词例，包含罗马音和中文意思
- 点片假名或词例都可朗读
- 日语系统语音朗读，正常/慢速可切换
- 可开启读 3 遍、收藏、自测隐藏答案、搜索
- 今日点读进度保存在浏览器本地
- PWA 离线缓存，可添加到手机主屏幕

> 发音依赖设备自带的 `ja-JP` 语音。iPhone/Safari 和 Android/Chrome 的日语声音通常最好。
