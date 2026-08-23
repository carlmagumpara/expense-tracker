import { combineReducers } from 'redux';

const reducers = import.meta.glob('./*.js', { eager: true });
const services = import.meta.glob('../services/*.js', { eager: true });
const apis = Object.values(services).map(mod => mod.default);

export const resetAllApiState = (dispatch) => {
  apis.forEach((api) => {
    dispatch(api.util.resetApiState());
  });
};

const toName = (path) =>
  path.split('/').pop().replace(/\.\w+$/, '').replace(/-/g, "_");

const appReducer = combineReducers({
  ...Object.fromEntries(
    Object.entries(reducers).map(([path, mod]) => [
      toName(path),
      mod.default ?? Object.values(mod)[0],
    ])
  ),
  ...apis.reduce((acc, curr) => {
    acc[curr.reducerPath] = curr.reducer;
    return acc;
  }, {}),
});

export const servicesMiddleware = apis.map(curr => curr.middleware);

export default appReducer;