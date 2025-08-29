/**
 * Utility functions for generating unique IDs
 */

let idCounter = 0;

/**
 * Generate a unique ID with an optional prefix
 * @param prefix - Optional prefix for the ID
 * @returns Unique ID string
 */
export const generateId = (prefix: string = 'id'): string => {
  idCounter += 1;
  return `${prefix}-${idCounter}-${Date.now()}`;
};

/**
 * Generate a unique ID for form elements
 * @param elementType - Type of form element (input, select, etc.)
 * @returns Unique form element ID
 */
export const generateFormId = (elementType: string): string => {
  return generateId(elementType);
};

/**
 * Generate a unique ID for components
 * @param componentName - Name of the component
 * @returns Unique component ID
 */
export const generateComponentId = (componentName: string): string => {
  return generateId(componentName.toLowerCase());
};

/**
 * Generate a unique key for React list items
 * @param prefix - Optional prefix for the key
 * @returns Unique key string
 */
export const generateListKey = (prefix: string = 'item'): string => {
  return generateId(prefix);
};

/**
 * Reset the ID counter (useful for testing)
 */
export const resetIdCounter = (): void => {
  idCounter = 0;
};
