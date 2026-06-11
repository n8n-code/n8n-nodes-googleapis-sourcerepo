import type { INodeProperties } from 'n8n-workflow';

export const projectsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					]
				}
			},
			"options": [
				{
					"name": "Sourcerepo Projects Repos Delete",
					"value": "Sourcerepo Projects Repos Delete",
					"action": "Sourcerepo Projects Repos Delete",
					"description": "Deletes a repo.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Sourcerepo Projects Repos Get",
					"value": "Sourcerepo Projects Repos Get",
					"action": "Sourcerepo Projects Repos Get",
					"description": "Returns information about a repo.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Sourcerepo Projects Repos Patch",
					"value": "Sourcerepo Projects Repos Patch",
					"action": "Sourcerepo Projects Repos Patch",
					"description": "Updates information about a repo.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Sourcerepo Projects Get Config",
					"value": "Sourcerepo Projects Get Config",
					"action": "Sourcerepo Projects Get Config",
					"description": "Returns the Cloud Source Repositories configuration of the project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"name\"]}}/config"
						}
					}
				},
				{
					"name": "Sourcerepo Projects Update Config",
					"value": "Sourcerepo Projects Update Config",
					"action": "Sourcerepo Projects Update Config",
					"description": "Updates the Cloud Source Repositories configuration of the project.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v1/{{$parameter[\"name\"]}}/config"
						}
					}
				},
				{
					"name": "Sourcerepo Projects Repos List",
					"value": "Sourcerepo Projects Repos List",
					"action": "Sourcerepo Projects Repos List",
					"description": "Returns all repos belonging to a project. The sizes of the repos are not set by ListRepos. To get the size of a repo, use GetRepo.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"name\"]}}/repos"
						}
					}
				},
				{
					"name": "Sourcerepo Projects Repos Sync",
					"value": "Sourcerepo Projects Repos Sync",
					"action": "Sourcerepo Projects Repos Sync",
					"description": "Synchronize a connected repo. The response contains SyncRepoMetadata in the metadata field.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"name\"]}}:sync"
						}
					}
				},
				{
					"name": "Sourcerepo Projects Repos Create",
					"value": "Sourcerepo Projects Repos Create",
					"action": "Sourcerepo Projects Repos Create",
					"description": "Creates a repo in the given project with the given name. If the named repository already exists, `CreateRepo` returns `ALREADY_EXISTS`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"parent\"]}}/repos"
						}
					}
				},
				{
					"name": "Sourcerepo Projects Repos Get Iam Policy",
					"value": "Sourcerepo Projects Repos Get Iam Policy",
					"action": "Sourcerepo Projects Repos Get Iam Policy",
					"description": "Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"resource\"]}}:getIamPolicy"
						}
					}
				},
				{
					"name": "Sourcerepo Projects Repos Set Iam Policy",
					"value": "Sourcerepo Projects Repos Set Iam Policy",
					"action": "Sourcerepo Projects Repos Set Iam Policy",
					"description": "Sets the access control policy on the specified resource. Replaces any existing policy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"resource\"]}}:setIamPolicy"
						}
					}
				},
				{
					"name": "Sourcerepo Projects Repos Test Iam Permissions",
					"value": "Sourcerepo Projects Repos Test Iam Permissions",
					"action": "Sourcerepo Projects Repos Test Iam Permissions",
					"description": "Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a NOT_FOUND error.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"resource\"]}}:testIamPermissions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Delete"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the repo to delete. Values are of the form `projects//repos/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Get"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the requested repository. Values are of the form `projects//repos/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the requested repository. Values are of the form `projects//repos/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Patch"
					]
				}
			}
		},
		{
			"displayName": "Repo",
			"name": "repo",
			"type": "json",
			"default": "{\n  \"mirrorConfig\": {}\n}",
			"description": "A repository (or repo) is a Git repository storing versioned source content.",
			"routing": {
				"send": {
					"property": "repo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Patch"
					]
				}
			}
		},
		{
			"displayName": "Update Mask",
			"name": "updateMask",
			"type": "string",
			"default": "",
			"description": "A FieldMask specifying which fields of the repo to modify. Only the fields in the mask will be modified. If no mask is provided, this request is no-op.",
			"routing": {
				"send": {
					"property": "updateMask",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Patch"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{name}/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Get Config"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the requested project. Values are of the form `projects/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Get Config"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v1/{name}/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Update Config"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the requested project. Values are of the form `projects/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Update Config"
					]
				}
			}
		},
		{
			"displayName": "Project Config",
			"name": "projectConfig",
			"type": "json",
			"default": "{}",
			"description": "Cloud Source Repositories configuration of a project.",
			"routing": {
				"send": {
					"property": "projectConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Update Config"
					]
				}
			}
		},
		{
			"displayName": "Update Mask",
			"name": "updateMask",
			"type": "string",
			"default": "",
			"description": "A FieldMask specifying which fields of the project_config to modify. Only the fields in the mask will be modified. If no mask is provided, this request is no-op.",
			"routing": {
				"send": {
					"property": "updateMask",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Update Config"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{name}/repos",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The project ID whose repos should be listed. Values are of the form `projects/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Maximum number of repositories to return; between 1 and 500. If not set or zero, defaults to 100 at the server.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Resume listing repositories where a prior ListReposResponse left off. This is an opaque token that must be obtained from a recent, prior ListReposResponse's next_page_token field.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{name}:sync",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Sync"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the repo to synchronize. Values are of the form `projects//repos/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Sync"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{parent}/repos",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "The project in which to create the repo. Values are of the form `projects/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Create"
					]
				}
			}
		},
		{
			"displayName": "Mirror Config",
			"name": "mirrorConfig",
			"type": "json",
			"default": "{}",
			"description": "Configuration to automatically mirror a repository from another hosting service, for example GitHub or Bitbucket.",
			"routing": {
				"send": {
					"property": "mirrorConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Resource name of the repository, of the form `projects//repos/`. The repo name may contain slashes. eg, `projects/myproject/repos/name/with/slash`",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Create"
					]
				}
			}
		},
		{
			"displayName": "Pubsub Configs",
			"name": "pubsubConfigs",
			"type": "json",
			"default": "{}",
			"description": "How this repository publishes a change in the repository through Cloud Pub/Sub. Keyed by the topic names.",
			"routing": {
				"send": {
					"property": "pubsubConfigs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Create"
					]
				}
			}
		},
		{
			"displayName": "Size",
			"name": "size",
			"type": "string",
			"default": "",
			"description": "The disk usage of the repo, in bytes. Read-only field. Size is only returned by GetRepo.",
			"routing": {
				"send": {
					"property": "size",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Create"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"type": "string",
			"default": "",
			"description": "URL to clone the repository from Google Cloud Source Repositories. Read-only field.",
			"routing": {
				"send": {
					"property": "url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{resource}:getIamPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Get Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "REQUIRED: The resource for which the policy is being requested. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Get Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Options Requested Policy Version",
			"name": "options-requestedPolicyVersion",
			"description": "Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "options.requestedPolicyVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Get Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{resource}:setIamPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "REQUIRED: The resource for which the policy is being specified. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Policy",
			"name": "policy",
			"type": "json",
			"default": "{\n  \"auditConfigs\": [\n    {\n      \"auditLogConfigs\": [\n        {\n          \"exemptedMembers\": [\n            null\n          ]\n        }\n      ]\n    }\n  ],\n  \"bindings\": [\n    {\n      \"condition\": {},\n      \"members\": [\n        null\n      ]\n    }\n  ]\n}",
			"description": "An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { \"bindings\": [ { \"role\": \"roles/resourcemanager.organizationAdmin\", \"members\": [ \"user:mike@example.com\", \"group:admins@example.com\", \"domain:google.com\", \"serviceAccount:my-project-id@appspot.gserviceaccount.com\" ] }, { \"role\": \"roles/resourcemanager.organizationViewer\", \"members\": [ \"user:eve@example.com\" ], \"condition\": { \"title\": \"expirable access\", \"description\": \"Does not grant access after Sep 2020\", \"expression\": \"request.time < timestamp('2020-10-01T00:00:00.000Z')\", } } ], \"etag\": \"BwWWja0YfJA=\", \"version\": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp('2020-10-01T00:00:00.000Z') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).",
			"routing": {
				"send": {
					"property": "policy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Update Mask",
			"name": "updateMask",
			"type": "string",
			"default": "",
			"description": "OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: \"bindings, etag\"`",
			"routing": {
				"send": {
					"property": "updateMask",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{resource}:testIamPermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Test Iam Permissions"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "REQUIRED: The resource for which the policy detail is being requested. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Test Iam Permissions"
					]
				}
			}
		},
		{
			"displayName": "Permissions",
			"name": "permissions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).",
			"routing": {
				"send": {
					"property": "permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Sourcerepo Projects Repos Test Iam Permissions"
					]
				}
			}
		},
];
