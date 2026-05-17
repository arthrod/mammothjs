## 2024-05-17 - Native loops outperform Underscore.js functional helpers in AST iteration
**Learning:** During profiling, the `lib/html/simplify.js` module spent a significant amount of CPU ticks on array mapping and flattening via `_.map`, `_.flatten`, and `_.forEach`. Creating closures and multiple arrays for AST manipulation creates huge GC overhead.
**Action:** Always prefer native `for` loops when walking or manipulating deeply nested trees like AST nodes instead of utility libraries that create throwaway objects and arrays.
