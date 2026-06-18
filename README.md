# 日语点读 · Tap Japanese

手机友好的日语常用对话点读学习网页。

## 本地启动

```bash
cd /Users/keki/.openclaw/workspace/japanese-tap-talk
python3 -m http.server 4173
```

然后打开 <http://localhost:4173>。

## 功能

- 80 句高频日语，按场景分类
- 默认每天只显示 5 句，降低记忆负担
- 极简模式只显示日语、英文和播放，详情按需展开
- 问句附带可点读的自然回复建议
- 日语系统语音朗读，正常/慢速可切换
- 单句循环三遍
- 假名、罗马音、英文解释
- 收藏、自测隐藏答案、搜索
- 今日练习进度保存在浏览器本地
- PWA 离线缓存，可添加到手机主屏幕

> 发音依赖设备自带的 `ja-JP` 语音。iPhone/Safari 和 Android/Chrome 的日语声音通常最好。
