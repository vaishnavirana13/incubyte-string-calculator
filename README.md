# Incubyte TDD Assessment — String Calculator Kata

This repository contains my solution for the **Incubyte String Calculator TDD Assessment**.

## Problem Statement
Implement a simple `add()` function that takes a string of numbers and returns their sum, following TDD principles.

### Requirements
- Returns 0 for an empty string  
- Returns number itself for single input  
- Returns sum for comma-separated numbers  
- Supports newline `\n` as delimiter  
- Supports custom delimiters like `//;\n1;2`  
- Throws exception for negative numbers  
- Shows all negative numbers in the error message  
- Ignores numbers greater than 1000  
- Supports delimiters of any length and multiple delimiters

## ⚙️ Tech Stack
- **Language:** JavaScript (Node.js)
- **Testing Framework:** Jest

## Run Locally

```bash
# Install dependencies
npm install

# Run all tests
npm test
