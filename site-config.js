/* Public content only. Keep project names, capabilities and links factual. */
window.SITE_CONFIG = {
  projects: [
    { id: 'chihayascaling', name: 'ChihayaScaling', category: 'desktop', label: 'new', image: 'images/product/chihayascaling.png',
      description: { zh: 'Windows 实时插帧与空间缩放工具，支持 DirectX 11 和 12。源码已在 GitHub 公开。', en: 'Open-source real-time frame generation and spatial scaling for Windows with DirectX 11 and 12.' },
      routes: [
        { name: { zh: '下载稳定版', en: 'Latest stable release' }, url: 'https://github.com/tomh500/ChihayaScaling/releases/latest' },
        { name: { zh: 'GitHub 源码', en: 'Source on GitHub' }, url: 'https://github.com/tomh500/ChihayaScaling' }
      ]
    },
    { id: 'ninaui', name: 'NinaUI', category: 'development', label: 'new', image: 'images/product/ninaui.svg',
      description: { zh: '跨平台 C++ UI 库。通过统一的头文件和语法创建窗口与控件，底层直接调用 Windows 的 Win32 API 或 Ubuntu 的 GTK 4。', en: 'An open-source C++ UI library with one header and shared syntax for native Win32 controls on Windows and GTK 4 widgets on Ubuntu.' },
      url: 'https://github.com/tomh500/NinaUI'
    },
    { id: 'aeluratool', name: '遥汐工具箱 · AeluraTool', category: 'desktop', label: 'hot', image: 'images/product/aeluratool.png',
      description: { zh: '开源 Windows 桌面工具箱，支持快速检索文件、搜索工具和自定义全局快捷键。', en: 'An open-source Windows toolkit with fast file lookup, tool search and customizable global shortcuts.' },
      routes: [
        { name: 'Microsoft Store', url: 'https://apps.microsoft.com/detail/9NJ6F088PGHK' },
        { name: { zh: 'GitHub 源码', en: 'Source on GitHub' }, url: 'https://github.com/tomh500/AeluraTool' }
      ]
    },
    { id: 'ccdmanager', name: 'CCDManager V3', category: 'desktop', image: 'images/product/ccdmanager.png',
      description: { zh: '用 C++ 重写的 Windows 进程管理器。实时查看 CPU 和内存占用，按程序设置 CPU 亲和性、优先级和效率模式。', en: 'A Windows process manager rewritten in C++. Monitor CPU and memory usage and set affinity, priority and efficiency mode per app.' },
      note: { zh: 'Windows x64 · 解压后运行 SquareProcessManager.exe（内部版本 2.0.1）。', en: 'Windows x64 · Extract and run SquareProcessManager.exe (internal version 2.0.1).' },
      routes: [{ name: { zh: '下载 V3 · Windows x64 ZIP', en: 'Download V3 · Windows x64 ZIP' }, url: '/downloads/CCDManager-V3-x64.zip' }]
    },
    { id: 'screenshotplus', name: 'ScreenShotPlus', category: 'desktop', label: 'legacy', image: 'images/product/screenshotplus.svg',
      description: { zh: 'Windows 10/11 便携截图工具。框选自动保存 PNG，支持文字、箭头与马赛克标注，浮动预览可直接拖拽分享。', en: 'A portable screenshot tool for Windows 10/11. Capture to PNG, annotate with text, arrows and mosaic, and drag the floating preview to share.' },
      note: { zh: 'Windows x64 · 当前提供 Nightly 预发布版，无需安装。', en: 'Windows x64 · Currently available as a portable Nightly prerelease.' },
      routes: [
        { name: { zh: '下载 EXE · Nightly 预发布版', en: 'Download EXE · Nightly prerelease' }, url: 'https://github.com/tomh500/ScreenShotPlus/releases/download/nightly/ScreenShotPlus.exe' },
        { name: { zh: '发布记录与校验文件', en: 'Release notes & checksum' }, url: 'https://github.com/tomh500/ScreenShotPlus/releases/tag/nightly' },
        { name: { zh: '源码与使用说明', en: 'Source & documentation' }, url: 'https://github.com/tomh500/ScreenShotPlus' }
      ]
    },
    { id: 'squaremove', name: 'SquareMove', category: 'desktop', image: 'images/product/squaremove.png',
      description: { zh: '无损、快速地将文件移动到别的地方，腾出 C 盘空间。FreeMove 的增强体验版。', en: 'Move files to another location without loss and free up your C drive. An enhanced take on FreeMove.' },
      routes: [{ name: { zh: 'GitHub 项目与下载', en: 'Project & downloads on GitHub' }, url: 'https://github.com/tomh500/SquareMove' }]
    },
    { id: 'lmsc', name: 'LMSC Player', category: 'music', label: 'legacy', image: 'images/product/lmsc.png',
      description: { zh: '自研的、人类可阅读的电子五线谱记谱方法，并提供《原神》等游戏的自动弹琴程序。', en: 'A human-readable digital staff notation format, with automated instrument playback for games such as Genshin Impact.' },
      url: 'https://github.com/tomh500/LMSC_PLAYER'
    },
    { id: 'r6input', name: 'R6ChineseInput', category: 'games', label: 'legacy', image: 'images/product/r6cinput.png',
      description: { zh: '让《彩虹六号：围攻》支持输入中文。此工具为互联网资源，如侵权请联系删除。', en: 'Enter Chinese text in Rainbow Six Siege. This is a third-party resource; please contact me with any rights concerns.' },
      routes: [{ name: { zh: 'GitHub 下载 · 7z 压缩包', en: 'GitHub download · 7z archive' }, url: 'https://github.com/tomh500/tomh500.github.io/releases/download/R6ChineseInput/R6ChineseInput.7z' }]
    }
  ],
  quotes: [
    { zh: '未来从不是注定的，它诞生于每一次选择。', en: 'The future is shaped by every choice we make.' },
    { zh: '星光穿越漫长岁月抵达此处，而你也终将抵达自己的未来。', en: 'Starlight travels through the years. You will find your way to your own future, too.' },
    { zh: '不要害怕改变，因为成长本身就是一种改变。', en: 'Do not fear change. Growing is a kind of change.' },
    { zh: '即使世界喧嚣，也请倾听自己内心的声音。', en: 'Even in a noisy world, listen to your own voice.' }
  ]
};
