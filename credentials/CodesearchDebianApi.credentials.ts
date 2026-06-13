import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class CodesearchDebianApi implements ICredentialType {
        name = 'N8nDevCodesearchDebianApi';

        displayName = 'Codesearch Debian API';

        icon: Icon = { light: 'file:../nodes/CodesearchDebian/codesearch-debian.svg', dark: 'file:../nodes/CodesearchDebian/codesearch-debian.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://codesearch.debian.net/api/v1',
                        required: true,
                        placeholder: 'https://codesearch.debian.net/api/v1',
                        description: 'The base URL of your Codesearch Debian API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'x-dcs-apikey': '={{$credentials.apiKey}}',
                        },
                },
        };


}
