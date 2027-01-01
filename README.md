# PatchPilot GitHub Action Demo

Minimal live sandbox repository demonstrating [`anurag-jaiswal-aj/patchpilot@v1`](https://github.com/anurag-jaiswal-aj/patchpilot).

`src/pricing/discount.py` intentionally contains a 1-line boundary bug (`quantity > threshold` instead of `quantity >= threshold`). When CI fails on `pytest -q`, PatchPilot:

1. Reproduces the exact failure twice (flaky-test guard via `.patchpilot.yml`).
2. Generates a minimal source-only fix without touching `tests/` or `.github/`.
3. Verifies the full suite in a secret-scrubbed temp copy of the checkout.
4. Runs an independent cross-model diff audit (no self-grading).
5. Evaluates `.patchpilot.yml` risk rules and opens a Draft PR carrying a SHA-256 **Proof-Carrying PR Card**.
