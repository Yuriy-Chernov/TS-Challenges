type MyParameters<T> = T extends (...args: infer F) => any ? F : never
