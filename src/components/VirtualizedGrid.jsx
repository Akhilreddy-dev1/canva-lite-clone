import React, { useRef, useState, useEffect, useMemo } from 'react';

/**
 * Zero-dependency 60fps virtualized grid capable of smoothly browsing
 * 3,200+ templates or 1,100+ motion graphics with minimal DOM nodes.
 */
export default function VirtualizedGrid({
  items,
  columns = 2,
  rowHeight = 144,
  gap = 10,
  overscanRows = 3,
  renderItem,
  emptyState = null,
  className = '',
}) {
  const containerRef = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [viewportH, setViewportH] = useState(600);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const measure = () => setViewportH(el.clientHeight || 600);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Reset scroll cleanly when filtered list shrinks significantly
  useEffect(() => {
    const el = containerRef.current;
    if (el && el.scrollTop > Math.ceil(items.length / columns) * (rowHeight + gap)) {
      el.scrollTop = 0;
      setScrollTop(0);
    }
  }, [items.length, columns, rowHeight, gap]);

  const totalRows = Math.ceil(items.length / columns);
  const stride = rowHeight + gap;
  const totalHeight = Math.max(0, totalRows * stride - gap);

  const startRow = Math.max(0, Math.floor(scrollTop / stride) - overscanRows);
  const visibleRowCount = Math.ceil(viewportH / stride) + overscanRows * 2;
  const endRow = Math.min(totalRows - 1, startRow + visibleRowCount);

  const visibleRows = useMemo(() => {
    const rows = [];
    for (let r = startRow; r <= endRow; r += 1) {
      const slice = items.slice(r * columns, r * columns + columns);
      if (slice.length) rows.push({ rowIndex: r, items: slice });
    }
    return rows;
  }, [items, startRow, endRow, columns]);

  if (!items.length) {
    return emptyState;
  }

  return (
    <div
      ref={containerRef}
      onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
      className={`overflow-y-auto relative ${className}`}
    >
      <div style={{ height: `${totalHeight}px`, position: 'relative', width: '100%' }}>
        {visibleRows.map(({ rowIndex, items: rowItems }) => (
          <div
            key={rowIndex}
            style={{
              position: 'absolute',
              top: `${rowIndex * stride}px`,
              left: 0,
              right: 0,
              height: `${rowHeight}px`,
              display: 'grid',
              gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
              gap: `${gap}px`,
            }}
          >
            {rowItems.map((item, colIdx) => (
              <React.Fragment key={item.id || `${rowIndex}-${colIdx}`}>
                {renderItem(item, rowIndex * columns + colIdx)}
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
