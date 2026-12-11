---
name: configure-integration
description: Check the connected workspace's integrations and direct users to the Opsphere account portal to add or reconnect a provider.
---

# Configure an integration

1. If `ops_list_integrations` is available, check the provider on the active workspace. Explain any workspace access or eligibility requirements shown by the tool.
2. Direct the user to the [Opsphere account portal](https://admin.opsphere.io) to complete provider setup in the authorized workspace. For AWS and Azure, use the workspace's Cloud Catalog. If the user lacks access to the relevant settings, ask them to contact the workspace administrator.
3. Keep API keys, connection strings, passwords, and verification codes in the secure setup flow. Never ask for these values in a conversation or pass them to tool arguments.
4. After the user completes setup, call `ops_list_integrations` again when available. Run `ops_test_integration` only if the user requests verification and the tool is advertised.
