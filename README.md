# JASPAR MCP server

Search transcription factor records and inspect matrix metadata and collections.

Keep the version suffix on each matrix ID so that another reader can retrieve the same record.

## Connect a client

Use Node.js 26 or later. Run these commands in the repository directory.

```sh
npm ci
npm test
```

Replace `/absolute/path/to` with the directory that contains your checkout. Add this entry to your client’s Model Context Protocol (MCP) configuration. The client starts the server over standard input and output.

```json
{
  "mcpServers": {
    "jaspar": {
      "command": "node",
      "args": [
        "/absolute/path/to/jaspar-mcp-server/build/index.js"
      ]
    }
  }
}
```

## Try a request

Select `jaspar_data` in your MCP client. Pass this JSON as the tool arguments.

```json
{
  "method": "search_matrices",
  "tf_name": "CTCF",
  "limit": 1
}
```

## Use with BioClaw

Set `JASPAR_MCP_SERVER_PATH` in BioClaw’s `.env` to the absolute path of this checkout. Run `npm run test:genomics` from BioClaw to check the [whole suite](https://github.com/DanielTillett/bioclaw/blob/main/docs/servers.md). Prepare the other servers in the suite first.

## Operation reference

The server exposes 1 tool and 7 operations.

### `jaspar_data`

Pass one of these values in `method`. Use `tools/list` to check the input schema. Each row shows the other fields in one example request. A dash means the example used only `method`.

| Method | Example fields |
| --- | --- |
| `search_matrices` | `tf_name`, `limit` |
| `get_matrix` | `matrix_id` |
| `get_pwm` | `matrix_id` |
| `scan_sequence` | `matrix_id`, `sequence` |
| `variant_impact` | `matrix_id`, `ref_sequence`, `alt_sequence` |
| `list_collections` | — |
| `list_species` | `limit` |

## Reading the results

The `search_matrices` and `list_species` methods support one-based `page` and `limit` parameters. Check `has_more` before treating results as complete.
