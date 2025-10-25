// Lightweight, precise dnd-kit-compatible types (local copy)
// These are intentionally conservative and only include the fields used by TaskCard.

/**
 * Function used by dnd-kit to register a node ref (sortable & draggable hooks)
 */
export type SetNodeRef = (node: HTMLElement | null) => void;

/**
 * Attributes to spread on the draggable node (aria, role, data-*, etc.).
 * Compatible with DraggableAttributes from @dnd-kit/core
 */
export type DndAttributes = Record<string, unknown>;

/**
 * Event listeners map returned by dnd-kit. Keys are event names and values are
 * event handlers. Compatible with SyntheticListenerMap from @dnd-kit/core
 */
export type DndListeners = Record<string, (event: Event) => void>;

/**
 * Transform object used by dnd-kit to describe the current translation / scale.
 */
export type DndTransform = {
  x?: number;
  y?: number;
  scaleX?: number;
  scaleY?: number;
} | null;

export type DndDragging = boolean;
