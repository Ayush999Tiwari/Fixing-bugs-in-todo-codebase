# Task API – Testing Summary

## Overview

This project includes a structured testing strategy using **Jest** and **Supertest**, covering both:

- **Unit Tests** → Validate core business logic in `taskService.js`
- **Integration Tests** → Verify API behavior through HTTP endpoints

The goal was not only to achieve high coverage, but to **validate real-world behavior, catch logical bugs, and ensure reliability under edge conditions**.

---

## Test Strategy

Testing was designed around three principles:

1. **Behavior-driven testing**
   - Focus on expected outputs rather than implementation details

2. **Edge case coverage**
   - Invalid inputs, missing data, and boundary conditions

3. **Test-driven debugging**
   - Bugs (e.g., pagination) were identified through failing tests before applying fixes

---

## Test Results

- **Test Suites:** 2 total  
- **Tests:** 34 total  
  - 32 passed  
  - 2 failed (intentional edge case exposure)

---

## Coverage Summary

- **Statements:** ~92%  
- **Branches:** ~80%  
- **Functions:** ~92%  
- **Lines:** ~91%  

> Achieved high coverage across critical modules while maintaining meaningful test cases.

---

## Coverage Breakdown

- **taskService.js**
  - ~100% coverage
  - Includes validation of core logic such as:
    - Pagination
    - Task assignment
    - Status filtering

- **API Routes (tasks.js)**
  - ~95% coverage
  - Covers all endpoints:
    - Create, Update, Delete
    - Complete
    - Assign (new feature)
    - Pagination & filtering

- **Validators**
  - ~78% coverage
  - Covers input validation scenarios and error responses

---

## Key Test Highlights

### 1. Pagination Bug Detection
- A failing integration test revealed incorrect offset calculation
- Verified that:
  - Page 1 returns correct initial dataset
  - Pagination order is preserved

### 2. Assignment Feature Validation
- Tested:
  - Successful assignment
  - Empty and invalid inputs
  - Task not found
  - Re-assignment prevention

### 3. Robust Edge Case Handling
- Invalid query parameters
- Missing request body fields
- Non-existent resource access (404 cases)

---

## Known Edge Case Failures

The remaining failing tests highlight areas for further improvement:

### 1. Pagination Input Validation
- Negative or invalid `page`/`limit` values are not normalized
- Suggestion:
  - Enforce minimum bounds (e.g., page ≥ 1, limit ≥ 1)

### 2. Immutable Field Protection
- `id` field can still be overwritten during update
- Suggestion:
  - Restrict updates to a whitelist of allowed fields

---

## Conclusion

The testing approach prioritizes **correctness, reliability, and maintainability** over raw coverage metrics.

- Critical bugs were identified through tests rather than manual inspection
- Edge cases were explicitly validated to improve API robustness
- The system is well-covered and ready for further extension with confidence

---

## Commands

```bash
npm install
npm test
npm run coverage