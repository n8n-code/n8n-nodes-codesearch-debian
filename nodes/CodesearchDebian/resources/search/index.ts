import type { INodeProperties } from 'n8n-workflow';

export const searchDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Search"
					]
				}
			},
			"options": [
				{
					"name": "Search",
					"value": "Search",
					"action": "Searches through source code",
					"description": "Performs a search through the full Debian Code Search corpus, blocking until all results are available (might take a few seconds depending on the search query).\n\nSearch results are ordered by their ranking (best results come first).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/search"
						}
					}
				},
				{
					"name": "Searchperpackage",
					"value": "Searchperpackage",
					"action": "Like /search, but aggregates per package",
					"description": "The search results are currently sorted arbitrarily, but we intend to sort them by ranking eventually: https://github.com/Debian/dcs/blob/51338e934eb7ee18d00c5c18531c0790a83cb698/cmd/dcs-web/querymanager.go#L719",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/searchperpackage"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Search"
					],
					"operation": [
						"Search"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"required": true,
			"description": "The search query, for example `who knows...` (literal) or `who knows\\.\\.\\.` (regular expression). See https://codesearch.debian.net/faq for more details about which keywords are supported. The regular expression flavor is RE2, see https://github.com/google/re2/blob/master/doc/syntax.txt",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Search"
					],
					"operation": [
						"Search"
					]
				}
			}
		},
		{
			"displayName": "Match Mode",
			"name": "match_mode",
			"description": "Whether the query is to be interpreted as a literal (`literal`) instead of as an RE2 regular expression (`regexp`). Literal searches are faster and do not require escaping special characters, regular expression searches are more powerful.",
			"default": "regexp",
			"type": "options",
			"options": [
				{
					"name": "Literal",
					"value": "literal"
				},
				{
					"name": "Regexp",
					"value": "regexp"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "match_mode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Search"
					],
					"operation": [
						"Search"
					]
				}
			}
		},
		{
			"displayName": "Dcs Apikey (Header)",
			"name": "security_api_key",
			"type": "string",
			"default": "",
			"description": "API key for api_key (header: x-dcs-apikey)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"x-dcs-apikey": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Search"
					],
					"operation": [
						"Search"
					]
				}
			}
		},
		{
			"displayName": "GET /searchperpackage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Search"
					],
					"operation": [
						"Searchperpackage"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"required": true,
			"description": "The search query, for example `who knows...` (literal) or `who knows\\.\\.\\.` (regular expression). See https://codesearch.debian.net/faq for more details about which keywords are supported. The regular expression flavor is RE2, see https://github.com/google/re2/blob/master/doc/syntax.txt",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Search"
					],
					"operation": [
						"Searchperpackage"
					]
				}
			}
		},
		{
			"displayName": "Match Mode",
			"name": "match_mode",
			"description": "Whether the query is to be interpreted as a literal (`literal`) instead of as an RE2 regular expression (`regexp`). Literal searches are faster and do not require escaping special characters, regular expression searches are more powerful.",
			"default": "regexp",
			"type": "options",
			"options": [
				{
					"name": "Literal",
					"value": "literal"
				},
				{
					"name": "Regexp",
					"value": "regexp"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "match_mode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Search"
					],
					"operation": [
						"Searchperpackage"
					]
				}
			}
		},
		{
			"displayName": "Dcs Apikey (Header)",
			"name": "security_api_key",
			"type": "string",
			"default": "",
			"description": "API key for api_key (header: x-dcs-apikey)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"x-dcs-apikey": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Search"
					],
					"operation": [
						"Searchperpackage"
					]
				}
			}
		},
];
