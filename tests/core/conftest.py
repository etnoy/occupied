import pytest
from freezegun import freeze_time


@pytest.fixture
def freezer():
    with freeze_time() as frozen:
        yield frozen
