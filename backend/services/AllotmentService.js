import mockProvider from './providers/MockProvider.js';

class AllotmentService {
    constructor() {
        // Set the active provider based on env or default to mock
        const providerName = process.env.ALLOTMENT_PROVIDER || 'mock';
        
        switch (providerName) {
            case 'mock':
            default:
                this.provider = mockProvider;
                break;
            // Additional providers can be added here
            // case 'official':
            //     this.provider = officialProvider;
            //     break;
        }
    }

    async checkAllotment(ipo, panNumber, applicationNumber) {
        // As per requirements: If no authorized provider is configured, clearly inform the user that live allotment lookup is unavailable instead of generating fake results.
        if (!this.provider || process.env.ALLOTMENT_PROVIDER !== 'official') {
            return {
                success: false,
                message: 'Live allotment lookup is currently unavailable. No authorized provider configured.'
            };
        }

        try {
            return await this.provider.checkAllotment(ipo, panNumber, applicationNumber);
        } catch (error) {
            console.error('Allotment Service Error:', error);
            return {
                success: false,
                message: 'Failed to retrieve allotment data from the provider. Please try again later.'
            };
        }
    }
}

export default new AllotmentService();
