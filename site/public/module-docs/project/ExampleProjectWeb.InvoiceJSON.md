# `ExampleProjectWeb.InvoiceJSON`

Renders invoices for the Invoice JSON controller.

## Examples

    ExampleProjectWeb.InvoiceJSON.show(%{invoice: invoice, query_data: %{}})

# `show`

Renders a invoice or list of invoices.

## Examples
    iex> render(conn, :show, invoices: invoices)
    {:ok, %{data: [%Invoice{}]}

    iex> render(conn, :show, invoice: invoice)
    {:ok, %{data: %Invoice{}}}

# `show_partial`

Renders invoices from batch operations

## Examples
    iex> render(conn, :show_partial, succeeded: invoice_maps, failed: invoice_changesets)
    {:partial_success, [%Invoice{}], [%Changeset{}]}

---

*Consult [api-reference.md](api-reference.md) for complete listing*
