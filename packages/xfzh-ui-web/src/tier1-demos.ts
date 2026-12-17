import type { DemoEntry } from './demos'
import CodeBlockBasic from './examples/code-block/Basic.vue'
import codeBlockBasicSrc from './examples/code-block/Basic.vue?raw'
import CodeBlockWrap from './examples/code-block/Wrap.vue'
import codeBlockWrapSrc from './examples/code-block/Wrap.vue?raw'
import CodeBlockCollapse from './examples/code-block/Collapse.vue'
import codeBlockCollapseSrc from './examples/code-block/Collapse.vue?raw'
import CodeBlockHtml from './examples/code-block/Html.vue'
import codeBlockHtmlSrc from './examples/code-block/Html.vue?raw'
import CodeBlockNoHighlight from './examples/code-block/NoHighlight.vue'
import codeBlockNoHighlightSrc from './examples/code-block/NoHighlight.vue?raw'
import CodeBlockLanguages from './examples/code-block/Languages.vue'
import codeBlockLanguagesSrc from './examples/code-block/Languages.vue?raw'
import MarkdownBasic from './examples/markdown-viewer/Basic.vue'
import markdownBasicSrc from './examples/markdown-viewer/Basic.vue?raw'
import MarkdownCode from './examples/markdown-viewer/Code.vue'
import markdownCodeSrc from './examples/markdown-viewer/Code.vue?raw'
import MarkdownTask from './examples/markdown-viewer/Task.vue'
import markdownTaskSrc from './examples/markdown-viewer/Task.vue?raw'
import LogBasic from './examples/log-viewer/Basic.vue'
import logBasicSrc from './examples/log-viewer/Basic.vue?raw'
import LogLive from './examples/log-viewer/Live.vue'
import logLiveSrc from './examples/log-viewer/Live.vue?raw'
import LogStyled from './examples/log-viewer/Styled.vue'
import logStyledSrc from './examples/log-viewer/Styled.vue?raw'
import ChatBasic from './examples/chat/Basic.vue'
import chatBasicSrc from './examples/chat/Basic.vue?raw'
import ChatStreaming from './examples/chat/Streaming.vue'
import chatStreamingSrc from './examples/chat/Streaming.vue?raw'
import ChatInput from './examples/chat/Input.vue'
import chatInputSrc from './examples/chat/Input.vue?raw'
import ChatSystem from './examples/chat/System.vue'
import chatSystemSrc from './examples/chat/System.vue?raw'
import QueryFilterBasic from './examples/query-filter/Basic.vue'
import queryFilterBasicSrc from './examples/query-filter/Basic.vue?raw'
import QueryFilterLayout from './examples/query-filter/Layout.vue'
import queryFilterLayoutSrc from './examples/query-filter/Layout.vue?raw'
import ProTableBasic from './examples/pro-table/Basic.vue'
import proTableBasicSrc from './examples/pro-table/Basic.vue?raw'
import ProTableStatic from './examples/pro-table/Static.vue'
import proTableStaticSrc from './examples/pro-table/Static.vue?raw'

export const tier1Demos: Record<string, DemoEntry[]> = {
  'code-block': [
    { title: '基础用法', component: CodeBlockBasic, source: codeBlockBasicSrc },
    { title: '自动换行与限高', component: CodeBlockWrap, source: codeBlockWrapSrc },
    { title: '折叠长代码', component: CodeBlockCollapse, source: codeBlockCollapseSrc },
    { title: '多种语言', component: CodeBlockHtml, source: codeBlockHtmlSrc },
    { title: '支持的语言', component: CodeBlockLanguages, source: codeBlockLanguagesSrc },
    { title: '关闭着色', component: CodeBlockNoHighlight, source: codeBlockNoHighlightSrc },
  ],
  'markdown-viewer': [
    { title: '基础用法', component: MarkdownBasic, source: markdownBasicSrc },
    { title: '代码块与表格', component: MarkdownCode, source: markdownCodeSrc },
    { title: '任务列表与链接', component: MarkdownTask, source: markdownTaskSrc },
  ],
  'log-viewer': [
    { title: '基础用法', component: LogBasic, source: logBasicSrc },
    { title: '实时日志', component: LogLive, source: logLiveSrc },
    { title: '结构化日志', component: LogStyled, source: logStyledSrc },
  ],
  chat: [
    { title: '基础用法', component: ChatBasic, source: chatBasicSrc },
    { title: '消息状态', component: ChatStreaming, source: chatStreamingSrc },
    { title: '输入框', component: ChatInput, source: chatInputSrc },
    { title: '系统消息', component: ChatSystem, source: chatSystemSrc },
  ],
  'query-filter': [
    { title: '基础用法', component: QueryFilterBasic, source: queryFilterBasicSrc },
    { title: '多列与跨列', component: QueryFilterLayout, source: queryFilterLayoutSrc },
  ],
  'pro-table': [
    { title: '服务端请求', component: ProTableBasic, source: proTableBasicSrc },
    { title: '静态数据', component: ProTableStatic, source: proTableStaticSrc },
  ],
}
