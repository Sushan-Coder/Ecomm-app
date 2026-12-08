from main import create_app
from config import ProdConfig

app = create_app(ProdConfig)

if app.config['SQLALCHEMY_DATABASE_URI'].startswith('sqlite'):
    raise RuntimeError("ERROR: Production is using SQLite!")

if __name__ == '__main__':
    app.run()