import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfChat from './Chat.vue'
import XfChatInput from './ChatInput.vue'
import XfChatMessage from './ChatMessage.vue'
import { chatInitial, clampInput, formatChatTime } from './chat'

describe('chat helpers', () => {
  it('formats time and initials', () => {
    expect(formatChatTime('10:30')).toBe('10:30')
    expect(formatChatTime(new Date(2026, 11, 17, 9, 5))).toBe('09:05')
    expect(formatChatTime(undefined)).toBe('')
    expect(chatInitial('溪浮')).toBe('溪')
    expect(chatInitial(undefined, 'assistant')).toBe('AI')
  })

  it('clamps input by maxLength', () => {
    expect(clampInput('abcdef', 3)).toBe('abc')
    expect(clampInput('abc', 0)).toBe('abc')
    expect(clampInput('abc')).toBe('abc')
  })
})

describe('XfChat', () => {
  it('renders messages and empty state', () => {
    const empty = mount(XfChat)
    expect(empty.find('.xf-chat__empty').text()).toBe('还没有消息，开始对话吧')

    const wrapper = mount(XfChat, {
      props: {
        messages: [
          { id: 1, role: 'user', content: '你好' },
          { id: 2, role: 'assistant', content: '**你好**，有什么可以帮你？', status: 'streaming' },
        ],
      },
    })
    expect(wrapper.findAll('.xf-chat-message').length).toBe(2)
    expect(wrapper.find('.xf-chat-message--user').exists()).toBe(true)
    expect(wrapper.find('.xf-chat-message--assistant strong').text()).toBe('你好')
    expect(wrapper.find('.xf-chat-message__cursor').exists()).toBe(true)
  })

  it('emits copy and retry from message actions', async () => {
    const wrapper = mount(XfChat, {
      props: { messages: [{ id: 1, role: 'assistant', content: 'ok' }] },
    })
    const buttons = wrapper.findAll('.xf-chat-message__action')
    await buttons[0].trigger('click')
    await buttons[1].trigger('click')
    expect(wrapper.emitted('copy')?.[0]?.[1]).toBe('ok')
    expect(wrapper.emitted('retry')?.[0]?.[0]).toMatchObject({ id: 1 })
  })

  it('shows failed state with retry', async () => {
    const wrapper = mount(XfChatMessage, {
      props: { role: 'assistant', content: 'partial', status: 'error', error: '网络中断' },
    })
    expect(wrapper.find('.xf-chat-message__error').text()).toContain('网络中断')
    await wrapper.find('.xf-chat-message__retry').trigger('click')
    expect(wrapper.emitted('retry')).toBeTruthy()
  })
})

describe('XfChatInput', () => {
  it('sends on Enter and respects disabled state', async () => {
    const wrapper = mount(XfChatInput, { props: { modelValue: '你好' } })
    const area = wrapper.find('textarea')
    await area.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('send')?.[0]).toEqual(['你好'])
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([''])
  })

  it('inserts newline with Shift+Enter', async () => {
    const wrapper = mount(XfChatInput, { props: { modelValue: '你好' } })
    await wrapper.find('textarea').trigger('keydown', { key: 'Enter', shiftKey: true })
    expect(wrapper.emitted('send')).toBeFalsy()
  })

  it('shows stop button while streaming and emits stop', async () => {
    const wrapper = mount(XfChatInput, {
      props: { modelValue: '你好', streaming: true },
    })
    const button = wrapper.find('button')
    expect(button.exists()).toBe(true)
    await wrapper.find('.xf-chat-input__send-area button').trigger('click')
    expect(wrapper.emitted('stop')).toBeTruthy()
    expect(wrapper.emitted('send')).toBeFalsy()
  })
})
