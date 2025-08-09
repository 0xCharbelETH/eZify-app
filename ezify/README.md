# eZify - Post2Earn on DeSo Blockchain

![eZify](https://img.shields.io/badge/Built%20on-DeSo%20Blockchain-purple)

## Overview

eZify is a decentralized social media application built on the DeSo blockchain that allows users to monetize their thoughts and content. The platform provides a censorship-resistant environment where every post can potentially generate earnings for the creator.

## Features

### 🔗 DeSo Wallet Integration
- Seamless connection to DeSo wallets
- Automatic profile information retrieval
- Secure transaction signing

### ✍️ Content Creation
- Rich text input for posts
- Image upload support with preview
- One-click hashtag insertion (#ezify_P2E)
- Real-time post publishing to DeSo blockchain

### 👤 User Profile Display
- Username display (when available)
- Public key with copy functionality
- Profile picture integration (circular, non-clickable)
- Automatic profile data synchronization

### 🎨 Modern UI/UX
- Space-themed design with animated stars
- Responsive layout
- Glassmorphism effects
- Intuitive controls with emoji icons

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ezify
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Getting Started
1. **Connect Your Wallet**: Click the "Connect Wallet" button in the top-right corner
2. **Authorize the App**: Follow the DeSo wallet prompts to authorize eZify
3. **Start Posting**: Once connected, you can create and publish posts

### Creating Posts
1. **Write Your Content**: Type your message in the text area
2. **Add Images**: Click the 🖼 icon to upload images
3. **Add Hashtags**: Click the # button to automatically add #ezify_P2E
4. **Publish**: Click the ⬆️ icon to publish your post to the DeSo blockchain

### Features in Detail

#### Hashtag Functionality
The # button automatically inserts the `#ezify_P2E` hashtag into your post content. This helps categorize posts and participate in the Post2Earn ecosystem.

#### Image Upload
- Supports common image formats (JPEG, PNG, GIF, WebP)
- Real-time preview before publishing
- Images are converted to base64 and stored on the blockchain

#### Profile Integration
- Displays your DeSo username if available
- Shows abbreviated public key with copy functionality
- Profile picture appears in a circular frame (non-interactive)

## Technical Stack

- **Frontend**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS
- **Blockchain**: DeSo Protocol
- **Wallet Integration**: deso-protocol package

## Configuration

The application is pre-configured with appropriate spending limits for basic operations:
- Global DESO Limit: 1 DESO
- Unlimited basic transfers and post submissions

## Development

### Project Structure
```
src/
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Main application component
│   └── globals.css     # Global styles
```

### Key Components
- **Wallet Connection**: Handles DeSo identity login and profile fetching
- **Post Creator**: Manages text input, image upload, and publishing
- **User Interface**: Space-themed design with responsive layout

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue on the repository.

---

**Built on DeSo blockchain** 🚀
