# `BillingWeb.Payments.Subscription`

An account's subscription to a plan. Status and periods are what the provider last answered
(MishkaPay.Subscription); user_id is the auth user who subscribed.

## Examples

    BillingWeb.Payments.Subscription.changeset(%BillingWeb.Payments.Subscription{}, attrs)

# `changeset`

Casts and validates a subscription for a billing account and plan

# `statuses`

The statuses a subscription can have

---

*Consult [api-reference.md](api-reference.md) for complete listing*
