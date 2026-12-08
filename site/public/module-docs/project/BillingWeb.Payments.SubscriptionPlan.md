# `BillingWeb.Payments.SubscriptionPlan`

A recurring plan. coverage "self" covers the subscribing account, "subtree" its subaccounts too.

## Examples

    BillingWeb.Payments.SubscriptionPlan.changeset(%BillingWeb.Payments.SubscriptionPlan{}, attrs)

# `changeset`

Casts and validates a plan: positive price, 3-letter currency, self or subtree coverage

---

*Consult [api-reference.md](api-reference.md) for complete listing*
