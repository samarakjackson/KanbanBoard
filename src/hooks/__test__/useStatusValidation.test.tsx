import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useStatusValidation } from '../useStatusValidation.tsx';
import {
  STATUS_DONE,
  STATUS_IN_PROGRESS,
  STATUS_TODO,
} from '../../consts/tasks.ts';

describe('useStatusValidation', () => {
  describe('canTransitionToStatus', () => {
    it('should allow transition from TODO to IN_PROGRESS', () => {
      const { result } = renderHook(() =>
        useStatusValidation({
          status: STATUS_IN_PROGRESS,
          activeTaskStatus: STATUS_TODO,
          isOver: false,
        })
      );

      expect(result.current.canAcceptDrop).toBe(true);
      expect(
        result.current.canTransitionToStatus(STATUS_TODO, STATUS_IN_PROGRESS)
      ).toBe(true);
    });

    it('should allow transition from IN_PROGRESS to DONE', () => {
      const { result } = renderHook(() =>
        useStatusValidation({
          status: STATUS_DONE,
          activeTaskStatus: STATUS_IN_PROGRESS,
          isOver: false,
        })
      );

      expect(result.current.canAcceptDrop).toBe(true);
      expect(
        result.current.canTransitionToStatus(STATUS_IN_PROGRESS, STATUS_DONE)
      ).toBe(true);
    });

    it('should allow transition from IN_PROGRESS back to TODO', () => {
      const { result } = renderHook(() =>
        useStatusValidation({
          status: STATUS_TODO,
          activeTaskStatus: STATUS_IN_PROGRESS,
          isOver: false,
        })
      );

      expect(result.current.canAcceptDrop).toBe(true);
      expect(
        result.current.canTransitionToStatus(STATUS_IN_PROGRESS, STATUS_TODO)
      ).toBe(true);
    });

    it('should allow transition from DONE back to IN_PROGRESS', () => {
      const { result } = renderHook(() =>
        useStatusValidation({
          status: STATUS_IN_PROGRESS,
          activeTaskStatus: STATUS_DONE,
          isOver: false,
        })
      );

      expect(result.current.canAcceptDrop).toBe(true);
      expect(
        result.current.canTransitionToStatus(STATUS_DONE, STATUS_IN_PROGRESS)
      ).toBe(true);
    });

    it('should NOT allow transition from TODO to DONE', () => {
      const { result } = renderHook(() =>
        useStatusValidation({
          status: STATUS_DONE,
          activeTaskStatus: STATUS_TODO,
          isOver: false,
        })
      );

      expect(result.current.canAcceptDrop).toBe(false);
      expect(
        result.current.canTransitionToStatus(STATUS_TODO, STATUS_DONE)
      ).toBe(false);
    });

    it('should NOT allow transition from DONE to TODO', () => {
      const { result } = renderHook(() =>
        useStatusValidation({
          status: STATUS_TODO,
          activeTaskStatus: STATUS_DONE,
          isOver: false,
        })
      );

      expect(result.current.canAcceptDrop).toBe(false);
      expect(
        result.current.canTransitionToStatus(STATUS_DONE, STATUS_TODO)
      ).toBe(false);
    });

    it('should allow same status transition', () => {
      const { result } = renderHook(() =>
        useStatusValidation({
          status: STATUS_TODO,
          activeTaskStatus: STATUS_TODO,
          isOver: false,
        })
      );

      expect(result.current.canAcceptDrop).toBe(true);
      expect(
        result.current.canTransitionToStatus(STATUS_TODO, STATUS_TODO)
      ).toBe(true);
    });
  });

  describe('canAcceptDrop', () => {
    it('should return true when no active task', () => {
      const { result } = renderHook(() =>
        useStatusValidation({
          status: STATUS_TODO,
          activeTaskStatus: null,
          isOver: false,
        })
      );

      expect(result.current.canAcceptDrop).toBe(true);
    });

    it('should return true when transition is valid', () => {
      const { result } = renderHook(() =>
        useStatusValidation({
          status: STATUS_IN_PROGRESS,
          activeTaskStatus: STATUS_TODO,
          isOver: false,
        })
      );

      expect(result.current.canAcceptDrop).toBe(true);
    });

    it('should return false when transition is invalid', () => {
      const { result } = renderHook(() =>
        useStatusValidation({
          status: STATUS_DONE,
          activeTaskStatus: STATUS_TODO,
          isOver: false,
        })
      );

      expect(result.current.canAcceptDrop).toBe(false);
    });
  });

  describe('shouldHighlight', () => {
    it('should highlight when isOver is true and transition is valid', () => {
      const { result } = renderHook(() =>
        useStatusValidation({
          status: STATUS_IN_PROGRESS,
          activeTaskStatus: STATUS_TODO,
          isOver: true,
        })
      );

      expect(result.current.shouldHighlight).toBe(true);
    });

    it('should NOT highlight when isOver is false even if transition is valid', () => {
      const { result } = renderHook(() =>
        useStatusValidation({
          status: STATUS_IN_PROGRESS,
          activeTaskStatus: STATUS_TODO,
          isOver: false,
        })
      );

      expect(result.current.shouldHighlight).toBe(false);
    });

    it('should NOT highlight when isOver is true but transition is invalid', () => {
      const { result } = renderHook(() =>
        useStatusValidation({
          status: STATUS_DONE,
          activeTaskStatus: STATUS_TODO,
          isOver: true,
        })
      );

      expect(result.current.shouldHighlight).toBe(false);
    });

    it('should NOT highlight when no active task', () => {
      const { result } = renderHook(() =>
        useStatusValidation({
          status: STATUS_TODO,
          activeTaskStatus: null,
          isOver: true,
        })
      );

      expect(result.current.shouldHighlight).toBe(true);
    });
  });
});
