const FADE_TIME_CONSTANT = 0.015

class AudioEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private trackGains: Map<string, GainNode> = new Map()
  private trackSources: Map<string, AudioBufferSourceNode> = new Map()
  private bufferCache: Map<string, AudioBuffer> = new Map()

  private getContext(): AudioContext {
    if (!this.ctx) {
      this.ctx = new AudioContext()
      this.masterGain = this.ctx.createGain()
      this.masterGain.connect(this.ctx.destination)
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume()
    }
    return this.ctx
  }

  private getMasterGain(): GainNode {
    this.getContext()
    return this.masterGain!
  }

  private async loadBuffer(src: string): Promise<AudioBuffer> {
    const cached = this.bufferCache.get(src)
    if (cached) return cached

    const response = await fetch(src)
    const arrayBuffer = await response.arrayBuffer()
    const audioBuffer = await this.getContext().decodeAudioData(arrayBuffer)
    this.bufferCache.set(src, audioBuffer)
    return audioBuffer
  }

  async play(soundId: string, src: string, volume: number): Promise<void> {
    if (!src) return

    this.stop(soundId)

    const ctx = this.getContext()
    const buffer = await this.loadBuffer(src)

    const gainNode = ctx.createGain()
    gainNode.gain.value = volume
    gainNode.connect(this.getMasterGain())

    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true
    source.connect(gainNode)
    source.start()

    this.trackGains.set(soundId, gainNode)
    this.trackSources.set(soundId, source)
  }

  stop(soundId: string): void {
    const source = this.trackSources.get(soundId)
    if (source) {
      try { source.stop() } catch { /* already stopped */ }
      this.trackSources.delete(soundId)
    }
    const gain = this.trackGains.get(soundId)
    if (gain) {
      gain.disconnect()
      this.trackGains.delete(soundId)
    }
  }

  setVolume(soundId: string, volume: number): void {
    const gain = this.trackGains.get(soundId)
    if (gain) {
      gain.gain.setTargetAtTime(volume, this.getContext().currentTime, FADE_TIME_CONSTANT)
    }
  }

  setMasterVolume(volume: number): void {
    const master = this.getMasterGain()
    master.gain.setTargetAtTime(volume, this.getContext().currentTime, FADE_TIME_CONSTANT)
  }

  stopAll(): void {
    for (const soundId of this.trackSources.keys()) {
      this.stop(soundId)
    }
  }

  fadeOutAll(durationMs: number): void {
    const master = this.getMasterGain()
    const ctx = this.getContext()
    const timeConstant = durationMs / 5000
    master.gain.setTargetAtTime(0, ctx.currentTime, timeConstant)

    setTimeout(() => {
      this.stopAll()
      master.gain.value = 1
    }, durationMs)
  }
}

export const audioEngine = new AudioEngine()
