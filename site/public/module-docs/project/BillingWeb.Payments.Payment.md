# `BillingWeb.Payments.Payment`

One charge or refund through a provider, for a subscription or a purchase. Its id is the
reference the provider echoes back.

## Examples

    BillingWeb.Payments.Payment.changeset(%BillingWeb.Payments.Payment{}, attrs)

# `changeset`

Casts and validates a payment; it pays for exactly one subscription or one purchase

# `statuses`

The statuses a payment can have

---

*Consult [api-reference.md](api-reference.md) for complete listing*
