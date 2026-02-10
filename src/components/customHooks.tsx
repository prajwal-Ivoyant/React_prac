import { useEffect, useRef, useState } from "react";
//use generic??


export function useLocalStorage<T>(key: string, initialValue: T) {
    const [value, setValue] = useState<T>(() => {
        const stored = localStorage.getItem(key);
        return stored ? (JSON.parse(stored) as T) : initialValue;
    });

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue] as const;
}

export function useDebounce<T>(value: T, delay: number = 500) {
    const [debounced, setDebounced] = useState<T>(value);

    useEffect(() => {
        const timer = setTimeout(() => setDebounced(value), delay);
        return () => clearTimeout(timer);
    }, [value, delay]);

    return debounced;
}

export function usePrevious(value: number): number {
    const ref = useRef<number>(0);

    useEffect(() => {
        ref.current = value;
    }, [value]);

    return ref.current;
}
