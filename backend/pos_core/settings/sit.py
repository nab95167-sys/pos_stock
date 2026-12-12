"""System Integration Testing (SIT) settings."""
import os
from .base import *  # noqa: F401, F403

DEBUG = False
ENVIRONMENT_NAME = 'SIT'
SESSION_COOKIE_SECURE = os.environ.get('FORCE_HTTPS', 'true').lower() == 'true'
CSRF_COOKIE_SECURE = SESSION_COOKIE_SECURE
