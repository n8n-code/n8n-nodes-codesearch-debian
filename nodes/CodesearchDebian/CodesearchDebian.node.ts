import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { searchDescription } from './resources/search';

export class CodesearchDebian implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Codesearch Debian',
                name: 'N8nDevCodesearchDebian',
                icon: { light: 'file:./codesearch-debian.svg', dark: 'file:./codesearch-debian.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'OpenAPI for Debian Code Search API.',
                defaults: { name: 'Codesearch Debian' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevCodesearchDebianApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Search",
					"value": "Search",
					"description": "Code Search"
				}
			],
			"default": ""
		},
		...searchDescription
                ],
        };
}
