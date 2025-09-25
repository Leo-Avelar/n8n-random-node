import type{
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';

import { NodeOperationError } from 'n8n-workflow';

export class Random implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Random',
		name: 'random',
		icon: 'file:random.svg',
		group: ['utility'],
		version: 1,
		description: 'Generate true random numbers using Random.org',
		defaults: {
			name: 'Random',
		},
        inputs: ['main'],
        outputs: ['main'],
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'True Random Number Generator',
						value: 'generateRandomNumber',
						description: 'Generate a true random number using Random.org',
						action: 'Generate a random number',
					},
				],
				default: 'generateRandomNumber',
			},
			{
				displayName: 'Min',
				name: 'min',
				type: 'number',
				required: true,
				typeOptions: {
					maxValue: 1000000000,
					minValue: -1000000000,
					numberPrecision: 0,
				},
				default: 1,
				description: 'The minimum value for the random number (inclusive)',
				displayOptions: {
					show: {
						operation: ['generateRandomNumber'],
					},
				},
			},
			{
				displayName: 'Max',
				name: 'max',
				type: 'number',
				required: true,
				typeOptions: {
					maxValue: 1000000000,
					minValue: -1000000000,
					numberPrecision: 0,
				},
				default: 100,
				description: 'The maximum value for the random number (inclusive)',
				displayOptions: {
					show: {
						operation: ['generateRandomNumber'],
					},
				},
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
                const min = this.getNodeParameter('min', i) as number;
                const max = this.getNodeParameter('max', i) as number;

				if (!Number.isInteger(min) || !Number.isInteger(max)) {
					throw new NodeOperationError(this.getNode(), 'Min and Max values must be integers', { itemIndex: i });
				}

                if (min > max) {
                    throw new NodeOperationError(this.getNode(), 'Min value cannot be greater than Max value', { itemIndex: i });
                }
                
                if (min === max) {
                    throw new NodeOperationError(this.getNode(), 'The maximum value must be greater than the minimum value (Random.org requirement)', { itemIndex: i });
                }
                
                const url = `https://www.random.org/integers/?num=1&min=${min}&max=${max}&col=1&base=10&format=plain&rnd=new`;

                let response: string;
                try {
                    response = await this.helpers.httpRequest({
                        method: 'GET',
                        url,
                        encoding: 'text',
                    });
                } catch (httpError: any) {
                    let errorMessage = 'Error from Random.org API';

                    if (httpError.response && httpError.response.body) {
                        errorMessage = httpError.response.body.toString().trim();
                    } else if (httpError.message) {
                        errorMessage = httpError.message;
                    }
                    throw new NodeOperationError(this.getNode(), `Random.org API error: ${errorMessage}`, { itemIndex: i });
                }

                const randomNumber = parseInt(response, 10);

                if (isNaN(randomNumber)) {
					throw new NodeOperationError(this.getNode(), `Invalid response from Random.org: ${response}`, { itemIndex: i });
                }

                returnData.push({
                    json: {
                        randomNumber
                    },
                });
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: {
							error: error instanceof Error ? error.message : String(error),
						},
					});
					continue;
				}
				throw error;
			}
		}
		return [returnData];
	}
}