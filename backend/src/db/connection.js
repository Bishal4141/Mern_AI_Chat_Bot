import { connect, disconnect} from 'mongoose';

export default async function connectToDatabase() {
    try {
        await connect(process.env.MONGODB_URL);
    } catch (error) {
        console.error('Database connection error:', error);
        throw new Error('Could not connect to database');
    }
}

async function disconnectFromDatabase() {
    try {
        await disconnect();
    } catch (error) {
        console.error('Database connection error:', error);
        throw new Error('Could not Disconnect from database');
    }
}


export { connectToDatabase, disconnectFromDatabase};

