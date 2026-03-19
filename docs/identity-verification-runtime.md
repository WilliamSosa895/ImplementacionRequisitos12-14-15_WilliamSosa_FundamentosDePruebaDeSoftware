# RF-15 Runtime Flow

## Scope

This document describes the runtime sequence for identity verification before sensitive actions.

## Request Challenge

1. Client calls POST /auth/identity-verification/challenges with accountIdentifier and actionType.
2. Service checks rate limit by account and IP for a 1-hour window.
3. Service creates a challenge with a 15-minute TTL and single-use code hash.
4. Service records a challenge_requested audit event.

## Validate Code

1. Client calls POST /auth/identity-verification/validate with challengeId and 6-digit code.
2. Service rejects used/expired/locked challenges.
3. Invalid code increments failed attempts; after 5 fails, challenge is locked for 15 minutes.
4. Valid code marks challenge as used and authorizes the sensitive action.
5. Service records challenge_rejected or action_authorized audit events.
