# `BillingWeb.Payments.BillingAccount`

Billing for one auth account: its provider customer ids. account_id is the auth account's id;
the account tree is read from auth when needed, never copied here.

## Examples

    BillingWeb.Payments.BillingAccount.changeset(%BillingWeb.Payments.BillingAccount{}, attrs)

# `changeset`

Casts and validates a billing account; one per auth account

---

*Consult [api-reference.md](api-reference.md) for complete listing*
