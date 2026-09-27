import type { InjectionKey, Ref } from 'vue'

export type XfAvatarSize = 'small' | 'default' | 'large' | number
export type XfAvatarShape = 'circle' | 'square'
export type XfAvatarFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'

export interface XfAvatarProps {
  src?: string
  icon?: string
  alt?: string
  size?: XfAvatarSize
  shape?: XfAvatarShape
  fit?: XfAvatarFit
  /** 文字与边缘的间距，用来计算是否缩小文字 */
  gap?: number
}

export interface XfAvatarGroupProps {
  max?: number
  size?: XfAvatarSize
  shape?: XfAvatarShape
}

export interface XfAvatarGroupContext {
  max: Ref<number | undefined>
  size: Ref<XfAvatarSize | undefined>
  shape: Ref<XfAvatarShape | undefined>
  register: () => number
}

export const AVATAR_GROUP_KEY: InjectionKey<XfAvatarGroupContext> = Symbol('xf-avatar-group')
