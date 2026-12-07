const corsOptions = {
    origin: ['http://localhost:3000', 'https://your-frontend.com'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true // Set to true if sending cookies or auth headers
};

export { corsOptions }