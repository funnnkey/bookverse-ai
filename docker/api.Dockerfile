FROM python:3.11-slim

WORKDIR /app

RUN pip install --no-cache-dir pipenv

COPY apps/api/pyproject.toml ./apps/api/
COPY apps/api/requirements.txt ./apps/api/

RUN pip install --no-cache-dir -r apps/api/requirements.txt

COPY apps/api/ ./apps/api/

WORKDIR /app/apps/api
EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]