```javascript
const { google } = require('googleapis');
const { OAuth2Client } = require('google-auth-library');
const config = require('./config');

const oauth2Client = new OAuth2Client(
  config.google.clientId,
  config.google.clientSecret,
  config.google.redirectUri
);

function getAuthUrl() {
  const scopes = [
    'https://www.googleapis.com/auth/documents',
    'https://www.googleapis.com/auth/drive.file',
    'https://www.googleapis.com/auth/userinfo.profile',
    'https://www.googleapis.com/auth/userinfo.email'
  ];

  return oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: scopes,
    prompt: 'consent'
  });
}

async function getTokenFromCode(code) {
  const { tokens } = await oauth2Client.getToken(code);
  oauth2Client.setCredentials(tokens);
  return tokens;
}

function setCredentials(tokens) {
  oauth2Client.setCredentials(tokens);
}

function getAuthenticatedClient() {
  return oauth2Client;
}

module.exports = {
  getAuthUrl,
  getTokenFromCode,
  setCredentials,
  getAuthenticatedClient
};
```