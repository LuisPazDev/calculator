# Calculator · Luis Paz Dev

[Open Calculator](https://luispazdev.github.io/calculator/)

2026 update of my 2022 educational project. This standalone edition replaces the original React and mathjs build with a dependency-free interface. The 2022 source remains in Git history.

Open index.html in a modern browser. Use the buttons or keyboard, Enter or = to evaluate, Escape to clear and Backspace to edit. Multiplication and division take precedence. A new operator replaces the previous one. Start with a minus for negative numbers.

Arithmetic uses BigInt fractions within each expression. Results are rounded to 12 decimal places before reuse. Input is limited to 64 characters. No accounts, analytics or remote services.

Run node test.cjs for arithmetic checks. With Python Playwright and its browsers installed, run python smoke.py chromium and python smoke.py webkit for responsive and keyboard checks. The gh-pages branch contains only the three runtime files from main.
Keyboard check: calculate 2+3*4, enter 1/0, then type 0.1+0.2. Expect 14, an error, then 0.3 without a reload. Escape clears the expression.
