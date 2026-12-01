export const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

export const MOTION_MODE_CONFIG = {
  field: { springRate: 6.4, damping: 0.92, pointerWeight: 1.0, waveWeight: 1.05 },
  ripple: { springRate: 11.5, damping: 0.86, pointerWeight: 1.35, waveWeight: 1.65 },
  swell: { springRate: 7.4, damping: 0.9, pointerWeight: 0.3, waveWeight: 0.25 },
  breathe: { springRate: 6.0, damping: 0.94, pointerWeight: 0.25, waveWeight: 0.2 },
  float: { springRate: 6.2, damping: 0.92, pointerWeight: 0.3, waveWeight: 0.25 },
}

export function buildExhibitMotionProfile(idx) {
  return {
    // Golden-ratio phases ensure every tile moves asynchronously across 3-second intervals
    floatPhaseX: idx * 1.6180339,
    floatPhaseY: idx * 2.39996 + 0.85,
    floatSpeedX: 0.72 + ((idx * 7) % 11) * 0.054,
    floatSpeedY: 0.66 + ((idx * 5 + 3) % 11) * 0.058,
    floatAmpX: 28 + (idx % 5) * 5.2,
    floatAmpY: 20 + ((idx + 2) % 5) * 4.2,
    floatRot: (idx % 2 === 0 ? 1 : -1) * (1.45 + ((idx * 3) % 5) * 0.32),
  }
}

/**
 * Second-order damped spring integrator for silky acceleration and deceleration
 * without abrupt directional snaps when switching modes or sweeping pointers.
 */
export function stepSmoothSpring(state, target, springRate, dampingRatio, dt) {
  const omega = springRate
  const accelFactor = omega * omega
  const dampFactor = 2 * dampingRatio * omega

  const updateChannel = (posKey, velKey, goal, kScale = 1) => {
    const pos = state[posKey]
    const vel = state[velKey] || 0
    const accel = (goal - pos) * accelFactor * kScale - vel * dampFactor * Math.sqrt(kScale)
    const nextVel = vel + accel * dt
    state[velKey] = nextVel
    state[posKey] = pos + nextVel * dt
  }

  updateChannel('x', 'vx', target.x, 1)
  updateChannel('y', 'vy', target.y, 1)
  updateChannel('scale', 'vScale', target.scale, 1.1)
  updateChannel('rot', 'vRot', target.rot, 1.05)
}

/**
 * Pure per-tile target solver for all five LegacyWall motion modes plus
 * the starting open-and-close choreography (`introGather`).
 */
export function solveLegacyTileFrame({
  item,
  index,
  mode,
  elapsed,
  now,
  stageWidth,
  isMobile,
  scrollP,
  pointer,
  impulses,
  hoveredIdx,
  hoveredMetric,
  introGather = 0,
}) {
  const config = MOTION_MODE_CONFIG[mode] || MOTION_MODE_CONFIG.field
  const motionScaleXY = isMobile ? 0.34 : 1.0
  const scrollParallaxGlobal = (scrollP - 0.5) * -34

  let targetX = 0
  let targetY = 0
  let targetScale = 1
  let targetRot = 0

  if (mode === 'field') {
    // MOTION FIELD: Balanced synthesis — gentle radial open/close wave, organic float, scroll depth & pointer wake
    const distRatio = Math.hypot(item.normX, item.normY)
    const fieldPulse = Math.sin(elapsed * 1.12 - distRatio * 1.5)
    targetX += item.dx * fieldPulse * 0.042
    targetY += item.dy * fieldPulse * 0.042 + scrollParallaxGlobal * (item.slot.depth - 0.65)
    targetScale += fieldPulse * 0.038

    targetX +=
      (Math.sin(elapsed * item.floatSpeedX + item.floatPhaseX) * 0.74 +
        Math.cos(elapsed * item.floatSpeedX * 0.53 + item.floatPhaseY) * 0.26) *
      item.floatAmpX *
      0.76 *
      motionScaleXY
    targetY +=
      (Math.cos(elapsed * item.floatSpeedY + item.floatPhaseY) * 0.74 +
        Math.sin(elapsed * item.floatSpeedY * 0.57 + item.floatPhaseX) * 0.26) *
      item.floatAmpY *
      0.76 *
      motionScaleXY
    targetRot += Math.sin(elapsed * 0.74 + item.floatPhaseX) * (item.floatRot * 0.7)
  } else if (mode === 'breathe') {
    // BREATHE: Deep, silky open-and-close composition wave with center-inclusive organic drift
    const radialDist = Math.hypot(item.normX, item.normY)
    const s = Math.sin(elapsed * 1.05 - radialDist * 0.5)
    const openCloseWave = s + 0.12 * Math.sin(elapsed * 2.1 - radialDist * 1.0)
    const radialFactor = openCloseWave * 0.092
    targetX += item.dx * radialFactor
    targetY += item.dy * radialFactor + scrollParallaxGlobal * 0.24 * (item.slot.depth - 0.7)
    targetX += Math.sin(elapsed * 0.8 + item.floatPhaseX * 0.45) * (18 * motionScaleXY)
    targetY += Math.cos(elapsed * 0.84 + item.floatPhaseY * 0.45) * (15 * motionScaleXY)
    targetScale += openCloseWave * 0.048
    targetRot += openCloseWave * (item.normX * 1.55)
  } else if (mode === 'swell') {
    // SWELL: Rolling multi-axis spatial ocean waves across groups of photographs
    const wavePhase =
      elapsed * 1.28 - item.normX * 2.7 - item.normY * 1.35 + scrollP * Math.PI * 1.4
    const secondaryWave =
      Math.cos(elapsed * 0.92 + item.normX * 1.25 - item.normY * 1.85) * 0.25
    const crest = Math.sin(wavePhase) * 0.78 + secondaryWave
    const surge = Math.cos(wavePhase)
    targetScale += crest * 0.048
    targetX += (surge * 32 + item.normX * crest * 16) * motionScaleXY
    targetY += (crest * -34 + surge * 10) * motionScaleXY + scrollParallaxGlobal * 0.34 * (item.slot.depth - 0.7)
    targetRot += surge * 2.55
  } else if (mode === 'float') {
    // FLOAT: Independent multi-harmonic orbital drift across all 31 tiles
    const driftX =
      (Math.sin(elapsed * item.floatSpeedX + item.floatPhaseX) * 0.82 +
        Math.cos(elapsed * item.floatSpeedX * 0.57 + item.floatPhaseY) * 0.28) *
      item.floatAmpX *
      motionScaleXY
    const driftY =
      (Math.cos(elapsed * item.floatSpeedY + item.floatPhaseY) * 0.82 +
        Math.sin(elapsed * item.floatSpeedY * 0.61 + item.floatPhaseX) * 0.26) *
      item.floatAmpY *
      motionScaleXY
    targetX += driftX
    targetY += driftY + scrollParallaxGlobal * 0.42 * (item.slot.depth - 0.68)
    targetRot += Math.sin(elapsed * 0.82 + item.floatPhaseX) * item.floatRot
    targetScale += Math.sin(elapsed * 1.0 + item.floatPhaseY) * 0.04
  } else if (mode === 'ripple') {
    // RIPPLE: Ambient fluid carrier + concentric traveling wavefronts
    targetX += Math.sin(elapsed * 0.86 + item.floatPhaseX * 0.4) * (10 * motionScaleXY)
    targetY +=
      Math.cos(elapsed * 0.9 + item.floatPhaseY * 0.4) * (8 * motionScaleXY) +
      scrollParallaxGlobal * 0.28 * (item.slot.depth - 0.7)
  }

  // Starting Open & Close bloom choreography (+introGather = gathered inward/closed; -introGather = bloomed wide open)
  if (Math.abs(introGather) > 0.001) {
    const radialPull = introGather * (isMobile ? 0.48 : 0.74)
    targetX = targetX * (1 - clamp(introGather, 0, 0.85)) - item.dx * radialPull
    targetY = targetY * (1 - clamp(introGather, 0, 0.85)) - item.dy * radialPull
    targetScale -= introGather * 0.14
    targetRot += introGather * ((index % 2 === 0 ? 1 : -1) * 2.8 - item.normX * 2.2)
  }

  // Pointer proximity radial wake (smoothly yields directly under hovered center)
  if (pointer.active && config.pointerWeight > 0) {
    const dxP = item.cx - pointer.x
    const dyP = item.cy - pointer.y
    const distP = Math.hypot(dxP, dyP)
    const radius = Math.max(195, stageWidth * 0.28)
    if (distP < radius) {
      const norm = 1 - distP / radius
      const falloff = norm * norm
      const cursorHold = distP < 44 ? distP / 44 : 1
      const radialPush = falloff * 26 * config.pointerWeight * motionScaleXY * cursorHold
      if (distP > 1) {
        targetX += (dxP / distP) * radialPush
        targetY += (dyP / distP) * radialPush
      }
      targetScale += falloff * 0.036 * config.pointerWeight
    }
  }

  // Progressive concentric Gaussian-windowed wave packets propagating outward across neighbours
  for (let k = 0; k < impulses.length; k += 1) {
    const imp = impulses[k]
    const ageSec = (now - imp.time) / 1000
    if (ageSec < 0 || ageSec >= 2.4) continue

    const waveRadius = ageSec * 375
    const bandWidth = 160
    const dxI = item.cx - imp.x
    const dyI = item.cy - imp.y
    const distI = Math.hypot(dxI, dyI)
    const diff = distI - waveRadius
    const envelope = Math.exp(-(diff * diff) / (2 * bandWidth * bandWidth))
    const harmonic = 0.68 + 0.32 * Math.cos((diff / bandWidth) * 1.45)
    const decay = Math.max(0, 1 - ageSec / 2.35)
    const waveStrength = envelope * harmonic * decay * imp.strength * config.waveWeight

    if (Math.abs(waveStrength) > 0.004) {
      if (distI > 1) {
        targetX += (dxI / distI) * waveStrength * 34 * motionScaleXY
        targetY += (dyI / distI) * waveStrength * 34 * motionScaleXY
      }
      targetScale += waveStrength * 0.048
      targetRot += (dxI >= 0 ? 1 : -1) * waveStrength * 2.0
    }
  }

  // Hover isolation & gentle neighbour parting on desktop/tablet
  const isHoveredTile = !isMobile && hoveredIdx === index
  if (isHoveredTile) {
    targetX = 0
    targetY = 0
    targetScale = 1.12
    targetRot = 0
  } else if (hoveredMetric) {
    const dxH = item.cx - hoveredMetric.cx
    const dyH = item.cy - hoveredMetric.cy
    const distH = Math.hypot(dxH, dyH)
    if (distH > 1 && distH < 225) {
      const repel = (1 - distH / 225) * 18
      targetX += (dxH / distH) * repel
      targetY += (dyH / distH) * repel
    }
  }

  const minScale = Math.abs(introGather) > 0.05 ? 0.82 : 0.94
  const maxScale = isMobile ? 1.05 : isHoveredTile ? 1.12 : 1.06
  const clampedScale = clamp(targetScale, minScale, maxScale)
  const rotRad = (Math.abs(targetRot) * Math.PI) / 180
  const scaleMarginX = Math.max(0, (clampedScale - 1) * item.halfW) + rotRad * item.halfH
  const scaleMarginY = Math.max(0, (clampedScale - 1) * item.halfH) + rotRad * item.halfW
  const safeMinX = item.minShiftX + scaleMarginX * 0.5
  const safeMaxX = item.maxShiftX - scaleMarginX * 0.5
  const safeMinY = item.minShiftY + scaleMarginY * 0.5
  const safeMaxY = item.maxShiftY - scaleMarginY * 0.5

  const boundedX = isHoveredTile
    ? clamp(targetX, item.minShiftX, item.maxShiftX)
    : safeMinX <= safeMaxX
      ? clamp(targetX, safeMinX, safeMaxX)
      : 0
  const boundedY = isHoveredTile
    ? clamp(targetY, item.minShiftY, item.maxShiftY)
    : safeMinY <= safeMaxY
      ? clamp(targetY, safeMinY, safeMaxY)
      : 0

  return {
    x: boundedX,
    y: boundedY,
    scale: clampedScale,
    rot: targetRot,
    springRate: isHoveredTile ? 14.0 : config.springRate,
    damping: isHoveredTile ? 0.9 : config.damping,
  }
}
