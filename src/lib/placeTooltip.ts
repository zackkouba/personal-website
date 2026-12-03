type Box = { left: number; top: number; width: number; height?: number }

const TOOLTIP_GAP = 6
/** Cells closer than this to the top of the strip get the tooltip below. */
const FLIP_BELOW_PX = 40

/**
 * Places the tooltip in the strip's (non-scrolling) container: centred on the
 * cell, clamped to the container's edges, and flipped below near the top.
 * `top` is the tooltip's bottom edge when above, its top edge when below.
 */
export function placeTooltip(
  cell: Required<Box>,
  container: Box,
  tooltipWidth: number,
): { left: number; top: number; below: boolean } {
  const centre = cell.left - container.left + cell.width / 2
  const maxLeft = Math.max(0, container.width - tooltipWidth)
  const left = Math.min(Math.max(centre - tooltipWidth / 2, 0), maxLeft)
  const cellTop = cell.top - container.top
  const below = cellTop < FLIP_BELOW_PX
  const top = below
    ? cellTop + cell.height + TOOLTIP_GAP
    : cellTop - TOOLTIP_GAP
  return { left, top, below }
}
