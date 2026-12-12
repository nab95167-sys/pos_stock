"""Environment-specific settings split: dev, sit, uat, prod."""
import os
from .base import *  # noqa: F401, F403

DEBUG = True
SESSION_COOKIE_SECURE = False
CSRF_COOKIE_SECURE = False

if os.environ.get('DB_ENGINE', 'sqlite') == 'sqlite':
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.sqlite3',
            'NAME': BASE_DIR / 'db.dev.sqlite3',
        }
    }
