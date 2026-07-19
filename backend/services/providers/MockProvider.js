class MockProvider {
    async checkAllotment(ipo, panNumber, applicationNumber) {
        // Mock data logic
        // Return a randomized but consistent result based on PAN for demo purposes
        
        // Use a simple hash of the PAN to determine allotment
        let hash = 0;
        for (let i = 0; i < panNumber.length; i++) {
            hash = (hash << 5) - hash + panNumber.charCodeAt(i);
            hash |= 0;
        }
        
        const isAllotted = Math.abs(hash) % 2 === 0;
        const sharesAllotted = isAllotted ? ipo.lotSize : 0;
        
        return {
            success: true,
            data: {
                isAllotted,
                sharesAllotted,
                companyName: ipo.companyName,
                ipoName: ipo.ipoName,
                panNumber: panNumber.substring(0, 4) + 'XXXX' + panNumber.substring(8),
                applicationNumber: applicationNumber || 'N/A',
                registrar: ipo.registrar,
                priceBand: ipo.priceBand,
                lotSize: ipo.lotSize,
                listingDate: ipo.listingDate,
                allotmentDate: ipo.allotmentDate,
                status: isAllotted ? 'Allotted' : 'Not Allotted',
                timestamp: new Date().toISOString()
            }
        };
    }
}

export default new MockProvider();
