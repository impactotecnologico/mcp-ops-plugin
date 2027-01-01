# Auditoría de etiquetas de tools para ChatGPT

Generada desde el catálogo MCP local completo. Las etiquetas visibles para ChatGPT son independientes de la regla existente de planes: cambiar una etiqueta no concede ni quita acceso.

- `readOnlyHint`: la tool se limita a consultar o calcular.
- `destructiveHint`: puede borrar, sobrescribir, revocar o ejecutar una acción irreversible.
- `openWorldHint`: puede cambiar un sistema público o un tercero externo.

- Tools auditadas: 656
- Solo lectura: 592
- Con efectos o cambios de estado: 64
- Destructivas o irreversibles: 35
- Cambian sistemas públicos o externos: 19
- Bloqueadas por la regla existente del plan de solo lectura: 40

| Tool | readOnlyHint | destructiveHint | openWorldHint | Impacto real | Regla existente del plan de solo lectura |
|---|:---:|:---:|:---:|---|:---:|
| `akamai_cache_purge` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `akamai_diag` | true | false | false | Solo consulta | Permitida |
| `akamai_papi_redirects` | true | false | false | Solo consulta | Permitida |
| `akamai_papi_rules` | true | false | false | Solo consulta | Permitida |
| `akamai_properties_list` | true | false | false | Solo consulta | Permitida |
| `akamai_properties_search` | true | false | false | Solo consulta | Permitida |
| `akamai_waf_policies` | true | false | false | Solo consulta | Permitida |
| `akamai_waf_rules` | true | false | false | Solo consulta | Permitida |
| `alerts_active` | true | false | false | Solo consulta | Permitida |
| `alg_incidents` | true | false | false | Solo consulta | Permitida |
| `alg_index_settings` | true | false | false | Solo consulta | Permitida |
| `alg_indices_list` | true | false | false | Solo consulta | Permitida |
| `alg_logs` | true | false | false | Solo consulta | Permitida |
| `alg_object_get` | true | false | false | Solo consulta | Permitida |
| `alg_search` | true | false | false | Solo consulta | Permitida |
| `alg_status` | true | false | false | Solo consulta | Permitida |
| `argocd_app_resources` | true | false | false | Solo consulta | Permitida |
| `argocd_app_unhealthy` | true | false | false | Solo consulta | Permitida |
| `argocd_debug` | true | false | false | Solo consulta | Permitida |
| `argocd_get_app` | true | false | false | Solo consulta | Permitida |
| `argocd_list_apps` | true | false | false | Solo consulta | Permitida |
| `argocd_list_clusters` | true | false | false | Solo consulta | Permitida |
| `atlas_access_list_get` | true | false | false | Solo consulta | Permitida |
| `atlas_alerts_active` | true | false | false | Solo consulta | Permitida |
| `atlas_backup_policy_get` | true | false | false | Solo consulta | Permitida |
| `atlas_backups_list` | true | false | false | Solo consulta | Permitida |
| `atlas_cluster_get` | true | false | false | Solo consulta | Permitida |
| `atlas_clusters_list` | true | false | false | Solo consulta | Permitida |
| `atlas_database_users_list` | true | false | false | Solo consulta | Permitida |
| `atlas_events_recent` | true | false | false | Solo consulta | Permitida |
| `atlas_maintenance_window_get` | true | false | false | Solo consulta | Permitida |
| `atlas_measurements_query` | true | false | false | Solo consulta | Permitida |
| `atlas_metrics_summary` | true | false | false | Solo consulta | Permitida |
| `atlas_performance_advisor_indexes` | true | false | false | Solo consulta | Permitida |
| `atlas_performance_advisor_summary` | true | false | false | Solo consulta | Permitida |
| `atlas_private_endpoints_list` | true | false | false | Solo consulta | Permitida |
| `atlas_processes_list` | true | false | false | Solo consulta | Permitida |
| `atlas_project_status` | true | false | false | Solo consulta | Permitida |
| `atlas_projects_list` | true | false | false | Solo consulta | Permitida |
| `atlas_quick_status` | true | false | false | Solo consulta | Permitida |
| `atlas_search_indexes_list` | true | false | false | Solo consulta | Permitida |
| `atlas_slow_queries_recent` | true | false | false | Solo consulta | Permitida |
| `atlas_tls_summary` | true | false | false | Solo consulta | Permitida |
| `aws_access_analyzer_get_finding` | true | false | false | Solo consulta | Permitida |
| `aws_access_analyzer_list_findings` | true | false | false | Solo consulta | Permitida |
| `aws_athena_query` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `aws_bedrock_agent_alias_update` | false | false | false | Cambia estado privado de forma acotada | Bloqueada |
| `aws_bedrock_agent_diagnose` | true | false | false | Solo consulta | Permitida |
| `aws_bedrock_agent_invoke` | false | false | false | Cambia estado privado de forma acotada | Bloqueada |
| `aws_bedrock_agent_prepare` | false | false | false | Cambia estado privado de forma acotada | Bloqueada |
| `aws_bedrock_agents_list` | true | false | false | Solo consulta | Permitida |
| `aws_bedrock_ingestion_jobs_list` | true | false | false | Solo consulta | Permitida |
| `aws_bedrock_knowledge_base_describe` | true | false | false | Solo consulta | Permitida |
| `aws_bedrock_knowledge_base_ingest_start` | false | false | false | Cambia estado privado de forma acotada | Bloqueada |
| `aws_bedrock_knowledge_base_retrieve` | true | false | false | Solo consulta | Permitida |
| `aws_bedrock_knowledge_bases_list` | true | false | false | Solo consulta | Permitida |
| `aws_bedrock_metrics_summary` | true | false | false | Solo consulta | Permitida |
| `aws_budget_status` | true | false | false | Solo consulta | Permitida |
| `aws_cli_query` | true | false | false | Solo consulta | Permitida |
| `aws_cloudtrail_lookup_events` | true | false | false | Solo consulta | Permitida |
| `aws_cloudwatch_log_groups_list` | true | false | false | Solo consulta | Permitida |
| `aws_cloudwatch_log_streams_list` | true | false | false | Solo consulta | Permitida |
| `aws_cloudwatch_logs_anomalies_list` | true | false | false | Solo consulta | Permitida |
| `aws_cloudwatch_logs_anomaly_detectors_list` | true | false | false | Solo consulta | Permitida |
| `aws_cloudwatch_logs_insights_query` | true | false | false | Solo consulta | Permitida |
| `aws_cloudwatch_logs_search` | true | false | false | Solo consulta | Permitida |
| `aws_codeartifact_packages` | true | false | false | Solo consulta | Permitida |
| `aws_codeartifact_versions` | true | false | false | Solo consulta | Permitida |
| `aws_cost_account_summary` | true | false | false | Solo consulta | Permitida |
| `aws_cost_anomalies_list` | true | false | false | Solo consulta | Permitida |
| `aws_cost_by_service` | true | false | false | Solo consulta | Permitida |
| `aws_cost_by_tag` | true | false | false | Solo consulta | Permitida |
| `aws_cost_compare_periods` | true | false | false | Solo consulta | Permitida |
| `aws_cost_daily_trend` | true | false | false | Solo consulta | Permitida |
| `aws_cost_forecast` | true | false | false | Solo consulta | Permitida |
| `aws_cost_record_types` | true | false | false | Solo consulta | Permitida |
| `aws_dynamodb_describe_table` | true | false | false | Solo consulta | Permitida |
| `aws_dynamodb_query` | true | false | false | Solo consulta | Permitida |
| `aws_ecr_images` | true | false | false | Solo consulta | Permitida |
| `aws_ecr_repos` | true | false | false | Solo consulta | Permitida |
| `aws_guardduty_get_finding` | true | false | false | Solo consulta | Permitida |
| `aws_guardduty_list_findings` | true | false | false | Solo consulta | Permitida |
| `aws_iam_posture_audit` | true | false | false | Solo consulta | Permitida |
| `aws_lambda_agent_diagnose` | true | false | false | Solo consulta | Permitida |
| `aws_rds_data_query` | true | false | false | Solo consulta | Permitida |
| `aws_s3_find` | true | false | false | Solo consulta | Permitida |
| `aws_secretsmanager_describe` | true | false | false | Solo consulta | Permitida |
| `aws_secretsmanager_list` | true | false | false | Solo consulta | Permitida |
| `aws_securityhub_list_findings` | true | false | false | Solo consulta | Permitida |
| `aws_session_revoke` | false | true | false | Sobrescribe, elimina o revoca estado privado | Bloqueada |
| `aws_session_status` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `aws_sso_login` | false | false | false | Cambia estado privado de forma acotada | Bloqueada |
| `aws_sso_login_device_poll` | false | false | false | Cambia estado privado de forma acotada | Bloqueada |
| `aws_sso_login_device_start` | false | false | false | Cambia estado privado de forma acotada | Bloqueada |
| `aws_sso_login_global_poll` | false | false | false | Cambia estado privado de forma acotada | Bloqueada |
| `aws_sso_login_global_start` | false | false | false | Cambia estado privado de forma acotada | Bloqueada |
| `aws_sso_login_remote` | false | false | false | Cambia estado privado de forma acotada | Bloqueada |
| `aws_sso_logout` | false | true | false | Sobrescribe, elimina o revoca estado privado | Bloqueada |
| `aws_sts_whoami` | true | false | false | Solo consulta | Permitida |
| `azure_activity_log_query` | true | false | false | Solo consulta | Permitida |
| `azure_ai_deployment_status` | true | false | false | Solo consulta | Permitida |
| `azure_ai_deployments` | true | false | false | Solo consulta | Permitida |
| `azure_blob_find` | true | false | false | Solo consulta | Permitida |
| `azure_budget_status` | true | false | false | Solo consulta | Permitida |
| `azure_cli_query` | true | false | false | Solo consulta | Permitida |
| `azure_copilot_agent_status` | true | false | false | Solo consulta | Permitida |
| `azure_copilot_agents` | true | false | false | Solo consulta | Permitida |
| `azure_cost_breakdown` | true | false | false | Solo consulta | Permitida |
| `azure_cost_summary` | true | false | false | Solo consulta | Permitida |
| `azure_defender_alerts_list` | true | false | false | Solo consulta | Permitida |
| `azure_devops_pipeline_run_get` | true | false | false | Solo consulta | Permitida |
| `azure_devops_pipelines_latest` | true | false | false | Solo consulta | Permitida |
| `azure_devops_projects` | true | false | false | Solo consulta | Permitida |
| `azure_devops_work_item_get` | true | false | false | Solo consulta | Permitida |
| `azure_devops_work_items_search` | true | false | false | Solo consulta | Permitida |
| `azure_dns_lookup` | true | false | false | Solo consulta | Permitida |
| `azure_keyvault_secret_metadata` | true | false | false | Solo consulta | Permitida |
| `azure_keyvault_secrets_list` | true | false | false | Solo consulta | Permitida |
| `azure_log_analytics_query` | true | false | false | Solo consulta | Permitida |
| `azure_power_automate_flows` | true | false | false | Solo consulta | Permitida |
| `azure_power_automate_runs` | true | false | false | Solo consulta | Permitida |
| `azure_power_platform_environment_get` | true | false | false | Solo consulta | Permitida |
| `azure_power_platform_environments` | true | false | false | Solo consulta | Permitida |
| `azure_resource_groups` | true | false | false | Solo consulta | Permitida |
| `azure_servicebus_dlq_content` | true | false | false | Solo consulta | Permitida |
| `azure_servicebus_health_overview` | true | false | false | Solo consulta | Permitida |
| `azure_servicebus_message_explorer` | true | false | false | Solo consulta | Permitida |
| `azure_servicebus_monitoring_report` | true | false | false | Solo consulta | Permitida |
| `azure_servicebus_namespace_health` | true | false | false | Solo consulta | Permitida |
| `azure_servicebus_namespaces` | true | false | false | Solo consulta | Permitida |
| `azure_servicebus_queue_deadletter` | true | false | false | Solo consulta | Permitida |
| `azure_servicebus_queue_metrics` | true | false | false | Solo consulta | Permitida |
| `azure_servicebus_queues` | true | false | false | Solo consulta | Permitida |
| `azure_servicebus_resourcegroup_detect` | true | false | false | Solo consulta | Permitida |
| `azure_servicebus_topic_sub_metrics` | true | false | false | Solo consulta | Permitida |
| `azure_servicebus_topic_subscriptions` | true | false | false | Solo consulta | Permitida |
| `azure_servicebus_topics` | true | false | false | Solo consulta | Permitida |
| `azure_subscription_set` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `azure_subscriptions_list` | true | false | false | Solo consulta | Permitida |
| `azure_user_login_poll` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `azure_user_login_start` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `azure_user_session_revoke` | false | true | false | Sobrescribe, elimina o revoca estado privado | Bloqueada |
| `azure_user_session_status` | true | false | false | Solo consulta | Permitida |
| `bb_branches_list` | true | false | false | Solo consulta | Permitida |
| `bb_commits_list` | true | false | false | Solo consulta | Permitida |
| `bb_pipeline_diagnose` | true | false | false | Solo consulta | Permitida |
| `bb_pipeline_get` | true | false | false | Solo consulta | Permitida |
| `bb_pipelines_latest` | true | false | false | Solo consulta | Permitida |
| `bb_pr_commits` | true | false | false | Solo consulta | Permitida |
| `bb_pr_diff` | true | false | false | Solo consulta | Permitida |
| `bb_pr_diffstat` | true | false | false | Solo consulta | Permitida |
| `bb_pr_get` | true | false | false | Solo consulta | Permitida |
| `bb_pr_search` | true | false | false | Solo consulta | Permitida |
| `bb_repos_list` | true | false | false | Solo consulta | Permitida |
| `bb_tags_list` | true | false | false | Solo consulta | Permitida |
| `bb_usage_summary` | true | false | false | Solo consulta | Permitida |
| `cert_status` | true | false | false | Solo consulta | Permitida |
| `cf_account_ruleset_entrypoint_get` | true | false | false | Solo consulta | Permitida |
| `cf_account_ruleset_get` | true | false | false | Solo consulta | Permitida |
| `cf_analytics_overview` | true | false | false | Solo consulta | Permitida |
| `cf_cache_analytics` | true | false | false | Solo consulta | Permitida |
| `cf_cache_probe` | true | false | false | Solo consulta | Permitida |
| `cf_cache_purge` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `cf_cache_purge_history` | true | false | false | Solo consulta | Permitida |
| `cf_cache_rules_list` | true | false | false | Solo consulta | Permitida |
| `cf_cache_rules_replace` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `cf_cname_flattening_get` | true | false | false | Solo consulta | Permitida |
| `cf_cname_flattening_set` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `cf_config_rules_list` | true | false | false | Solo consulta | Permitida |
| `cf_config_rules_replace` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `cf_dns_records` | true | false | false | Solo consulta | Permitida |
| `cf_firewall_events` | true | false | false | Solo consulta | Permitida |
| `cf_http_security_breakdown` | true | false | false | Solo consulta | Permitida |
| `cf_http_security_samples` | true | false | false | Solo consulta | Permitida |
| `cf_http_security_top_talkers` | true | false | false | Solo consulta | Permitida |
| `cf_kv_keys_list` | true | false | false | Solo consulta | Permitida |
| `cf_kv_namespaces_list` | true | false | false | Solo consulta | Permitida |
| `cf_kv_value_get` | true | false | false | Solo consulta | Permitida |
| `cf_lb_monitors_list` | true | false | false | Solo consulta | Permitida |
| `cf_lb_pools_list` | true | false | false | Solo consulta | Permitida |
| `cf_load_balancer_get` | true | false | false | Solo consulta | Permitida |
| `cf_load_balancers_list` | true | false | false | Solo consulta | Permitida |
| `cf_logpush_job_get` | true | false | false | Solo consulta | Permitida |
| `cf_logpush_jobs_list` | true | false | false | Solo consulta | Permitida |
| `cf_origin_rules_list` | true | false | false | Solo consulta | Permitida |
| `cf_origin_rules_replace` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `cf_page_rule_create` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `cf_page_rule_delete` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `cf_page_rule_update` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `cf_page_rules_list` | true | false | false | Solo consulta | Permitida |
| `cf_quick_status` | true | false | false | Solo consulta | Permitida |
| `cf_redirect_rules_list` | true | false | false | Solo consulta | Permitida |
| `cf_redirect_rules_replace` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `cf_rules_list_items` | true | false | false | Solo consulta | Permitida |
| `cf_rules_lists_list` | true | false | false | Solo consulta | Permitida |
| `cf_ruleset_entrypoint_get` | true | false | false | Solo consulta | Permitida |
| `cf_ruleset_entrypoint_update` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `cf_rulesets_list` | true | false | false | Solo consulta | Permitida |
| `cf_snippet_rules_list` | true | false | false | Solo consulta | Permitida |
| `cf_snippets_list` | true | false | false | Solo consulta | Permitida |
| `cf_ssl_certificate_packs` | true | false | false | Solo consulta | Permitida |
| `cf_ssl_mode_get` | true | false | false | Solo consulta | Permitida |
| `cf_ssl_mode_set` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `cf_ssl_verification` | true | false | false | Solo consulta | Permitida |
| `cf_transform_rules_list` | true | false | false | Solo consulta | Permitida |
| `cf_transform_rules_replace` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `cf_waf_custom_rules_list` | true | false | false | Solo consulta | Permitida |
| `cf_waf_custom_rules_replace` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `cf_waf_ip_audit` | true | false | false | Solo consulta | Permitida |
| `cf_workers_domains_list` | true | false | false | Solo consulta | Permitida |
| `cf_workers_route_create` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `cf_workers_route_delete` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `cf_workers_route_update` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `cf_workers_routes_list` | true | false | false | Solo consulta | Permitida |
| `cf_workers_script_deployments` | true | false | false | Solo consulta | Permitida |
| `cf_workers_scripts_list` | true | false | false | Solo consulta | Permitida |
| `cf_zone_settings_get` | true | false | false | Solo consulta | Permitida |
| `cf_zone_status` | true | false | false | Solo consulta | Permitida |
| `cf_zones_list` | true | false | false | Solo consulta | Permitida |
| `check_aws_session_for_env` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `check_azure_session_for_account` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `confluence_page_read` | true | false | false | Solo consulta | Permitida |
| `confluence_search` | true | false | false | Solo consulta | Permitida |
| `ctf_content_type_get` | true | false | false | Solo consulta | Permitida |
| `ctf_content_types_list` | true | false | false | Solo consulta | Permitida |
| `ctf_entries_search` | true | false | false | Solo consulta | Permitida |
| `ctf_entry_get` | true | false | false | Solo consulta | Permitida |
| `ctf_environments_list` | true | false | false | Solo consulta | Permitida |
| `ctf_graphql_query` | true | false | false | Solo consulta | Permitida |
| `ctf_graphql_schema_introspect` | true | false | false | Solo consulta | Permitida |
| `ctf_spaces_list` | true | false | false | Solo consulta | Permitida |
| `dd_apm_traces_search` | true | false | false | Solo consulta | Permitida |
| `dd_downtimes_active` | true | false | false | Solo consulta | Permitida |
| `dd_errors_by_service` | true | false | false | Solo consulta | Permitida |
| `dd_errors_recent` | true | false | false | Solo consulta | Permitida |
| `dd_events_search` | true | false | false | Solo consulta | Permitida |
| `dd_log_get` | true | false | false | Solo consulta | Permitida |
| `dd_logs_aggregate` | true | false | false | Solo consulta | Permitida |
| `dd_logs_search` | true | false | false | Solo consulta | Permitida |
| `dd_metrics_query` | true | false | false | Solo consulta | Permitida |
| `dd_monitors_lookup` | true | false | false | Solo consulta | Permitida |
| `dd_synthetics_results` | true | false | false | Solo consulta | Permitida |
| `dd_synthetics_summary` | true | false | false | Solo consulta | Permitida |
| `dd_usage_breakdown` | true | false | false | Solo consulta | Permitida |
| `dd_usage_summary` | true | false | false | Solo consulta | Permitida |
| `dd_waf_bots` | true | false | false | Solo consulta | Permitida |
| `deployment_status` | true | false | false | Solo consulta | Permitida |
| `dns_lookup` | true | false | false | Solo consulta | Permitida |
| `dnssec_check` | true | false | false | Solo consulta | Permitida |
| `ecs_sync_cluster_metadata` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `eks_sync_cluster_metadata` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `eks_update_kubeconfig` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `env_capacity_overview` | true | false | false | Solo consulta | Permitida |
| `env_errors_overview` | true | false | false | Solo consulta | Permitida |
| `env_health_summary` | true | false | false | Solo consulta | Permitida |
| `ga4_acquisition_report` | true | false | false | Solo consulta | Permitida |
| `ga4_audience_overview` | true | false | false | Solo consulta | Permitida |
| `ga4_compare_periods` | true | false | false | Solo consulta | Permitida |
| `ga4_conversions_report` | true | false | false | Solo consulta | Permitida |
| `ga4_custom_report` | true | false | false | Solo consulta | Permitida |
| `ga4_events_report` | true | false | false | Solo consulta | Permitida |
| `ga4_funnel_analysis` | true | false | false | Solo consulta | Permitida |
| `ga4_geo_device_report` | true | false | false | Solo consulta | Permitida |
| `ga4_organic_landing_report` | true | false | false | Solo consulta | Permitida |
| `ga4_pages_performance` | true | false | false | Solo consulta | Permitida |
| `ga4_properties_list` | true | false | false | Solo consulta | Permitida |
| `ga4_property_details` | true | false | false | Solo consulta | Permitida |
| `ga4_realtime_overview` | true | false | false | Solo consulta | Permitida |
| `ga4_tracking_config` | true | false | false | Solo consulta | Permitida |
| `ga4_traffic_overview` | true | false | false | Solo consulta | Permitida |
| `ghe_actions_diagnose` | true | false | false | Solo consulta | Permitida |
| `ghe_actions_latest` | true | false | false | Solo consulta | Permitida |
| `ghe_actions_latest_jobs` | true | false | false | Solo consulta | Permitida |
| `ghe_actions_latest_logs` | true | false | false | Solo consulta | Permitida |
| `ghe_actions_usage` | true | false | false | Solo consulta | Permitida |
| `ghe_billing_summary` | true | false | false | Solo consulta | Permitida |
| `ghe_branches_list` | true | false | false | Solo consulta | Permitida |
| `ghe_commits_list` | true | false | false | Solo consulta | Permitida |
| `ghe_deploy_keys_list` | true | false | false | Solo consulta | Permitida |
| `ghe_org_audit_log_list` | true | false | false | Solo consulta | Permitida |
| `ghe_org_repos` | true | false | false | Solo consulta | Permitida |
| `ghe_pr_detail` | true | false | false | Solo consulta | Permitida |
| `ghe_pr_diff` | true | false | false | Solo consulta | Permitida |
| `ghe_pr_files` | true | false | false | Solo consulta | Permitida |
| `ghe_repo_prs` | true | false | false | Solo consulta | Permitida |
| `ghe_repo_summary` | true | false | false | Solo consulta | Permitida |
| `ghe_search_code` | true | false | false | Solo consulta | Permitida |
| `ghe_secret_scanning_alerts_list` | true | false | false | Solo consulta | Permitida |
| `ghe_tags_list` | true | false | false | Solo consulta | Permitida |
| `ghe_workflow_dispatch` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `ghe_workflow_list` | true | false | false | Solo consulta | Permitida |
| `ghe_workflow_runs_list` | true | false | false | Solo consulta | Permitida |
| `ghe_workflows_pr_target_list` | true | false | false | Solo consulta | Permitida |
| `gl_billing_summary` | true | false | false | Solo consulta | Permitida |
| `gl_branches_list` | true | false | false | Solo consulta | Permitida |
| `gl_ci_usage` | true | false | false | Solo consulta | Permitida |
| `gl_commits_list` | true | false | false | Solo consulta | Permitida |
| `gl_mr_changes` | true | false | false | Solo consulta | Permitida |
| `gl_mr_commits` | true | false | false | Solo consulta | Permitida |
| `gl_mr_diff` | true | false | false | Solo consulta | Permitida |
| `gl_mr_get` | true | false | false | Solo consulta | Permitida |
| `gl_mr_search` | true | false | false | Solo consulta | Permitida |
| `gl_pipeline_diagnose` | true | false | false | Solo consulta | Permitida |
| `gl_pipeline_get` | true | false | false | Solo consulta | Permitida |
| `gl_pipelines_latest` | true | false | false | Solo consulta | Permitida |
| `gl_projects_list` | true | false | false | Solo consulta | Permitida |
| `gl_tags_list` | true | false | false | Solo consulta | Permitida |
| `google_link_revoke` | false | true | false | Sobrescribe, elimina o revoca estado privado | Bloqueada |
| `google_link_start` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `google_link_status` | true | false | false | Solo consulta | Permitida |
| `grafana_alert_rules_list` | true | false | false | Solo consulta | Permitida |
| `grafana_alerts_firing` | true | false | false | Solo consulta | Permitida |
| `grafana_annotations_list` | true | false | false | Solo consulta | Permitida |
| `grafana_cloud_usage_breakdown` | true | false | false | Solo consulta | Permitida |
| `grafana_cloud_usage_summary` | true | false | false | Solo consulta | Permitida |
| `grafana_dashboard_get` | true | false | false | Solo consulta | Permitida |
| `grafana_dashboard_panel_promql` | true | false | false | Solo consulta | Permitida |
| `grafana_dashboards_search` | true | false | false | Solo consulta | Permitida |
| `grafana_datasource_health` | true | false | false | Solo consulta | Permitida |
| `grafana_datasources_list` | true | false | false | Solo consulta | Permitida |
| `grafana_prom_query` | true | false | false | Solo consulta | Permitida |
| `grafana_sm_check_get` | true | false | false | Solo consulta | Permitida |
| `grafana_sm_checks_list` | true | false | false | Solo consulta | Permitida |
| `grafana_status` | true | false | false | Solo consulta | Permitida |
| `gsc_device_country_report` | true | false | false | Solo consulta | Permitida |
| `gsc_performance_overview` | true | false | false | Solo consulta | Permitida |
| `gsc_period_comparison` | true | false | false | Solo consulta | Permitida |
| `gsc_pillar_index_audit` | true | false | false | Solo consulta | Permitida |
| `gsc_query_page_report` | true | false | false | Solo consulta | Permitida |
| `gsc_search_opportunities` | true | false | false | Solo consulta | Permitida |
| `gsc_search_trends` | true | false | false | Solo consulta | Permitida |
| `gsc_sitemaps_list` | true | false | false | Solo consulta | Permitida |
| `gsc_sitemaps_submit` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `gsc_sites_list` | true | false | false | Solo consulta | Permitida |
| `gsc_top_pages` | true | false | false | Solo consulta | Permitida |
| `gsc_top_queries` | true | false | false | Solo consulta | Permitida |
| `gsc_url_inspection` | true | false | false | Solo consulta | Permitida |
| `gtm_accounts_list` | true | false | false | Solo consulta | Permitida |
| `gtm_container_details` | true | false | false | Solo consulta | Permitida |
| `gtm_containers_list` | true | false | false | Solo consulta | Permitida |
| `gtm_live_version` | true | false | false | Solo consulta | Permitida |
| `gtm_tags_list` | true | false | false | Solo consulta | Permitida |
| `gtm_triggers_list` | true | false | false | Solo consulta | Permitida |
| `gtm_variables_list` | true | false | false | Solo consulta | Permitida |
| `gtm_version_diff` | true | false | false | Solo consulta | Permitida |
| `gtm_versions_list` | true | false | false | Solo consulta | Permitida |
| `gtm_workspaces_status` | true | false | false | Solo consulta | Permitida |
| `helius_asset` | true | false | false | Solo consulta | Permitida |
| `helius_transactions` | true | false | false | Solo consulta | Permitida |
| `helius_webhook_list` | true | false | false | Solo consulta | Permitida |
| `http_check` | true | false | false | Solo consulta | Permitida |
| `infra_tfvars_catalog` | true | false | false | Solo consulta | Permitida |
| `infra_tfvars_find` | true | false | false | Solo consulta | Permitida |
| `investigation_close` | true | false | false | Solo consulta | Permitida |
| `investigation_open` | true | false | false | Solo consulta | Permitida |
| `jenkins_artifacts_list` | true | false | false | Solo consulta | Permitida |
| `jenkins_build_get` | true | false | false | Solo consulta | Permitida |
| `jenkins_build_log` | true | false | false | Solo consulta | Permitida |
| `jenkins_builds_latest` | true | false | false | Solo consulta | Permitida |
| `jenkins_job_get` | true | false | false | Solo consulta | Permitida |
| `jenkins_jobs_list` | true | false | false | Solo consulta | Permitida |
| `jenkins_nodes_list` | true | false | false | Solo consulta | Permitida |
| `jenkins_pipeline_diagnose` | true | false | false | Solo consulta | Permitida |
| `jenkins_queue_list` | true | false | false | Solo consulta | Permitida |
| `jenkins_status` | true | false | false | Solo consulta | Permitida |
| `jenkins_test_report` | true | false | false | Solo consulta | Permitida |
| `jenkins_views_list` | true | false | false | Solo consulta | Permitida |
| `jira_issue_comments` | true | false | false | Solo consulta | Permitida |
| `jira_issue_fulldetails` | true | false | false | Solo consulta | Permitida |
| `jira_issue_get` | true | false | false | Solo consulta | Permitida |
| `jira_issues_list` | true | false | false | Solo consulta | Permitida |
| `jira_issues_recent` | true | false | false | Solo consulta | Permitida |
| `jira_issues_search` | true | false | false | Solo consulta | Permitida |
| `k8s_autodiag_notification` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `k8s_cluster_summary` | true | false | false | Solo consulta | Permitida |
| `k8s_containers_count` | true | false | false | Solo consulta | Permitida |
| `k8s_context_use` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `k8s_contexts` | true | false | false | Solo consulta | Permitida |
| `k8s_cronjob_pods` | true | false | false | Solo consulta | Permitida |
| `k8s_describe` | true | false | false | Solo consulta | Permitida |
| `k8s_find_pod` | true | false | false | Solo consulta | Permitida |
| `k8s_logs` | true | false | false | Solo consulta | Permitida |
| `k8s_node_describe` | true | false | false | Solo consulta | Permitida |
| `k8s_nodes_list` | true | false | false | Solo consulta | Permitida |
| `k8s_pod_previous_logs` | true | false | false | Solo consulta | Permitida |
| `k8s_pods_list` | true | false | false | Solo consulta | Permitida |
| `k8s_replicasets_images` | true | false | false | Solo consulta | Permitida |
| `k8s_replicasets_list` | true | false | false | Solo consulta | Permitida |
| `k8s_resource_yaml` | true | false | false | Solo consulta | Permitida |
| `k8s_rollout_history` | true | false | false | Solo consulta | Permitida |
| `kairo_findings_list` | true | false | false | Solo consulta | Permitida |
| `kairo_pr_findings` | true | false | false | Solo consulta | Permitida |
| `loki_index_stats` | true | false | false | Solo consulta | Permitida |
| `loki_label_values` | true | false | false | Solo consulta | Permitida |
| `loki_labels_list` | true | false | false | Solo consulta | Permitida |
| `loki_query` | true | false | false | Solo consulta | Permitida |
| `loki_query_range` | true | false | false | Solo consulta | Permitida |
| `loki_series` | true | false | false | Solo consulta | Permitida |
| `loki_status` | true | false | false | Solo consulta | Permitida |
| `macro_cf_ecom_abuse_triage` | true | false | false | Solo consulta | Permitida |
| `macro_cost_overview` | true | false | false | Solo consulta | Permitida |
| `macro_digital_experience_overview` | true | false | false | Solo consulta | Permitida |
| `macro_endpoint_health` | true | false | false | Solo consulta | Permitida |
| `macro_env_health` | true | false | false | Solo consulta | Permitida |
| `macro_organic_seo_pack` | true | false | false | Solo consulta | Permitida |
| `macro_outage_triage` | true | false | false | Solo consulta | Permitida |
| `macro_protocol_health` | true | false | false | Solo consulta | Permitida |
| `macro_protocol_release_check` | true | false | false | Solo consulta | Permitida |
| `macro_release_business_impact` | true | false | false | Solo consulta | Permitida |
| `macro_seo_technical_diagnostic` | true | false | false | Solo consulta | Permitida |
| `macro_tracking_integrity_audit` | true | false | false | Solo consulta | Permitida |
| `memory_invalidate` | false | true | false | Sobrescribe, elimina o revoca estado privado | Bloqueada |
| `memory_purge_user` | false | true | false | Sobrescribe, elimina o revoca estado privado | Bloqueada |
| `memory_search` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `memory_session_touch` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `memory_store` | false | true | false | Sobrescribe, elimina o revoca estado privado | Permitida |
| `neon_advisors_list` | true | false | false | Solo consulta | Permitida |
| `neon_branch_get` | true | false | false | Solo consulta | Permitida |
| `neon_branches_list` | true | false | false | Solo consulta | Permitida |
| `neon_consumption_get` | true | false | false | Solo consulta | Permitida |
| `neon_databases_list` | true | false | false | Solo consulta | Permitida |
| `neon_endpoints_list` | true | false | false | Solo consulta | Permitida |
| `neon_operations_list` | true | false | false | Solo consulta | Permitida |
| `neon_project_get` | true | false | false | Solo consulta | Permitida |
| `neon_project_overview` | true | false | false | Solo consulta | Permitida |
| `neon_projects_list` | true | false | false | Solo consulta | Permitida |
| `neon_roles_list` | true | false | false | Solo consulta | Permitida |
| `neon_schema_compare` | true | false | false | Solo consulta | Permitida |
| `neon_schema_get` | true | false | false | Solo consulta | Permitida |
| `neon_services_get` | true | false | false | Solo consulta | Permitida |
| `neon_snapshots_list` | true | false | false | Solo consulta | Permitida |
| `noibu_company_get` | true | false | false | Solo consulta | Permitida |
| `noibu_domain_get` | true | false | false | Solo consulta | Permitida |
| `noibu_domains_list` | true | false | false | Solo consulta | Permitida |
| `noibu_error_diagnosis_get` | true | false | false | Solo consulta | Permitida |
| `noibu_error_trends_get` | true | false | false | Solo consulta | Permitida |
| `noibu_issue_get` | true | false | false | Solo consulta | Permitida |
| `noibu_issue_session_highlights_get` | true | false | false | Solo consulta | Permitida |
| `noibu_issues_search` | true | false | false | Solo consulta | Permitida |
| `noibu_link_revoke` | false | true | false | Sobrescribe, elimina o revoca estado privado | Bloqueada |
| `noibu_link_start` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `noibu_link_status` | true | false | false | Solo consulta | Permitida |
| `noibu_page_visits` | true | false | false | Solo consulta | Permitida |
| `noibu_priority_errors_list` | true | false | false | Solo consulta | Permitida |
| `noibu_sessions_lookup` | true | false | false | Solo consulta | Permitida |
| `noibu_sessions_search` | true | false | false | Solo consulta | Permitida |
| `observability_daily_digest` | true | false | false | Solo consulta | Permitida |
| `observability_query` | true | false | false | Solo consulta | Permitida |
| `observability_trigger_digest` | false | true | true | Cambio externo o irreversible | Bloqueada |
| `onchain_artifact_coherence` | true | false | false | Solo consulta | Permitida |
| `onchain_indexer_lag` | true | false | false | Solo consulta | Permitida |
| `onchain_oracle_freshness` | true | false | false | Solo consulta | Permitida |
| `onchain_program_or_contract_info` | true | false | false | Solo consulta | Permitida |
| `onchain_release_correlation` | true | false | false | Solo consulta | Permitida |
| `onchain_rpc_health` | true | false | false | Solo consulta | Permitida |
| `onchain_upgrade_authority` | true | false | false | Solo consulta | Permitida |
| `ops_account_link_start` | true | false | false | Solo consulta | Permitida |
| `ops_account_unlink` | false | true | false | Sobrescribe, elimina o revoca estado privado | Bloqueada |
| `ops_accounts_list` | true | false | false | Solo consulta | Permitida |
| `ops_automation_runs_list` | true | false | false | Solo consulta | Permitida |
| `ops_configure_integration` | false | true | false | Sobrescribe, elimina o revoca estado privado | Permitida |
| `ops_context_close` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `ops_context_open` | false | true | false | Sobrescribe, elimina o revoca estado privado | Permitida |
| `ops_execution_budget` | true | false | false | Solo consulta | Permitida |
| `ops_get_work_context` | true | false | false | Solo consulta | Permitida |
| `ops_incident_rollup` | true | false | false | Solo consulta | Permitida |
| `ops_investigation_app` | true | false | false | Solo consulta | Permitida |
| `ops_list_integrations` | true | false | false | Solo consulta | Permitida |
| `ops_my_usage` | true | false | false | Solo consulta | Permitida |
| `ops_remove_integration` | false | true | false | Sobrescribe, elimina o revoca estado privado | Permitida |
| `ops_set_work_context` | false | true | false | Sobrescribe, elimina o revoca estado privado | Permitida |
| `ops_status` | true | false | false | Solo consulta | Permitida |
| `ops_test_integration` | true | false | false | Solo consulta | Permitida |
| `pd_incident_get` | true | false | false | Solo consulta | Permitida |
| `pd_incident_log_entries` | true | false | false | Solo consulta | Permitida |
| `pd_incidents_search` | true | false | false | Solo consulta | Permitida |
| `pd_service_get` | true | false | false | Solo consulta | Permitida |
| `pd_services_list` | true | false | false | Solo consulta | Permitida |
| `pinata_file_get` | true | false | false | Solo consulta | Permitida |
| `pinata_pin_status` | true | false | false | Solo consulta | Permitida |
| `pingdom_actions_recent` | true | false | false | Solo consulta | Permitida |
| `pingdom_check_get` | true | false | false | Solo consulta | Permitida |
| `pingdom_check_outages` | true | false | false | Solo consulta | Permitida |
| `pingdom_check_probes_status` | true | false | false | Solo consulta | Permitida |
| `pingdom_check_results` | true | false | false | Solo consulta | Permitida |
| `pingdom_check_uptime` | true | false | false | Solo consulta | Permitida |
| `pingdom_checks_list` | true | false | false | Solo consulta | Permitida |
| `pingdom_summary` | true | false | false | Solo consulta | Permitida |
| `privy_get_key_quorum` | true | false | false | Solo consulta | Permitida |
| `privy_get_policy` | true | false | false | Solo consulta | Permitida |
| `privy_get_transaction` | true | false | false | Solo consulta | Permitida |
| `privy_get_transaction_by_reference` | true | false | false | Solo consulta | Permitida |
| `privy_get_user` | true | false | false | Solo consulta | Permitida |
| `privy_get_wallet` | true | false | false | Solo consulta | Permitida |
| `privy_get_wallet_balances` | true | false | false | Solo consulta | Permitida |
| `privy_get_wallet_controls` | true | false | false | Solo consulta | Permitida |
| `privy_list_key_quorums` | true | false | false | Solo consulta | Permitida |
| `privy_list_policies` | true | false | false | Solo consulta | Permitida |
| `privy_list_users` | true | false | false | Solo consulta | Permitida |
| `privy_list_wallets` | true | false | false | Solo consulta | Permitida |
| `prom_alerts` | true | false | false | Solo consulta | Permitida |
| `prom_label_values` | true | false | false | Solo consulta | Permitida |
| `prom_query` | true | false | false | Solo consulta | Permitida |
| `prom_query_range` | true | false | false | Solo consulta | Permitida |
| `prom_rules` | true | false | false | Solo consulta | Permitida |
| `prom_series` | true | false | false | Solo consulta | Permitida |
| `prom_status` | true | false | false | Solo consulta | Permitida |
| `prom_targets` | true | false | false | Solo consulta | Permitida |
| `qa_catalog_get` | true | false | false | Solo consulta | Permitida |
| `qa_release_evidence` | true | false | false | Solo consulta | Permitida |
| `qa_release_snapshot` | true | false | false | Solo consulta | Permitida |
| `qa_source_confirm` | false | false | false | Cambia estado privado de forma acotada | Permitida |
| `qa_sources_discover` | true | false | false | Solo consulta | Permitida |
| `quicknode_check_endpoint_health` | true | false | false | Solo consulta | Permitida |
| `quicknode_get_endpoint` | true | false | false | Solo consulta | Permitida |
| `quicknode_get_endpoint_logs` | true | false | false | Solo consulta | Permitida |
| `quicknode_get_endpoint_metrics` | true | false | false | Solo consulta | Permitida |
| `quicknode_get_endpoint_rate_limits` | true | false | false | Solo consulta | Permitida |
| `quicknode_get_endpoint_security` | true | false | false | Solo consulta | Permitida |
| `quicknode_get_error_summary` | true | false | false | Solo consulta | Permitida |
| `quicknode_get_rpc_usage` | true | false | false | Solo consulta | Permitida |
| `quicknode_get_stream` | true | false | false | Solo consulta | Permitida |
| `quicknode_get_transaction_status` | true | false | false | Solo consulta | Permitida |
| `quicknode_get_webhook` | true | false | false | Solo consulta | Permitida |
| `quicknode_list_chains` | true | false | false | Solo consulta | Permitida |
| `quicknode_list_endpoints` | true | false | false | Solo consulta | Permitida |
| `quicknode_list_streams` | true | false | false | Solo consulta | Permitida |
| `quicknode_list_webhooks` | true | false | false | Solo consulta | Permitida |
| `railway_dashboard` | true | false | false | Solo consulta | Permitida |
| `railway_deployment_get` | true | false | false | Solo consulta | Permitida |
| `railway_deployments_latest` | true | false | false | Solo consulta | Permitida |
| `railway_domains` | true | false | false | Solo consulta | Permitida |
| `railway_env_diff` | true | false | false | Solo consulta | Permitida |
| `railway_env_list` | true | false | false | Solo consulta | Permitida |
| `railway_environments_list` | true | false | false | Solo consulta | Permitida |
| `railway_errors_recent` | true | false | false | Solo consulta | Permitida |
| `railway_health_summary` | true | false | false | Solo consulta | Permitida |
| `railway_incident_diagnosis` | true | false | false | Solo consulta | Permitida |
| `railway_logs` | true | false | false | Solo consulta | Permitida |
| `railway_metrics_summary` | true | false | false | Solo consulta | Permitida |
| `railway_project_status` | true | false | false | Solo consulta | Permitida |
| `railway_projects_list` | true | false | false | Solo consulta | Permitida |
| `railway_service_status` | true | false | false | Solo consulta | Permitida |
| `railway_services_list` | true | false | false | Solo consulta | Permitida |
| `railway_volumes` | true | false | false | Solo consulta | Permitida |
| `repo_env_list` | true | false | false | Solo consulta | Permitida |
| `repo_pipeline_summary` | true | false | false | Solo consulta | Permitida |
| `repos_catalog` | true | false | false | Solo consulta | Permitida |
| `repos_config_find` | true | false | false | Solo consulta | Permitida |
| `repos_list` | true | false | false | Solo consulta | Permitida |
| `repos_search_text` | true | false | false | Solo consulta | Permitida |
| `repos_var_where` | true | false | false | Solo consulta | Permitida |
| `security_containment_propose` | true | false | false | Solo consulta | Permitida |
| `security_investigation_export` | true | false | false | Solo consulta | Permitida |
| `security_investigation_get` | true | false | false | Solo consulta | Permitida |
| `security_investigation_list` | true | false | false | Solo consulta | Permitida |
| `security_investigation_plan` | true | false | false | Solo consulta | Permitida |
| `security_investigation_run` | true | false | false | Solo consulta | Permitida |
| `security_ioc_pivot` | true | false | false | Solo consulta | Permitida |
| `sentry_event_get` | true | false | false | Solo consulta | Permitida |
| `sentry_events_search` | true | false | false | Solo consulta | Permitida |
| `sentry_issues_export` | true | false | false | Solo consulta | Permitida |
| `sentry_issues_get` | true | false | false | Solo consulta | Permitida |
| `sentry_issues_list` | true | false | false | Solo consulta | Permitida |
| `sentry_issues_search` | true | false | false | Solo consulta | Permitida |
| `sentry_logs_search` | true | false | false | Solo consulta | Permitida |
| `sentry_organizations_list` | true | false | false | Solo consulta | Permitida |
| `sentry_projects_list` | true | false | false | Solo consulta | Permitida |
| `sentry_projects_stats` | true | false | false | Solo consulta | Permitida |
| `sentry_release_detail` | true | false | false | Solo consulta | Permitida |
| `sentry_sessions_by_release` | true | false | false | Solo consulta | Permitida |
| `sentry_usage_breakdown` | true | false | false | Solo consulta | Permitida |
| `sentry_usage_summary` | true | false | false | Solo consulta | Permitida |
| `splunk_alerts_fired` | true | false | false | Solo consulta | Permitida |
| `splunk_dashboard_get` | true | false | false | Solo consulta | Permitida |
| `splunk_dashboards_list` | true | false | false | Solo consulta | Permitida |
| `splunk_index_get` | true | false | false | Solo consulta | Permitida |
| `splunk_indexes_list` | true | false | false | Solo consulta | Permitida |
| `splunk_saved_search_get` | true | false | false | Solo consulta | Permitida |
| `splunk_saved_searches_list` | true | false | false | Solo consulta | Permitida |
| `splunk_search` | true | false | false | Solo consulta | Permitida |
| `splunk_search_job_get` | true | false | false | Solo consulta | Permitida |
| `splunk_status` | true | false | false | Solo consulta | Permitida |
| `sq_analyses_latest` | true | false | false | Solo consulta | Permitida |
| `sq_branches_list` | true | false | false | Solo consulta | Permitida |
| `sq_duplications_show` | true | false | false | Solo consulta | Permitida |
| `sq_hotspots_search` | true | false | false | Solo consulta | Permitida |
| `sq_issues_search` | true | false | false | Solo consulta | Permitida |
| `sq_last_scan_summary` | true | false | false | Solo consulta | Permitida |
| `sq_measures_summary` | true | false | false | Solo consulta | Permitida |
| `sq_projects_search` | true | false | false | Solo consulta | Permitida |
| `sq_pull_requests_list` | true | false | false | Solo consulta | Permitida |
| `sq_quality_gate_status` | true | false | false | Solo consulta | Permitida |
| `supabase_advisors` | true | false | false | Solo consulta | Permitida |
| `supabase_auth_config` | true | false | false | Solo consulta | Permitida |
| `supabase_auth_errors` | true | false | false | Solo consulta | Permitida |
| `supabase_backups_status` | true | false | false | Solo consulta | Permitida |
| `supabase_branches_list` | true | false | false | Solo consulta | Permitida |
| `supabase_config_summary` | true | false | false | Solo consulta | Permitida |
| `supabase_connections_status` | true | false | false | Solo consulta | Permitida |
| `supabase_database_capacity` | true | false | false | Solo consulta | Permitida |
| `supabase_database_inspect` | true | false | false | Solo consulta | Permitida |
| `supabase_errors_recent` | true | false | false | Solo consulta | Permitida |
| `supabase_function_status` | true | false | false | Solo consulta | Permitida |
| `supabase_functions_list` | true | false | false | Solo consulta | Permitida |
| `supabase_logs_search` | true | false | false | Solo consulta | Permitida |
| `supabase_metrics_summary` | true | false | false | Solo consulta | Permitida |
| `supabase_migrations_list` | true | false | false | Solo consulta | Permitida |
| `supabase_project_status` | true | false | false | Solo consulta | Permitida |
| `supabase_projects_list` | true | false | false | Solo consulta | Permitida |
| `supabase_realtime_health` | true | false | false | Solo consulta | Permitida |
| `supabase_secrets_metadata` | true | false | false | Solo consulta | Permitida |
| `supabase_storage_buckets` | true | false | false | Solo consulta | Permitida |
| `supabase_storage_health` | true | false | false | Solo consulta | Permitida |
| `supabase_usage_overview` | true | false | false | Solo consulta | Permitida |
| `synthetics_summary_by_location` | true | false | false | Solo consulta | Permitida |
| `system_update` | false | true | false | Sobrescribe, elimina o revoca estado privado | Bloqueada |
| `tcp_connect` | true | false | false | Solo consulta | Permitida |
| `tfc_assessment_result` | true | false | false | Solo consulta | Permitida |
| `tfc_organizations_list` | true | false | false | Solo consulta | Permitida |
| `tfc_policy_checks_list` | true | false | false | Solo consulta | Permitida |
| `tfc_projects_list` | true | false | false | Solo consulta | Permitida |
| `tfc_run_apply_log` | true | false | false | Solo consulta | Permitida |
| `tfc_run_get` | true | false | false | Solo consulta | Permitida |
| `tfc_run_plan_log` | true | false | false | Solo consulta | Permitida |
| `tfc_runs_list` | true | false | false | Solo consulta | Permitida |
| `tfc_state_versions_list` | true | false | false | Solo consulta | Permitida |
| `tfc_status` | true | false | false | Solo consulta | Permitida |
| `tfc_vars_list` | true | false | false | Solo consulta | Permitida |
| `tfc_workspace_get` | true | false | false | Solo consulta | Permitida |
| `tfc_workspaces_list` | true | false | false | Solo consulta | Permitida |
| `traceroute` | true | false | false | Solo consulta | Permitida |
| `trello_card_comments` | true | false | false | Solo consulta | Permitida |
| `trello_card_fulldetails` | true | false | false | Solo consulta | Permitida |
| `trello_card_get` | true | false | false | Solo consulta | Permitida |
| `trello_cards_list` | true | false | false | Solo consulta | Permitida |
| `trello_cards_recent` | true | false | false | Solo consulta | Permitida |
| `trello_cards_search` | true | false | false | Solo consulta | Permitida |
| `trello_members_me` | true | false | false | Solo consulta | Permitida |
| `vercel_billing_summary` | true | false | false | Solo consulta | Permitida |
| `vercel_deployment_diagnose` | true | false | false | Solo consulta | Permitida |
| `vercel_deployment_get` | true | false | false | Solo consulta | Permitida |
| `vercel_deployment_logs` | true | false | false | Solo consulta | Permitida |
| `vercel_deploys_latest` | true | false | false | Solo consulta | Permitida |
| `vercel_env_diff` | true | false | false | Solo consulta | Permitida |
| `vercel_env_diff_repo` | true | false | false | Solo consulta | Permitida |
| `vercel_env_list` | true | false | false | Solo consulta | Permitida |
| `vercel_env_sources` | true | false | false | Solo consulta | Permitida |
| `vercel_project_status` | true | false | false | Solo consulta | Permitida |
| `vercel_projects_list` | true | false | false | Solo consulta | Permitida |
| `vercel_runtime_logs_search` | true | false | false | Solo consulta | Permitida |
| `vercel_usage_breakdown` | true | false | false | Solo consulta | Permitida |
| `xray_test_create` | false | true | false | Sobrescribe, elimina o revoca estado privado | Bloqueada |
| `xray_test_get` | true | false | false | Solo consulta | Permitida |
| `xray_test_steps_update` | false | true | false | Sobrescribe, elimina o revoca estado privado | Bloqueada |
| `xray_tests_search` | true | false | false | Solo consulta | Permitida |

