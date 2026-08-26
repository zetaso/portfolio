import { useEffect, useRef } from 'react';
import rough from 'roughjs';
import './Rough.css'

// 1. GLOBAL CACHE: Prevent re-fetching the same SVG over and over
const svgCache = new Map();

export default function Rough({
  src,
  width = Number | null,
  height = Number | null,
  stroke = '#151515',
  strokeWidth = 4,
  thin = false,
}) {
  const svgRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    let intervalId = null;

    async function renderRoughIcon() {
      if (!src || !svgRef.current) return;

      try {
        // 2. USE CACHE INSTEAD OF ALWAYS FETCHING
        let svgText = svgCache.get(src);
        if (!svgText) {
          const response = await fetch(src);
          svgText = await response.text();
          svgCache.set(src, svgText);
        }
        
        if (!isMounted) return;

        const parser = new DOMParser();
        const svgDoc = parser.parseFromString(svgText, 'image/svg+xml');
        const originalSvg = svgDoc.querySelector('svg');

        if (!originalSvg) return;

        // --- Dimension Calculation (Same as before) ---
        let baseWidth = 64, baseHeight = 64;
        const viewBox = originalSvg.getAttribute('viewBox');
        if (viewBox) {
          const parts = viewBox.split(/[\s,]+/).map(Number);
          if (parts.length === 4) {
            baseWidth = parts[2];
            baseHeight = parts[3];
          }
        } else {
          baseWidth = parseFloat(originalSvg.getAttribute('width')) || 64;
          baseHeight = parseFloat(originalSvg.getAttribute('height')) || 64;
        }

        let targetWidth = width ? parseFloat(width) : null;
        let targetHeight = height ? parseFloat(height) : null;

        if (targetWidth || targetHeight) {
          if (targetWidth && targetHeight === null) {
            targetHeight = (baseHeight * targetWidth) / baseWidth;
          } else if (targetHeight && targetWidth === null) {
            targetWidth = (baseWidth * targetHeight) / baseHeight;
          }
        } else {
          targetWidth = baseWidth;
          targetHeight = baseHeight;
        }

        // let targetWidth = width ? parseFloat(width) : baseWidth;
        // let targetHeight = height ? parseFloat(height) : baseHeight;

        const scaleFactor = Math.min(targetWidth / baseWidth, targetHeight / baseHeight);
        const scaleInverse = 1 / scaleFactor;
        const padding = strokeWidth * 0.5;
        
        const finalWidth = baseWidth * scaleFactor;
        const finalHeight = baseHeight * scaleFactor;
        
        const w = baseWidth * (finalWidth / (finalWidth - 2 * padding));
        const h = baseHeight * (finalHeight / (finalHeight - 2 * padding));
        const x = -padding * (w / finalWidth);
        const y = -padding * (h / finalHeight);

        const container = svgRef.current;
        container.setAttribute('width', targetWidth.toString());
        container.setAttribute('height', targetHeight.toString());
        container.setAttribute('viewBox', `${x} ${y} ${w} ${h}`);

        const rc = rough.svg(container);

        // --- 3. PRE-PARSE THE SHAPES ONCE ---
        // We extract all the math and attributes here so we don't do it every 125ms
        const parsedShapes = Array.from(
          originalSvg.querySelectorAll('path, circle, rect, line, ellipse, polygon, polyline')
        ).reduce((acc, shape) => {
          // Ignore hidden shapes
          if (shape.getAttribute('display') === 'none' || shape.getAttribute('opacity') === '0') return acc;

          const tagName = shape.tagName.toLowerCase();
          
          // Accumulate transforms from parent <g> tags up to the root
          let transform = shape.getAttribute('transform') || '';
          let parent = shape.parentElement;
          while (parent && parent.tagName.toLowerCase() === 'g') {
            const parentTransform = parent.getAttribute('transform');
            if (parentTransform) transform = `${parentTransform} ${transform}`;
            parent = parent.parentElement;
          }

          // Extract attributes based on shape type
          let data = null;
          if (tagName === 'path') data = { d: shape.getAttribute('d') };
          else if (tagName === 'circle') data = { cx: parseFloat(shape.getAttribute('cx')||0), cy: parseFloat(shape.getAttribute('cy')||0), r: parseFloat(shape.getAttribute('r')||0) };
          else if (tagName === 'rect') data = { x: parseFloat(shape.getAttribute('x')||0), y: parseFloat(shape.getAttribute('y')||0), w: parseFloat(shape.getAttribute('width')||0), h: parseFloat(shape.getAttribute('height')||0) };
          else if (tagName === 'line') data = { x1: parseFloat(shape.getAttribute('x1')||0), y1: parseFloat(shape.getAttribute('y1')||0), x2: parseFloat(shape.getAttribute('x2')||0), y2: parseFloat(shape.getAttribute('y2')||0) };
          else if (tagName === 'ellipse') data = { cx: parseFloat(shape.getAttribute('cx')||0), cy: parseFloat(shape.getAttribute('cy')||0), rx: parseFloat(shape.getAttribute('rx')||0), ry: parseFloat(shape.getAttribute('ry')||0) };
          else if (tagName === 'polygon' || tagName === 'polyline') {
            const pointsStr = shape.getAttribute('points');
            if (pointsStr) {
              const pts = pointsStr.trim().split(/[\s,]+/).reduce((pAcc, curr, i, arr) => {
                if (i % 2 === 0 && arr[i + 1] !== undefined) pAcc.push([parseFloat(curr), parseFloat(arr[i + 1])]);
                return pAcc;
              }, []);
              data = { points: pts };
            }
          }

          if (data) acc.push({ tagName, data, transform: transform.trim() });
          return acc;
        }, []);

        const options = {
          roughness: 1 * scaleInverse,
          bowing: 0.5 * scaleInverse,
          stroke,
          strokeWidth: strokeWidth * scaleInverse,
          preserveVertices: true,
          disableMultiStroke: Boolean(thin),
        };

        // --- 4. OPTIMIZED ANIMATION LOOP ---
        const renderFrame = () => {
          container.innerHTML = ''; // Fast way to clear child nodes

          parsedShapes.forEach(({ tagName, data, transform }) => {
            let roughNode = null;

            if (tagName === 'path' && data.d) roughNode = rc.path(data.d, options);
            else if (tagName === 'circle') roughNode = rc.circle(data.cx, data.cy, data.r * 2, options);
            else if (tagName === 'rect') roughNode = rc.rectangle(data.x, data.y, data.w, data.h, options);
            else if (tagName === 'line') roughNode = rc.line(data.x1, data.y1, data.x2, data.y2, options);
            else if (tagName === 'ellipse') roughNode = rc.ellipse(data.cx, data.cy, data.rx * 2, data.ry * 2, options);
            else if (tagName === 'polygon' && data.points) roughNode = rc.polygon(data.points, options);
            else if (tagName === 'polyline' && data.points) roughNode = rc.linearPath(data.points, options);

            if (roughNode) {
              roughNode.setAttribute('stroke-linecap', 'round');
              roughNode.setAttribute('stroke-linejoin', 'round');
              if (transform) roughNode.setAttribute('transform', transform);
              container.appendChild(roughNode);
            }
          });
        };

        renderFrame();
        intervalId = setInterval(renderFrame, 125);

      } catch (err) {
        console.error('Failed to load Rough SVG:', err);
      }
    }

    renderRoughIcon();

    return () => {
      isMounted = false;
      if (intervalId) clearInterval(intervalId);
    };
  }, [src, width, height, stroke, strokeWidth, thin]);

  return <svg ref={svgRef} style={{ display: 'block' }} className='icon'/>;
}