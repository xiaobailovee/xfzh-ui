import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { describe, expect, it } from 'vitest'
import XfAvatar from './Avatar.vue'
import XfAvatarGroup from './AvatarGroup.vue'

describe('XfAvatar', () => {
  it('renders an image', () => {
    const wrapper = mount(XfAvatar, { props: { src: '/images/avatar.jpg', alt: '头像' } })
    expect(wrapper.get('img').attributes('src')).toBe('/images/avatar.jpg')
    expect(wrapper.get('img').attributes('alt')).toBe('头像')
  })

  it('falls back to the slot when the image fails', async () => {
    const wrapper = mount(XfAvatar, { props: { src: '/missing.jpg' }, slots: { default: '溪' } })
    await wrapper.get('img').trigger('error')
    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.text()).toContain('溪')
    expect(wrapper.emitted('error')).toHaveLength(1)
  })

  it('uses the user icon when nothing else is given', () => {
    const wrapper = mount(XfAvatar)
    expect(wrapper.find('[aria-label="user"]').exists()).toBe(true)
  })

  it('applies a numeric size', () => {
    const wrapper = mount(XfAvatar, { props: { size: 64 }, slots: { default: '溪' } })
    expect(wrapper.attributes('style')).toContain('width: 64px')
    expect(wrapper.classes()).not.toContain('is-sm')
  })

  it('collapses a group past max', async () => {
    const wrapper = mount(XfAvatarGroup, {
      props: { max: 2 },
      slots: {
        default: `
          <xf-avatar>甲</xf-avatar>
          <xf-avatar>乙</xf-avatar>
          <xf-avatar>丙</xf-avatar>
          <xf-avatar>丁</xf-avatar>
        `,
      },
      global: { components: { XfAvatar } },
    })
    await nextTick()
    const hidden = wrapper.findAll('.xf-avatar').filter((node) => node.attributes('style')?.includes('display: none'))
    expect(hidden).toHaveLength(2)
    expect(wrapper.text()).toContain('+2')
  })
})
