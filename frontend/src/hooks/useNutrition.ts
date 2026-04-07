import { useState } from 'react';

export function useNutrition() {
    const [data, setData] = useState(null);
    return { data, setData };
}
