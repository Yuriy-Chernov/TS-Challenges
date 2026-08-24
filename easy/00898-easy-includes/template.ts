type Includes<T extends readonly any[], U> =
  T extends [infer First, ...infer Rest]
    ? (<X>() => X extends First ? 1 : 2) extends (<X>() => X extends U ? 1 : 2)
      ? true
      : Includes<Rest, U>
    : false
