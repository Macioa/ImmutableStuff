# `ExampleProject.InvoiceContext`

The InvoiceContext context: create, get, list, update and delete invoices, one or many.

## Examples

    ExampleProject.InvoiceContext.create_invoice(%{})
    ExampleProject.InvoiceContext.list_invoices(%{"page" => 1})
    ExampleProject.InvoiceContext.get_invoice(id)

# `change_invoice`

change_invoice(invoices) when is_list invoices -> Returns a list of `%Ecto.Changeset{}` for tracking invoice changes

## Examples
    iex> change_invoice([{invoice1, attrs1}, {invoice2, attrs2}])
    %Ecto.Changeset{data: [%Invoice{}, %Invoice{}]}

change_invoice(%Invoice{} = invoice, attrs \ %{}) -> Returns `%Ecto.Changeset{}` for tracking invoice changes.

## Examples
    iex> change_invoice(invoice)
    %Ecto.Changeset{data: %Invoice{}}

# `change_invoice`

# `create_invoice`

Create invoices by id.

## Examples

create_invoice(attrs) when is_list attrs -> Creates invoices from an array of attrs.

## Examples
  iex> create_invoice([%{field: value}, %{field: value}])
  {:ok, [%Invoice{}, %Invoice{}]}

create_invoice(attrs  %{}) -> Creates a invoice.

## Examples
  iex> create_invoice(%{field: value})
  {:ok, %Invoice{}}
  iex> create_invoice(%{field: bad_value})
  {:error, %Ecto.Changeset{}}

# `delete_invoice`

Delete invoices by id.

## Examples

## Examples
  iex> delete_invoice([invoice, invoice])
  {:ok, [%Invoice{}, %Invoice{}]}

## Examples
  iex> delete_invoice(invoice)
  {:ok, %Invoice{}}
  iex> delete_invoice(invoice)
  {:error, %Ecto.Changeset{}}

## Examples
  iex> delete_invoice(invoice)
  {:ok, %Invoice{}}
  iex> delete_invoice(invoice)
  {:error, %Ecto.Changeset{}}

# `get_invoice`

# `get_invoice!`

    Retrieve invoices by id.

    ## Examples
  
    get_invoice!(ids) when is_list(ids) -> Gets specified invoices.
    
    iex> get_invoice!([123, 456])
      [%Invoice{}, %Invoice{}]
      %Invoice{}

  get_invoice!(id) -> Gets a single invoice.
      Raises `Ecto.NoResultsError` if the Invoice does not exist.

  ## Examples
      iex> get_invoice!(123)
      %Invoice{}
      iex> get_invoice!(456)
      ** (Ecto.NoResultsError)    

  get_invoice!(id) -> Gets a single invoice.
      Raises `Ecto.NoResultsError` if the Invoice does not exist.

  ## Examples
      iex> get_invoice!(123)
      %Invoice{}
      iex> get_invoice!(456)
      ** (Ecto.NoResultsError)    

# `list_invoices`

Returns the list of invoices.

## Examples
    iex> list_invoices()
    [%Invoice{}, ...]

# `list_invoices_by`

Use a Dynamic Query to get a list of invoices with specific values for any directly queryable fields.

# `update_invoice`

Update invoices records.

## Examples

update_invoice(invoices) when is_list invoices -> Updates invoices with an array of tuples [{invoice, attrs}].

## Examples
iex> update_invoice([{%{field: new_value}}, {%{field: new_value}}])
{:ok, [%Invoice{}, %Invoice{}]}

update_invoice(%Invoice{} = invoice, attrs) -> Updates a invoice.

## Examples
iex> update_invoice(invoice, %{field: new_value})
{:ok, %Invoice{}}
iex> update_invoice(invoice, %{field: bad_value})
{:error, %Ecto.Changeset{}}

---

*Consult [api-reference.md](api-reference.md) for complete listing*
