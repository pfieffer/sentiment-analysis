## Setup and run the backend server:
1. Prerequisites:
   1. Python 3.8+ installed ([Download Python](https://python.org))
2. Create virtual environment: `python3 -m venv venv`
3. Activate the virtual environment for fastapi: `source venv/bin/activate`
4. Install dependencies `pip install fastapi uvicorn scikit-learn`
5. Start the uvicorn server `uvicorn main:app --reload`