# Google Docs API Integration

This project is a Node.js application that demonstrates how to integrate with the Google Docs API to create and open Google Documents. It uses Express for handling HTTP requests and Google APIs for interacting with Google services.

## Features

- **Create Google Documents**: Generate new Google Docs using the API.
- **Open Google Documents**: Access and view Google Docs directly from the application.

## Tech Stack

- **Node.js**: JavaScript runtime for building the server-side application.
- **Express**: Web framework for handling HTTP requests and routing.
- **Google APIs**: Official client libraries for accessing Google services.

## Prerequisites

Before you begin, ensure you have met the following requirements:

- Node.js and npm installed on your machine.
- A Google Cloud Platform project with the Google Docs API enabled.
- OAuth 2.0 credentials (Client ID and Client Secret) obtained from the Google Cloud Console.

## Getting Started

Follow these steps to set up and run the project locally.

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/yourusername/google-docs-api-integration.git
   cd google-docs-api-integration
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up environment variables:**

   - Copy the `.env.example` file to `.env`:

     ```bash
     cp .env.example .env
     ```

   - Fill in the required environment variables in the `.env` file:

     ```
     GOOGLE_CLIENT_ID=your-client-id
     GOOGLE_CLIENT_SECRET=your-client-secret
     GOOGLE_REDIRECT_URI=your-redirect-uri
     ```

4. **Configure Google Cloud Platform:**

   - Enable the Google Docs API in your Google Cloud project.
   - Set up OAuth 2.0 credentials and add your redirect URI.

### Running the Application

1. **Start the server:**

   ```bash
   npm start
   ```

2. **Access the application:**

   Open your web browser and navigate to `http://localhost:3000`.

## Project Structure

- `index.js`: Entry point of the application.
- `package.json`: Contains project metadata and dependencies.
- `config.js`: Configuration settings for the application.
- `auth.js`: Handles authentication with Google APIs.
- `routes/docs.js`: Defines routes for creating and opening Google Docs.
- `views/index.html`: HTML template for the web interface.
- `public/styles.css`: Stylesheet for the web interface.
- `utils/googleDocsHelper.js`: Helper functions for interacting with Google Docs API.

## Usage

- **Create a Document**: Use the web interface to create a new Google Document.
- **Open a Document**: Access existing Google Documents through the application.

## Contributing

Contributions are welcome! Please follow these steps to contribute:

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/your-feature`).
3. Make your changes.
4. Commit your changes (`git commit -m 'Add your feature'`).
5. Push to the branch (`git push origin feature/your-feature`).
6. Open a pull request.

## License

This project is licensed under the MIT License.

## Acknowledgements

- [Google APIs Node.js Client](https://github.com/googleapis/google-api-nodejs-client)
- [Express.js](https://expressjs.com/)

## Contact

If you have any questions or feedback, please feel free to contact me at [your-email@example.com].