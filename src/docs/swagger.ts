import swaggerJsDoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Enterprise Application API',
      version: '1.0.0',
      description: 'API documentation for the Enterprise Application',
    },
    servers: [
      {
        url: 'https://api.example.com',
        description: 'Production server'
      },
      {
        url: 'https://staging.api.example.com',
        description: 'Staging server'
      }
    ],
    components: {
      securitySchemes: {
        oauth2: {
          type: 'oauth2',
          flows: {
            authorizationCode: {
              authorizationUrl: 'https://linkedin.com/oauth/v2/authorization',
              tokenUrl: 'https://www.linkedin.com/oauth/v2/accessToken',
              scopes: {
                r_liteprofile: 'Retrieve your profile information',
                r_emailaddress: 'Retrieve your email address'
              }
            }
          }
        }
      }
    },
    security: [{
      oauth2: []
    }]
  },
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJsDoc(options);
export default swaggerSpec;
