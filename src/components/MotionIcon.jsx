import React, { useEffect, useState } from 'react';

/**
 * Wraps any Lucide or custom SVG icon with Apple-like tactile spring motion.
 * Triggers on parent button :hover, :focus-visible, AND whenever `activeKey` toggles.
 */
export default function MotionIcon({
  variant = 'wiggle',
  activeKey,
  className = '',
  children,
}) {
  const [pulsing, setPulsing] = useState(false);

  useEffect(() => {
    if (activeKey === undefined) return undefined;
    setPulsing(true);
    const t = setTimeout(() => setPulsing(false), 450);
    return () => clearTimeout(t);
  }, [activeKey]);

  return (
    <span
      className={`motion-icon mi-${variant} ${className}`}
      data-pulse={pulsing ? 'true' : 'false'}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}
