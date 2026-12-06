# `Docsite2.Tasks.ExportConfig`

Writes the :ui config groups to a UI's .env as VITE_<GROUP>_<KEY> variables, so the React app
reads them through import.meta.env.

## Examples

    Docsite2.Tasks.ExportConfig.generate_env_file("apps/docsite2_ui")
    # writes apps/docsite2_ui/.env with lines like VITE_UI_API_URL=...

# `generate_env_file`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
