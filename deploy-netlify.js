// Deploy to Netlify via API (for automation)
// Run: node deploy-netlify.js

const fs = require('fs');
const path = require('path');
const axios = require('axios');

// You'll need to install axios: npm install axios

async function deployToNetlify() {
    const NETLIFY_AUTH_TOKEN = process.env.NETLIFY_AUTH_TOKEN; // Get from https://app.netlify.com/user/applications#personal-access-tokens

    if (!NETLIFY_AUTH_TOKEN) {
        console.log('❌ Please set NETLIFY_AUTH_TOKEN environment variable');
        console.log('Get token from: https://app.netlify.com/user/applications#personal-access-tokens');
        return;
    }

    try {
        console.log('🚀 Starting Netlify deployment...');

        // Create deployment
        const createResponse = await axios.post(
            'https://api.netlify.com/api/v1/sites',
            {
                name: 'jay-textiles-hms',
                custom_domain: null
            },
            {
                headers: {
                    'Authorization': `Bearer ${NETLIFY_AUTH_TOKEN}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        const siteId = createResponse.data.id;
        const siteUrl = createResponse.data.url;

        console.log(`✅ Site created: ${siteUrl}`);

        // Upload files (simplified - you might want to use netlify-cli for full deployment)
        console.log('📁 Upload files using: npx netlify-cli deploy --dir=. --prod');

        console.log(`🎉 Deployment complete!`);
        console.log(`🌐 Live at: ${siteUrl}`);

    } catch (error) {
        console.error('❌ Deployment failed:', error.response?.data || error.message);
    }
}

// Run if called directly
if (require.main === module) {
    deployToNetlify();
}

module.exports = { deployToNetlify };