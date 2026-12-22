# Lily Yang · 小羊个人作品集

双语互动展厅。首页支持有声、静音及直接浏览。保留五类项目和独立作品链接。

- [展厅](https://yllld8848lilyang.github.io/lily-portfolio-gallery/)
- [精选案例及完整目录](https://yllld8848lilyang.github.io/lily-portfolio-gallery/opening/#/work)
- [关于我与能力地图](https://yllld8848lilyang.github.io/lily-portfolio-gallery/opening/#/about)
- [在线体验](https://yllld8848lilyang.github.io/lily-portfolio-gallery/opening/#/experiences)
- [项目之外](https://yllld8848lilyang.github.io/lily-portfolio-gallery/opening/#/notes)

## 维护

在仓库根目录运行 `python3 -m http.server 8000`，打开 `http://localhost:8000/opening/`。
用 `node opening/pack.cjs` 构建离线 HTML。外部项目链接仍需要网络。

- `opening/editorial.js` 管理精选项目、能力地图、复盘、评测设计和笔记。
- `opening/main.js` 控制展厅、目录筛选、路由和交互试阅。
- `前期参考/素材核对/data.js`、`opening/english.js` 管理中英文项目资料，`opening/process.js` 管理各案例的细节。
