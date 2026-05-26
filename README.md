# AI Navigator

一个可直接运行的 AI 工具导航网站模板，包含：

- 工具分类筛选
- 关键词搜索
- 精选工具推荐
- 顶部、侧边栏、列表中部广告位
- 响应式浅色界面

## 运行

直接双击 `index.html` 即可打开。

也可以用本地静态服务运行：

```bash
python3 -m http.server 8080
```

然后访问：

```text
http://localhost:8080
```

## 修改工具数据

工具列表在 `app.js` 的 `tools` 数组里。复制一个对象并修改 `name`、`category`、`description`、`tags`、`url` 和 `color` 即可新增工具。

广告位在 `index.html` 中搜索 `广告位 A`、`广告位 B`、`广告位 C`，替换对应内容即可。
