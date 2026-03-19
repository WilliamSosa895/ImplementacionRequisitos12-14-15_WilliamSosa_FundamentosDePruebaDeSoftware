# RF-15 SC-005 Measurement Report

## Objective

At least 95% of users should complete verification on the first attempt with a valid code.

## Instrumentation

- Metric service: backend/src/services/identityVerificationMetricsService.js
- Integration point: backend/src/services/identityVerificationService.js

## Measurement Status

First-attempt success telemetry is recorded through registerIdentityVerificationValidationMetric.
