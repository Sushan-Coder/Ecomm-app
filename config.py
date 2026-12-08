
from decouple import config
import os

BASE_DIR = os.path.dirname(os.path.realpath(__file__))


class Config:
    SECRET_KEY = config('SECRET_KEY')

    SQLALCHEMY_TRACK_MODIFICATIONS = config(
        'SQLALCHEMY_TRACK_MODIFICATIONS',
        default=False,
        cast=bool
    )


class DevConfig(Config):
    SQLALCHEMY_DATABASE_URI = "sqlite:///" + os.path.join(BASE_DIR, 'dev.db')
    DEBUG = True
    SQLALCHEMY_ECHO = True


class ProdConfig(Config):
    DATABASE_URL = config('DATABASE_URL')

    SQLALCHEMY_DATABASE_URI = DATABASE_URL.replace(
        'postgres://', 'postgresql+psycopg2://', 1
    ).replace(
        'postgresql://', 'postgresql+psycopg2://', 1
    )

    DEBUG = config('DEBUG', default=False, cast=bool)
    SQLALCHEMY_ECHO = config('ECHO', default=False, cast=bool)


class TestConfig(Config):
    SQLALCHEMY_DATABASE_URI = 'sqlite:///test.db'
    SQLALCHEMY_ECHO = False
    TESTING = True
