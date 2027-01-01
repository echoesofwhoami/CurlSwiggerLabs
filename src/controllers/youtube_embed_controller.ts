import { Controller } from '@hotwired/stimulus'

export default class YouTubeEmbedController extends Controller {
  static targets = ['button']

  static values = {
    src: String,
    title: String,
  }

  declare readonly buttonTarget: HTMLButtonElement

  declare readonly hasButtonTarget: boolean

  declare readonly srcValue: string

  declare readonly titleValue: string

  play() {
    if (!this.srcValue) return

    const iframe = document.createElement('iframe')

    iframe.src = this.srcValue

    iframe.title = this.titleValue || 'YouTube video'

    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'

    iframe.allowFullscreen = true

    iframe.loading = 'lazy'

    if (this.hasButtonTarget) {
      this.buttonTarget.replaceWith(iframe)
    } else {
      this.element.appendChild(iframe)
    }
  }
}
