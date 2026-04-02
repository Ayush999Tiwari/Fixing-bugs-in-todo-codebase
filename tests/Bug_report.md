# Bug Report — Task Manager Module

**File:** `taskModel.js`  
**Total Issues Resolved:** 3  
**Status:** All Fixed 

---

## Bug #1 — Incorrect Status Filtering via Partial Match

| Field | Detail |
|-------------|----------------------|
| **Function**| `getByStatus(status)` |
| **Severity** | High |
| **Type** | Logic Error |

### Description
The filter used `.includes()` to match task statuses, which performs a **substring match** rather than an exact equality check. This means a query for `"do"` would incorrectly return tasks with statuses `"todo"` and `"done"`, producing unreliable and misleading results.

### Buggy Code
```js
const getByStatus = (status) => tasks.filter((t) => t.status.includes(status));
```

### Fixed Code
```js
const getByStatus = (status) => tasks.filter((t) => t.status === status);
```

### Impact
Any caller relying on this function for filtering — such as dashboard views or status-based queries — would receive an incorrect superset of tasks, leading to data integrity issues in the UI or downstream logic.

---

## Bug #2 — Off-by-One Error in Pagination Offset

| Field       | Detail |
|-------------|---------------------------------|
| **Function** | `getPaginated(page, limit)` |
| **Severity** | High |
| **Type** | Logic Error / Off-by-One |

### Description
The offset was calculated as `page * limit`, which skips the **first page entirely**. Page 1 would start at index `limit` instead of index `0`, causing the first set of results to always be missed and all subsequent pages to be shifted by one.

### Buggy Code
```js
const getPaginated = (page, limit) => {
  const offset = page * limit;
  return tasks.slice(offset, offset + limit);
};
```

### Fixed Code
```js
const getPaginated = (page, limit) => {
  const offset = (page - 1) * limit;
  return tasks.slice(offset, offset + limit);
};
```

### Impact
With 10 tasks and a limit of 5, requesting page 1 would return tasks 6–10 instead of tasks 1–5. Page 1 results were completely inaccessible, and all pages were offset incorrectly.

---

## Bug #3 — `completeTask` Incorrectly Resets Task Priority

| Field       | Detail                          |
|-------------|---------------------------------|
| **Function** | `completeTask(id)`              |
| **Severity** | Medium                          |
| **Type** | Unintended Side Effect          |

### Description
When marking a task as done, the function also **forcibly reset `priority` to `"medium"`**, discarding whatever priority level had been set on the task. This is an unintended side effect — completing a task should only update its `status` and `completedAt` timestamp.

### Buggy Code
```js
const updated = {
  ...task,
  priority: 'medium',   // ← incorrectly overwrites existing priority
  status: 'done',
  completedAt: new Date().toISOString(),
};
```

### Fixed Code
```js
const updated = {
  ...task,
  status: 'done',
  completedAt: new Date().toISOString(),
};
```

### Impact
Tasks marked as `"high"` or `"low"` priority would silently have their priority downgraded to `"medium"` upon completion. Any reporting or audit trail relying on the original priority of completed tasks would produce inaccurate data.

---

## Summary Table

| # | Function        | Bug Type             | Root Cause                              | 
|---|-----------------|----------------------|-----------------------------------------|
| 1 | `getByStatus` | Logic Error          | `.includes()` used instead of `===` |    |
| 2 | `getPaginated` | Off-by-One           | `page * limit` instead of `(page-1) * limit` |  
| 3 | `completeTask` | Unintended Side Effect | Priority reset to `"medium"` on completion | 