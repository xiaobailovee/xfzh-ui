import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import XfUpload from './Upload.vue'
import type { XfUploadFile } from './upload'

// jsdom does not implement object URLs; the picture list uses them for thumbnails.
let blobSeq = 0
if (!URL.createObjectURL) {
  Object.defineProperty(URL, 'createObjectURL', { value: () => `blob:mock/${(blobSeq += 1)}`, configurable: true })
  Object.defineProperty(URL, 'revokeObjectURL', { value: () => {}, configurable: true })
}

const makeFile = (name: string, type = 'text/plain', size = 4): File => {
  const file = new File(['test'], name, { type })
  Object.defineProperty(file, 'size', { value: size })
  return file
}

const mountUpload = (props: Record<string, unknown> = {}) =>
  mount(XfUpload, { props, attachTo: document.body })

/** Drop files on the trigger: the component treats a drop and a pick the same way. */
async function drop(wrapper: ReturnType<typeof mountUpload>, files: File[]) {
  const trigger = wrapper.get('.xf-upload__trigger')
  await trigger.trigger('drop', { dataTransfer: { files } })
  await nextTick()
  await nextTick()
}

const files = (wrapper: ReturnType<typeof mountUpload>) =>
  wrapper.findAll('.xf-upload__file').map((row) => row.text())

describe('XfUpload', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders the default trigger text', () => {
    expect(mountUpload().get('.xf-upload__button').text()).toContain('选择文件')
    expect(mountUpload({ drag: true }).get('.xf-upload__button').text()).toContain('拖拽')
  })

  it('lets the trigger slot replace the default label', () => {
    const wrapper = mountUpload({},)
    expect(wrapper.get('.xf-upload__button').exists()).toBe(true)
    const custom = mount(XfUpload, { slots: { default: '<strong>上传附件</strong>' } })
    expect(custom.get('.xf-upload__trigger').text()).toBe('上传附件')
    expect(custom.find('.xf-upload__button').exists()).toBe(false)
  })

  it('adds a dropped file and marks it done when there is no endpoint', async () => {
    const wrapper = mountUpload()
    await drop(wrapper, [makeFile('note.txt')])

    const list = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as XfUploadFile[]
    expect(list).toHaveLength(1)
    expect(list[0]).toMatchObject({ name: 'note.txt', status: 'done', percent: 100 })
    expect(wrapper.emitted('success')).toHaveLength(1)
    expect(files(wrapper)[0]).toContain('note.txt')
  })

  it('keeps a file in ready state when autoUpload is off, and submit sends it', async () => {
    const wrapper = mountUpload({ autoUpload: false })
    await drop(wrapper, [makeFile('a.txt')])
    const ready = wrapper.emitted('update:modelValue')?.[0]?.[0] as XfUploadFile[]
    expect(ready[0].status).toBe('ready')

    ;(wrapper.vm as unknown as { submit: () => void }).submit()
    await nextTick()
    const after = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as XfUploadFile[]
    expect(after[0].status).toBe('done')
    expect(wrapper.emitted('success')).toHaveLength(1)
  })

  it('respects the limit and reports the excess', async () => {
    const wrapper = mountUpload({ limit: 1 })
    await drop(wrapper, [makeFile('a.txt'), makeFile('b.txt')])
    expect(wrapper.emitted('exceed')).toHaveLength(1)
    expect(files(wrapper)).toHaveLength(1)
  })

  it('drops a file the beforeUpload hook refuses', async () => {
    const beforeUpload = vi.fn((file: File) => file.name.endsWith('.png'))
    const wrapper = mountUpload({ beforeUpload })
    await drop(wrapper, [makeFile('note.txt'), makeFile('shot.png', 'image/png')])

    expect(beforeUpload).toHaveBeenCalledTimes(2)
    expect(files(wrapper)).toEqual(['shot.png'])
  })

  it('awaits an async beforeUpload', async () => {
    const wrapper = mountUpload({ beforeUpload: async (file: File) => file.name === 'ok.txt' })
    await drop(wrapper, [makeFile('ok.txt')])
    expect(files(wrapper)).toEqual(['ok.txt'])
  })

  it('follows customRequest progress and completion', async () => {
    let request: { onProgress: (p: number) => void; onSuccess: (url?: string) => void } | null = null
    const wrapper = mountUpload({
      customRequest: (req: never) => {
        request = req
      },
    })
    await drop(wrapper, [makeFile('big.txt')])
    expect(wrapper.get('.xf-upload__percent').text()).toBe('0%')

    request!.onProgress(45)
    await nextTick()
    expect(wrapper.get('.xf-upload__percent').text()).toBe('45%')

    request!.onSuccess('https://cdn/x.txt')
    await nextTick()
    expect(wrapper.find('.xf-upload__percent').exists()).toBe(false)
    expect(wrapper.emitted('success')).toHaveLength(1)
    const done = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as XfUploadFile[]
    expect(done[0]).toMatchObject({ status: 'done', percent: 100, url: 'https://cdn/x.txt' })
  })

  it('reports a customRequest failure', async () => {
    let request: { onError: () => void } | null = null
    const wrapper = mountUpload({
      customRequest: (req: never) => {
        request = req
      },
    })
    await drop(wrapper, [makeFile('bad.txt')])
    request!.onError()
    await nextTick()
    expect(wrapper.emitted('error')).toHaveLength(1)
    const list = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as XfUploadFile[]
    expect(list[0].status).toBe('error')
  })

  it('removes a file and reports it', async () => {
    const wrapper = mountUpload()
    await drop(wrapper, [makeFile('a.txt')])
    await wrapper.get('.xf-upload__remove').trigger('click')
    expect(wrapper.emitted('remove')).toHaveLength(1)
    expect(files(wrapper)).toHaveLength(0)
  })

  it('shows a thumbnail for pictures in picture mode', async () => {
    const wrapper = mountUpload({ listType: 'picture' })
    await drop(wrapper, [makeFile('photo.png', 'image/png')])
    expect(wrapper.find('.xf-upload__thumb').exists()).toBe(true)
  })

  it('hides the list when showFileList is off', async () => {
    const wrapper = mountUpload({ showFileList: false })
    await drop(wrapper, [makeFile('a.txt')])
    expect(wrapper.find('.xf-upload__list').exists()).toBe(false)
    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toHaveLength(1)
  })

  it('accepts nothing while disabled', async () => {
    const wrapper = mountUpload({ disabled: true })
    await drop(wrapper, [makeFile('a.txt')])
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
    expect(wrapper.classes()).toContain('is-disabled')
  })

  it('passes accept and multiple to the native input', () => {
    const wrapper = mountUpload({ accept: 'image/*', multiple: false })
    const input = wrapper.get('.xf-upload__input')
    expect(input.attributes('accept')).toBe('image/*')
    expect(input.attributes('multiple')).toBeUndefined()
  })

  it('opens the file picker from the trigger', async () => {
    const wrapper = mountUpload()
    const click = vi.spyOn(wrapper.get('.xf-upload__input').element as HTMLInputElement, 'click')
    await wrapper.get('.xf-upload__trigger').trigger('click')
    expect(click).toHaveBeenCalled()
  })

  it('marks the drag-over state while dragging', async () => {
    const wrapper = mountUpload({ drag: true })
    const trigger = wrapper.get('.xf-upload__trigger')
    await trigger.trigger('dragover')
    expect(wrapper.classes()).toContain('is-over')
    await trigger.trigger('dragleave')
    expect(wrapper.classes()).not.toContain('is-over')
  })

  it('reads the initial list from the model value', () => {
    const initial: XfUploadFile[] = [
      { uid: '1', name: '已有.txt', size: 3, type: 'text/plain', status: 'done', percent: 100 },
    ]
    const wrapper = mountUpload({ modelValue: initial })
    expect(files(wrapper)).toEqual(['已有.txt'])
  })
})
