# `BillingWeb.Payments.PurchasePlan`

A one-time purchase. coverage "self" covers the buying account, "subtree" its subaccounts too.

## Examples

    BillingWeb.Payments.PurchasePlan.changeset(%BillingWeb.Payments.PurchasePlan{}, attrs)

# `changeset`

Casts and validates a plan: positive price, 3-letter currency, self or subtree coverage

---

*Consult [api-reference.md](api-reference.md) for complete listing*
