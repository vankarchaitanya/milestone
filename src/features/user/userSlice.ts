import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import {getUser, createUser} from "../../api/user.api";
import {registerSchema,loginSchema} from "../../schemas/auth.schema"
interface UserState {
  user: null | {id: string; name: string; email: string};
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: UserState = {
  user: null,
  status: "idle",
  error: null,
};

export const fetchUser = createAsyncThunk(
  "user/fetchUser",
  async (payload,{rejectWithValue}) => {
    try{
        const res = await loginSchema.parseAsync(payload);
        const response =  await getUser(res.emailId);
        return response;
    }
    catch(error){
        return rejectWithValue(error);
    }
  }
);

export const addUser = createAsyncThunk(
  "user/addUser",
  async (payload,{rejectWithValue}) => {
    try {
        const res = await registerSchema.parseAsync(payload);
        const response = await createUser({ name: res.fullName, email: res.emailId });
        return response;
    }
    catch(error){
        return rejectWithValue(error);
    }
  }
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
        .addCase(fetchUser.pending, (state) => {
            state.status = "loading";
            state.error = null;
        })
        .addCase(fetchUser.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.user = action.payload;
        })
        .addCase(fetchUser.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message || "Failed to fetch user";
        })
        .addCase(addUser.pending, (state) => {
            state.status = "loading";
            state.error = null;
        })
        .addCase(addUser.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.user = action.payload;
        })
        .addCase(addUser.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message || "Failed to add user";
        });
  },
});

export default userSlice.reducer; 

