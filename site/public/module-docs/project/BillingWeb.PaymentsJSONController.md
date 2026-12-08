# `BillingWeb.PaymentsJSONController`

Plans, checkout, payments and entitlements for the signed-in user's accounts.

## Examples

    GET /api/payments/plans?account_id=...
    POST /api/payments/checkout

# `checkout`

POST /api/payments/checkout: starts a checkout for a plan and answers the pending payment with its checkout url.

# `create_plan`

POST /api/payments/plans: adds a subscription or purchase plan to an account the user manages.

# `entitlements`

GET /api/payments/entitlements?account_id=: the active subscriptions and paid purchases covering the account.

# `index`

GET /api/payments?account_id=: the account's payments, newest first.

# `plans`

GET /api/payments/plans?account_id=: the account's subscription and purchase plans.

# `providers`

GET /api/payments/providers: the payment provider ids checkout accepts.

# `show`

GET /api/payments/:id: the payment, synced again from its provider.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
