"""Hardened Production settings (fail-closed if secrets are missing)."""
import os
from django.core.exceptions import ImproperlyConfigured
from .base import *  # noqa: F401, F403

DEBUG = False
ENVIRONMENT_NAME = 'PRODUCTION'

if not os.environ.get('DJANGO_SECRET_KEY') or len(os.environ.get('DJANGO_SECRET_KEY', '')) < 50:
    raise ImproperlyConfigured('DJANGO_SECRET_KEY must be set (>= 50 chars) in production.')

if not os.environ.get('POSTGRES_PASSWORD'):
    raise ImproperlyConfigured('POSTGRES_PASSWORD must be set in production.')

SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')
SECURE_SSL_REDIRECT = True
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
SECURE_HSTS_SECONDS = 31536000
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_HSTS_PRELOAD = True
SECURE_BROWSER_XSS_FILTER = True
DATABASES['default']['OPTIONS']['sslmode'] = os.environ.get('POSTGRES_SSLMODE', 'require')
