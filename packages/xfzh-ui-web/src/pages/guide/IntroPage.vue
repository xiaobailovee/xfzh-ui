<template>
  <article class="doc-prose">
    <h1>介绍</h1>
    <p>
      溪浮札痕 UI（<code>@xfzh/ui</code>）是一套基于 Vue 3 与 TypeScript 的桌面端组件库，提供通用、布局、导航、数据录入、数据展示与反馈等 77 个组件。
      设计变量与图标资源已包含在主包中，安装一个包即可完成接入。
    </p>

    <h2>特性</h2>
    <ul>
      <li>基于 Vue 3 与 TypeScript 编写，提供完整的类型声明。</li>
      <li>组件、类名与 CSS 变量统一使用 <code>xf</code> 前缀。</li>
      <li>内置亮色、暗色与跟随系统三种主题，可通过 <code>ConfigProvider</code> 或页面属性切换。</li>
      <li>全部设计变量以 CSS 自定义属性输出，覆盖变量即可定制主题。</li>
      <li>支持完整引入、按需自动导入与手动引入三种接入方式。</li>
      <li>内置中文、英文语言包，可扩展其他语言。</li>
    </ul>

    <h2>环境要求</h2>
    <ul>
      <li>Vue 3.4.0 及以上</li>
      <li>现代浏览器，不支持 Internet Explorer</li>
    </ul>

    <h2>浏览器支持</h2>
    <table>
      <thead>
        <tr>
          <th>浏览器</th>
          <th>版本</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Chrome / Edge</td>
          <td>最近两个大版本</td>
        </tr>
        <tr>
          <td>Firefox</td>
          <td>最近两个大版本</td>
        </tr>
        <tr>
          <td>Safari</td>
          <td>15 及以上</td>
        </tr>
      </tbody>
    </table>

    <h2>下一步</h2>
    <p>
      请先阅读
      <router-link to="/guide/install">安装</router-link>
      与
      <router-link to="/guide/quickstart">快速开始</router-link>
      。主题定制参见
      <router-link to="/guide/theme">定制主题</router-link>
      。
    </p>
  </article>
</template>
