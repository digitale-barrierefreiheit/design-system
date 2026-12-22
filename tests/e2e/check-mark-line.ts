/**
 * The line of the check mark as its one drawing has it (icons/own/check-mark.svg), for the unit test of
 * the shape in CSS and for the test of what browsers paint.
 *
 * @module
 */
import { readFileSync } from 'node:fs'

/** A point on the grid of the drawing, 24 units wide and high, as large as the control. */
export type Point = [number, number]

/**
 * Reads the line of the drawing.
 *
 * @returns Its start, its corner and its end, and half its width, in units of the grid.
 */
export function checkMarkLine(): { points: Point[]; radius: number } {
  const drawing = readFileSync(new URL('../../icons/own/check-mark.svg', import.meta.url), 'utf8')
  const numbers = drawing
    .match(/\sd="m([^"]*)"/)![1]
    .match(/-?\d*\.?\d+/g)!
    .map(Number)
  const points: Point[] = [[numbers[0], numbers[1]]]
  for (let at = 2; at < numbers.length; at += 2) {
    const [x, y] = points.at(-1)!
    points.push([x + numbers[at], y + numbers[at + 1]])
  }
  return { points, radius: Number(drawing.match(/stroke-width="([\d.]+)"/)![1]) / 2 }
}
