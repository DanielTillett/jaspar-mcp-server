# JASPAR MCP server

The `search_matrices` and `list_species` methods support one-based `page` and `limit` parameters. Check `has_more` before treating results as complete.

## Local checks

Use Node.js 26 or later. Run `npm ci` and `npm test` to build the server and run offline tests over MCP stdio. Run `npm start` to start the server.
