import { useCallback, useEffect, useReducer } from 'react';
import { useToast } from './useToast';

const initialState = {
  items: [],
  status: 'loading', // 'loading' | 'success' | 'error'
  error: null,
  filters: {},
};

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD_START':
      return { ...state, status: 'loading', error: null };

    case 'LOAD_SUCCESS':
      return { ...state, status: 'success', items: action.payload, error: null };

    case 'LOAD_ERROR':
      return { ...state, status: 'error', error: action.payload };

    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };

    case 'ADD_OPTIMISTIC':
      return { ...state, items: [action.payload, ...state.items] };

    case 'ADD_COMMIT':
      return {
        ...state,
        items: state.items.map((item) => (item.id === action.payload.tempId ? action.payload.record : item)),
      };

    case 'ADD_ROLLBACK':
      return { ...state, items: state.items.filter((item) => item.id !== action.payload.tempId) };

    case 'UPDATE_OPTIMISTIC':
      return {
        ...state,
        items: state.items.map((item) => (item.id === action.payload.id ? { ...item, ...action.payload.patch } : item)),
      };

    case 'UPDATE_COMMIT':
      return {
        ...state,
        items: state.items.map((item) => (item.id === action.payload.id ? action.payload.record : item)),
      };

    case 'UPDATE_ROLLBACK':
      return {
        ...state,
        items: state.items.map((item) => (item.id === action.payload.id ? action.payload.previous : item)),
      };

    case 'DELETE_OPTIMISTIC':
      return { ...state, items: state.items.filter((item) => item.id !== action.payload.id) };

    case 'DELETE_ROLLBACK': {
      const items = [...state.items];
      items.splice(action.payload.index, 0, action.payload.record);
      return { ...state, items };
    }

    default:
      return state;
  }
}

export function useCrudRecords({ fetchAll, create, update, remove, initialFilters = {} }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => ({ ...initialState, filters: initialFilters }));
  const { showToast } = useToast();

  const load = useCallback(
    (signal) => {
      dispatch({ type: 'LOAD_START' });
      fetchAll({ signal })
        .then((items) => dispatch({ type: 'LOAD_SUCCESS', payload: items }))
        .catch((err) => {
          if (err.name === 'AbortError') return;
          dispatch({ type: 'LOAD_ERROR', payload: err.message || 'Something went wrong.' });
        });
    },
    [fetchAll]
  );

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  const refetch = useCallback(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  const setFilters = useCallback((patch) => {
    dispatch({ type: 'SET_FILTERS', payload: patch });
  }, []);

  const addRecord = useCallback(
    async (data, options) => {
      const tempId = `temp-${Date.now()}`;
      dispatch({ type: 'ADD_OPTIMISTIC', payload: { ...data, id: tempId } });
      try {
        const saved = await create(data, options);
        dispatch({ type: 'ADD_COMMIT', payload: { tempId, record: saved } });
        showToast('Added successfully', 'success');
        return saved;
      } catch (err) {
        dispatch({ type: 'ADD_ROLLBACK', payload: { tempId } });
        showToast(err.message || 'Could not add — change rolled back', 'error');
        throw err;
      }
    },
    [create, showToast]
  );

  const updateRecord = useCallback(
    async (id, patch, options) => {
      const previous = state.items.find((item) => item.id === id);
      dispatch({ type: 'UPDATE_OPTIMISTIC', payload: { id, patch } });
      try {
        const saved = await update(id, patch, options);
        dispatch({ type: 'UPDATE_COMMIT', payload: { id, record: saved } });
        showToast('Changes saved', 'success');
        return saved;
      } catch (err) {
        dispatch({ type: 'UPDATE_ROLLBACK', payload: { id, previous } });
        showToast(err.message || 'Could not save — change rolled back', 'error');
        throw err;
      }
    },
    [state.items, update, showToast]
  );

  const deleteRecord = useCallback(
    async (id, options) => {
      const index = state.items.findIndex((item) => item.id === id);
      const record = state.items[index];
      dispatch({ type: 'DELETE_OPTIMISTIC', payload: { id } });
      try {
        await remove(id, options);
        showToast('Deleted', 'info');
      } catch (err) {
        dispatch({ type: 'DELETE_ROLLBACK', payload: { index, record } });
        showToast(err.message || 'Could not delete — record restored', 'error');
        throw err;
      }
    },
    [state.items, remove, showToast]
  );

  return {
    items: state.items,
    status: state.status,
    error: state.error,
    filters: state.filters,
    setFilters,
    addRecord,
    updateRecord,
    deleteRecord,
    refetch,
  };
}
