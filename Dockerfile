# Step 1: Use official Node image
FROM node:18

# Create app directory
WORKDIR /usr/src/app

# Copy package files and install dependencies
# Note: Ensure you have a package.json in your folder!
COPY package*.json ./
RUN npm install

# Copy the rest of the code
COPY . .

# Expose port 3000
EXPOSE 3000

# Start the app
CMD ["node", "index.js"]