# `ExampleProject.Tasks.ExportConfig`

Writes the :ui config groups to a UI's .env as VITE_<GROUP>_<KEY> variables, so the React app
reads them through import.meta.env.

## Examples

    ExampleProject.Tasks.ExportConfig.generate_env_file("apps/example_project_ui")
    # writes apps/example_project_ui/.env with lines like VITE_UI_API_URL=...

# `generate_env_file`

Writes env_path/.env with the :ui config values as VITE_ variables for React.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
