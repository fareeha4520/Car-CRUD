import { createSlice} from '@reduxjs/toolkit';

const carSlice = createSlice({
  name: 'cars',
  initialState: [
    { id: '1', make: 'Toyota', model: 'Corolla', year: 2020 },
    { id: '2', make: 'Honda', model: 'Civic', year: 2019 },
  ],
  reducers: {
    addCar: (state, action) => {
      state.push({ id: Date.now().toString(), ...action.payload });
    },

    // Update existing car
    updateCar: (state, action) => {
      const { id, car } = action.payload;
      const index = state.findIndex(c => c.id === id);
      if (index !== -1) {
        state[index] = { ...state[index], ...car };
      }
    },

    // Delete a car
    deleteCar: (state, action) => {
      return state.filter(c => c.id !== action.payload);
    },
  },
});

export const { addCar, updateCar, deleteCar } = carSlice.actions;
export default carSlice.reducer;