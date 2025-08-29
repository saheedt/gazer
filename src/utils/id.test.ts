import { describe, it, expect, beforeEach } from 'vitest';
import {
  generateId,
  generateFormId,
  generateComponentId,
  generateListKey,
  resetIdCounter,
} from './id';

describe('ID Utilities', () => {
  beforeEach(() => {
    resetIdCounter();
  });

  describe('generateId', () => {
    it('should generate a unique ID with default prefix', () => {
      const id1 = generateId();
      const id2 = generateId();

      expect(id1).toMatch(/^id-\d+-\d+$/);
      expect(id2).toMatch(/^id-\d+-\d+$/);
      expect(id1).not.toBe(id2);
    });

    it('should generate a unique ID with custom prefix', () => {
      const id = generateId('custom');
      expect(id).toMatch(/^custom-\d+-\d+$/);
    });

    it('should increment counter for each call', () => {
      const id1 = generateId('test');
      const id2 = generateId('test');

      const counter1 = parseInt(id1.split('-')[1]);
      const counter2 = parseInt(id2.split('-')[1]);

      expect(counter2).toBe(counter1 + 1);
    });
  });

  describe('generateFormId', () => {
    it('should generate form element ID with correct prefix', () => {
      const id = generateFormId('input');
      expect(id).toMatch(/^input-\d+-\d+$/);
    });
  });

  describe('generateComponentId', () => {
    it('should generate component ID with lowercase name', () => {
      const id = generateComponentId('MyComponent');
      expect(id).toMatch(/^mycomponent-\d+-\d+$/);
    });
  });

  describe('generateListKey', () => {
    it('should generate list key with default prefix', () => {
      const key = generateListKey();
      expect(key).toMatch(/^item-\d+-\d+$/);
    });

    it('should generate list key with custom prefix', () => {
      const key = generateListKey('row');
      expect(key).toMatch(/^row-\d+-\d+$/);
    });
  });

  describe('resetIdCounter', () => {
    it('should reset the counter to start from 1', () => {
      // Generate a few IDs to increment counter
      generateId();
      generateId();
      generateId();

      // Reset counter
      resetIdCounter();

      // Next ID should start from 1 again
      const id = generateId('test');
      const counter = parseInt(id.split('-')[1]);
      expect(counter).toBe(1);
    });
  });
});
