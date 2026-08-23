import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import appReducer, { servicesMiddleware } from './reducers';
import storage from 'redux-persist/lib/storage';
import * as reduxLoggerPkg from 'redux-logger';

const isBrowser = typeof window !== 'undefined';

const persistConfig = {
  key: `lexweb-${process.env.NODE_ENV ?? 'development'}`,
  storage: storage.default || storage,
};

const rootReducer = (state, action) => {
  if (action.type === 'USER_LOGOUT') {
    const { user, token, ...otherStates } = state
    state = otherStates;
  }

  return appReducer(state, action);
}

const reducer = isBrowser
  ? persistReducer(persistConfig, rootReducer)
  : rootReducer;

const maybeLogger =
  reduxLoggerPkg?.default ?? reduxLoggerPkg?.logger ?? reduxLoggerPkg;

const store = configureStore({
  reducer,
  middleware: (getDefaultMiddleware) => {
    const base = getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: {
        warnAfter: 254,
      },
    });

    const extra = [];

    if (
      (process.env.NODE_ENV ?? 'development') !== 'production' &&
      typeof window !== 'undefined' &&
      typeof maybeLogger === 'function'
    ) {
      extra.push(maybeLogger);
    }

    if (Array.isArray(servicesMiddleware)) {
      extra.push(...servicesMiddleware.filter((mw) => typeof mw === 'function'));
    }

    return base.concat(...extra);
  },
});

let persistor = isBrowser ? persistStore(store) : null;

export {
  store,
  persistor,
};