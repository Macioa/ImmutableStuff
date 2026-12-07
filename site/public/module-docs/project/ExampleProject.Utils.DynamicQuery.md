# `ExampleProject.Utils.DynamicQuery`

A utility module for building dynamic queries based on controller level restful query params.
Pass the params and schema to by_schema to convert the restful query to a database query.

## Examples

    query = ExampleProject.Utils.DynamicQuery.by_schema(%{"title" => "hello"}, Post)
    Repo.all(query)

# `apply_filter`

Build query with parsed params.

# `by_schema`

Given a map of controller level restful query params and a schema module,
    cast controller parameters to schema types for dynamic Ecto query construction.

# `get_schema_field_types`

Given a schema module, return a map of field names to their types.

# `validate_params`

Given controller level params and designated field types, validate the mathmatical operator and return a list of parsed params.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
