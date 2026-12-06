# `BillingWeb.Payments.Gateway.MishkaPay`

Gateway adapter over mishka_pay. Keys come from `BillingWeb.Payments.Keys` for each tenant (the
master account); mishka_pay adds providers beyond Stripe and PayPal as its own plugins.

## Examples

    BillingWeb.Payments.Gateway.MishkaPay.providers()
    BillingWeb.Payments.Gateway.MishkaPay.fetch_checkout("stripe", checkout_id, tenant)

---

*Consult [api-reference.md](api-reference.md) for complete listing*
