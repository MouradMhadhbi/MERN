import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice";
import userReducer from "../features/userSlice";
const store = configureStore({
  reducer: {
    //importer les reducers (slices)
    auth: authReducer,
    user: userReducer,
  },
});
export default store;
