from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()

MONGODB_URI = os.getenv('MONGODB_URI')
client = MongoClient(MONGODB_URI)

# creating database - resume_builder
db = client['resume_builder']
#creating collection - resumes
resumes = db['resumes']
