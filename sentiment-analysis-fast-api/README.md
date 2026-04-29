Setup:
1. Install python if you havent already
2. Install fastapi `pip install fastapi`
3. Install scikit `pip install scikit`
4. Install ASGI server (uvicorn) `pip install uvicorn`


Run the backend server:
1. Create virtual environment: `python3 -m venv venv`
1. Activate the virtual environment for fastapi: `source venv/bin/activate`
2. Start the uvicorn server `uvicorn main:app --reload`