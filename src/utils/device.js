let webglSupport

// Studio lighting renders a half-float cube texture, so it needs WebGL2 plus a float color buffer.
export function supportsStudioRendering() {
  if (webglSupport !== undefined) return webglSupport
  try {
    const params = new URLSearchParams(window.location.search)
    if (params.has('no-webgl')) return (webglSupport = false)
    const context = document.createElement('canvas').getContext('webgl2')
    if (!context) return (webglSupport = false)
    const colorBuffer =
      context.getExtension('EXT_color_buffer_float') ||
      context.getExtension('EXT_color_buffer_half_float')
    context.getExtension('WEBGL_lose_context')?.loseContext()
    webglSupport = Boolean(colorBuffer)
  } catch {
    webglSupport = false
  }
  return webglSupport
}

export function constrainedDevice() {
  return Boolean(
    navigator.hardwareConcurrency <= 4 ||
    navigator.deviceMemory <= 4 ||
    navigator.connection?.saveData,
  )
}

// 'high' for capable fine-pointer screens, 'low' for phones, tablets and constrained hardware.
// The static tier (reduced motion or no WebGL) is resolved by useSceneQuality.
export function detectQuality() {
  const params = new URLSearchParams(window.location.search)
  const forced = params.get('quality')
  if (forced === 'low' || forced === 'high') return forced
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const narrow = window.matchMedia('(max-width: 767px)').matches
  return coarse || narrow || constrainedDevice() ? 'low' : 'high'
}
