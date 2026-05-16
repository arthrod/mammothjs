## 2023-11-20 - Array flatMap in tight AST loops
**Learning:** AST collapse operations in JavaScript heavily rely on `flatMap` mapping functions resulting in heavy arrays building if chained lazily through a library like `underscore` (e.g. `_.flatten(_.map(...))`). Creating an intermediate mapped array before flattening adds significant allocation and iteration overhead.
**Action:** Use native, nested loops when doing a `flatMap` in a hot code path (like traversing or simplifying an HTML AST tree), eliminating intermediate arrays and redundant passes for much better performance.
