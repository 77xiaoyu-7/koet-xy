# KOET XY · Merry Christmas

极光之下的 3D 交互圣诞树，代码全部原创，用 Three.js 实时渲染。

## 功能

- 雪山、极光夜空、飘雪与粒子星尘，程序化生成的圣诞树、灯串、彩球、礼盒
- 拖动旋转，滚轮 / 双指缩放，按住画面星光绽放
- 圣诞树 / 星光漂浮两种模式，灯光主题、雪花密度、彩球数量可调
- 上传照片存浏览器 IndexedDB，以 3D 金色相框挂在树旁，可删除
- 定制名字与祝福语，圣诞倒计时
- 生成分享链接（照片与祝福存 Cloudflare Worker + KV，30 天有效），朋友点开即可看到
- 上传本地音乐播放
- 摄像头手势控制（MediaPipe Hands，视频只在本地处理）：食指移动旋转、捏合绽放、张掌切换模式

## 本地运行

需要 Node.js 20+。

```bash
npm install
npm run dev
```

生产构建：`npm run build`，产物在 `dist/`。

## 部署

推送到 GitHub 后，`.github/workflows/pages.yml` 会自动构建并发布到 GitHub Pages。
